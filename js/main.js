// 1. Buscadores: comparamos sin distinguir mayúsculas ni tildes.
function normalizar(texto) {
  return texto
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function iniciarBuscadorMaterial() {
  const buscador = document.querySelector("#buscador");
  const tabla = document.querySelector("#tabla-equipo");
  if (!buscador || !tabla) return;

  buscador.addEventListener("input", () => {
    const consulta = normalizar(buscador.value);

    for (const fila of tabla.querySelectorAll("tbody tr")) {
      const nombre = normalizar(fila.cells[0].textContent);
      fila.hidden = !nombre.includes(consulta);
    }
  });
}

function iniciarFiltrosRutas() {
  const buscador = document.querySelector("#buscador-rutas");
  const filtro = document.querySelector("#filtro-mochila");
  const lista = document.querySelector("#lista-rutas");
  if (!buscador || !filtro || !lista) return;

  function filtrar() {
    const consulta = normalizar(buscador.value);

    for (const ruta of lista.querySelectorAll(".ruta")) {
      const lugar = normalizar(ruta.querySelector("h3").textContent);
      const coincideLugar = lugar.includes(consulta);
      const coincideMochila =
        filtro.value === "" || ruta.dataset.mochila === filtro.value;

      ruta.hidden = !(coincideLugar && coincideMochila);
    }
  }

  buscador.addEventListener("input", filtrar);
  filtro.addEventListener("change", filtrar);
}

// 2. Interfaz: ocultar la tabla y cambiar entre claro y oscuro.
function iniciarColapsoMaterial() {
  const boton = document.querySelector("#btn-tabla-equipo");
  const tabla = document.querySelector("#tabla-equipo");
  if (!boton || !tabla) return;

  boton.addEventListener("click", () => {
    tabla.hidden = !tabla.hidden;
    boton.setAttribute("aria-expanded", String(!tabla.hidden));
    boton.textContent = tabla.hidden
      ? "Mostrar tabla de material"
      : "Ocultar tabla de material";
  });
}

function iniciarTema() {
  const boton = document.querySelector("#btn-tema");
  if (!boton) return;

  const clave = "mimochila-tema";

  function aplicarTema(oscuro) {
    document.body.classList.toggle("oscuro", oscuro);
    boton.setAttribute(
      "aria-label",
      oscuro ? "Cambiar a modo claro" : "Cambiar a modo oscuro"
    );
  }

  let oscuroGuardado = false;

  try {
    oscuroGuardado = localStorage.getItem(clave) === "oscuro";
  } catch {
    // Si no podemos leer la preferencia, empezamos en modo claro.
  }

  aplicarTema(oscuroGuardado);

  boton.addEventListener("click", () => {
    const oscuro = !document.body.classList.contains("oscuro");
    aplicarTema(oscuro);

    try {
      localStorage.setItem(clave, oscuro ? "oscuro" : "claro");
    } catch {
      // Si no podemos guardar la preferencia, el cambio sigue siendo visible.
    }
  });
}

// 3. Tiempo: buscamos el lugar y consultamos la previsión de la salida.
function iniciarConsultaTiempo() {
  const boton = document.querySelector("#btn-tiempo");
  const lugar = document.querySelector("#lugar");
  const fecha = document.querySelector("#fecha");
  const hora = document.querySelector("#hora");
  const mensaje = document.querySelector("#mensaje-tiempo");

  if (!boton || !lugar || !fecha || !hora || !mensaje) return;

  // Quitamos el resultado anterior si cambian los datos de la salida.
  for (const campo of [lugar, fecha, hora]) {
    campo.addEventListener("input", () => {
      mensaje.textContent = "";
    });
  }

  boton.addEventListener("click", async () => {
    const nombre = lugar.value.trim();
    const dia = fecha.value;
    const horaElegida = hora.value;

    if (nombre.length < 3 || !dia || !horaElegida) {
      mensaje.textContent = "Indica el lugar, la fecha y la hora de la salida.";
      return;
    }

    // Usamos la hora en punto de la franja elegida: 09:30 → 09:00.
    const horaPronostico = `${horaElegida.slice(0, 2)}:00`;
    const momento = `${dia}T${horaPronostico}`;

    function consultaSigueVigente() {
      return lugar.value.trim() === nombre &&
        fecha.value === dia &&
        hora.value === horaElegida;
    }

    boton.disabled = true;
    mensaje.textContent = "Consultando la previsión…";

    try {
      const urlLugar = new URL("https://geocoding-api.open-meteo.com/v1/search");
      urlLugar.search = new URLSearchParams({
        name: nombre,
        count: "1",
        language: "es"
      });

      const respuestaLugar = await fetch(urlLugar);
      if (!respuestaLugar.ok) {
        throw new Error(`Error al buscar el lugar: ${respuestaLugar.status}`);
      }

      const datosLugar = await respuestaLugar.json();
      if (!consultaSigueVigente()) return;

      const ubicacion = datosLugar.results?.[0];
      if (!ubicacion) {
        mensaje.textContent =
          "No se ha encontrado el lugar. Prueba con un municipio cercano.";
        return;
      }

      const urlTiempo = new URL("https://api.open-meteo.com/v1/forecast");
      urlTiempo.search = new URLSearchParams({
        latitude: ubicacion.latitude,
        longitude: ubicacion.longitude,
        hourly: "temperature_2m",
        timezone: "auto",
        forecast_days: "16"
      });

      const respuestaTiempo = await fetch(urlTiempo);
      if (!respuestaTiempo.ok) {
        throw new Error(`Error al consultar la previsión: ${respuestaTiempo.status}`);
      }

      const datosTiempo = await respuestaTiempo.json();
      if (!consultaSigueVigente()) return;

      const horas = datosTiempo.hourly?.time;
      if (!Array.isArray(horas)) {
        throw new Error("La respuesta no contiene el listado de horas.");
      }

      const indice = horas.indexOf(momento);
      if (indice === -1) {
        mensaje.textContent =
          "No hay previsión para esa fecha y hora. Prueba con un día entre hoy y los próximos 15 días.";
        return;
      }

      const temperatura = datosTiempo.hourly.temperature_2m?.[indice];
      if (!Number.isFinite(temperatura)) {
        mensaje.textContent = "No hay un dato de temperatura disponible para esa hora.";
        return;
      }

      const sitio = [ubicacion.name, ubicacion.admin1, ubicacion.country]
        .filter(Boolean)
        .join(", ");
      const [anio, mes, numeroDia] = dia.split("-");

      mensaje.textContent =
        `Previsión en ${sitio}: ${temperatura} °C el ${numeroDia}/${mes}/${anio} ` +
        `a las ${horaPronostico} (hora local). Datos de Open-Meteo.`;
    } catch (error) {
      console.error("Error en la consulta del tiempo:", error);

      if (consultaSigueVigente()) {
        mensaje.textContent =
          "No se ha podido obtener la previsión. Inténtalo de nuevo más tarde.";
      }
    } finally {
      boton.disabled = false;
    }
  });
}

iniciarBuscadorMaterial();
iniciarFiltrosRutas();
iniciarColapsoMaterial();
iniciarTema();
iniciarConsultaTiempo();