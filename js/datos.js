(() => {
  const clave = "mimochila-datos-v1";
  const buscar = (selector) => document.querySelector(selector);
  const nuevoId = () => crypto.randomUUID();

  const categorias = {
    dormir: "Dormir",
    andar: "Andar",
    cocina: "Cocina",
    ropa: "Ropa",
    salud: "Salud",
    iluminacion: "Iluminación"
  };

const inicial = {
  material: [
    { id: "saco", nombre: "Saco de dormir", categoria: "dormir", peso: 420 },
    { id: "esterilla", nombre: "Esterilla inflable", categoria: "dormir", peso: 380 },
    { id: "hornillo", nombre: "Hornillo camping", categoria: "cocina", peso: 190 },
    { id: "frontal", nombre: "Frontal LED", categoria: "iluminacion", peso: 95 },
    { id: "botiquin", nombre: "Botiquín básico", categoria: "salud", peso: 150 },
    { id: "chaqueta", nombre: "Chaqueta impermeable", categoria: "ropa", peso: 320 },
    { id: "agua", nombre: "Botella de agua de 1 L (llena)", categoria: "andar", peso: 1050 },
    { id: "bastones", nombre: "Bastones de senderismo", categoria: "andar", peso: 460 },
    { id: "forro", nombre: "Forro polar", categoria: "ropa", peso: 340 },
    { id: "guantes", nombre: "Guantes de abrigo", categoria: "ropa", peso: 85 },
    { id: "gorro", nombre: "Gorro de abrigo", categoria: "ropa", peso: 60 },
    { id: "mapa", nombre: "Mapa de la ruta", categoria: "andar", peso: 40 },
    { id: "manta", nombre: "Manta térmica", categoria: "salud", peso: 55 },
    { id: "gafas", nombre: "Gafas de sol", categoria: "salud", peso: 35 },
    { id: "cazo", nombre: "Cazo de aluminio", categoria: "cocina", peso: 180 }
  ],

  mochilas: [
    {
      id: "demo-dia",
      nombre: "Mochila de día",
      capacidad: 25,
      pesoBase: 750,
      equipo: ["agua", "frontal", "botiquin", "chaqueta", "gafas"]
    },
    {
      id: "demo-desnivel",
      nombre: "Mochila para mas de 4000m",
      capacidad: 32,
      pesoBase: 1050,
      equipo: [
        "agua", "bastones", "frontal", "botiquin", "chaqueta",
        "forro", "guantes", "gorro", "mapa", "manta", "gafas"
      ]
    },
    {
      id: "demo-vivac",
      nombre: "Mochila de vivac",
      capacidad: 50,
      pesoBase: 1400,
      equipo: [
        "saco", "esterilla", "hornillo", "cazo", "frontal",
        "agua", "botiquin", "chaqueta", "forro"
      ]
    }
  ],

  // Salidas ficticias para mostrar los filtros y las listas de material.
  rutas: [
    {
      lugar: "Peñalara",
      fecha: "2026-09-12",
      hora: "09:00",
      mochilaId: "demo-desnivel",
      mochilaNombre: "Mochila para +400 m de desnivel",
      checklist: [
        "Botella de agua de 1 L (llena)",
        "Bastones de senderismo",
        "Chaqueta impermeable",
        "Mapa de la ruta"
      ]
    },
    {
      lugar: "La Maliciosa",
      fecha: "2026-10-03",
      hora: "08:30",
      mochilaId: "demo-desnivel",
      mochilaNombre: "Mochila para +400 m de desnivel",
      checklist: [
        "Botella de agua de 1 L (llena)",
        "Bastones de senderismo",
        "Botiquín básico",
        "Forro polar"
      ]
    },
    {
      lugar: "El Teide",
      fecha: "2026-10-24",
      hora: "08:00",
      mochilaId: "demo-desnivel",
      mochilaNombre: "Mochila para mas de 4000m",
      checklist: [
        "agua", "bastones", "frontal", "botiquin", "chaqueta",
        "forro", "guantes", "gorro", "mapa", "manta", "gafas"
      ]
    },
    {
      lugar: "El Almanzor",
      fecha: "2026-11-07",
      hora: "07:30",
      mochilaId: "demo-vivac",
      mochilaNombre: "Mochila de vivac",
      checklist: [
        "Saco de dormir",
        "Esterilla inflable",
        "Hornillo camping",
        "Frontal LED"
      ]
    }
  ]
};


  function mensajeDespues(elemento) {
    const mensaje = document.createElement("p");
    mensaje.setAttribute("role", "status");
    elemento.after(mensaje);
    return mensaje;
  }

  let datos;

  try {
    const guardado = localStorage.getItem(clave);
    datos = guardado ? JSON.parse(guardado) : inicial;

    if (!["material", "mochilas", "rutas"].every((campo) => Array.isArray(datos?.[campo]))) {
      throw new Error("Formato de datos incorrecto");
    }
  } catch {
    mensajeDespues(buscar("main h1")).textContent =
      "No se han podido leer los datos guardados. No se modificarán.";
    return;
  }

  function guardar(cambios, mensaje) {
    const siguientes = { ...datos, ...cambios };

    try {
      localStorage.setItem(clave, JSON.stringify(siguientes));
      datos = siguientes;
      return true;
    } catch {
      mensaje.textContent = "No se ha podido guardar. Comprueba el almacenamiento del navegador.";
      return false;
    }
  }

  function crear(etiqueta, texto, clase) {
    const nodo = document.createElement(etiqueta);
    if (texto !== undefined) nodo.textContent = texto;
    if (clase) nodo.className = clase;
    return nodo;
  }

  function plegable(titulo, textos) {
    const detalles = crear("details");
    detalles.append(crear("summary", titulo));

    if (textos.length === 0) {
      detalles.append(crear("p", "No hay material en esta lista."));
    } else {
      const lista = crear("ul");
      for (const texto of textos) lista.append(crear("li", texto));
      detalles.append(lista);
    }

    return detalles;
  }

  function equipoDe(mochila) {
    return datos.material.filter((item) => mochila.equipo.includes(item.id));
  }

  function iniciarEquipamiento() {
    const formulario = buscar("#form-equipo");
    if (!formulario) return;

    const cuerpoTabla = buscar("#tabla-equipo tbody");
    const lista = buscar("#lista-mochilas");
    const modal = buscar("#modal-mochila");
    const formMochila = buscar("#form-mochila");
    const inventario = buscar("#inventario");
    const buscadorInventario = buscar("#buscar-inventario");
    const filtroCategoria = buscar("#filtro-categoria");
    const mensajeEquipo = mensajeDespues(formulario);
    const mensajeMochila = buscar("#mensaje-mochila");
    const mensajeModal = mensajeDespues(buscar("#titulo-modal"));
    let editando = null;

    // Usa las mismas categorías en el alta y en el filtro del inventario.
    filtroCategoria.replaceChildren(new Option("Todas las categorías", ""));
    for (const [valor, texto] of Object.entries(categorias)) {
      filtroCategoria.add(new Option(texto, valor));
    }

    function mostrarMaterial() {
      cuerpoTabla.replaceChildren();

      for (const item of datos.material) {
        const fila = crear("tr");
        fila.append(
          crear("td", item.nombre),
          crear("td", categorias[item.categoria]),
          crear("td", `${item.peso} g`)
        );
        cuerpoTabla.append(fila);
      }

      // Vuelve a aplicar la búsqueda de main.js si había texto escrito.
      buscar("#buscador").dispatchEvent(new Event("input"));
    }

    formulario.addEventListener("submit", (evento) => {
      evento.preventDefault();

      const campos = new FormData(formulario);
      const nombre = campos.get("nombre").trim();

      if (nombre.length < 2) {
        mensajeEquipo.textContent = "Escribe un nombre de al menos dos caracteres.";
        return;
      }

      const item = {
        id: nuevoId(),
        nombre,
        categoria: campos.get("categoria"),
        peso: Number(campos.get("peso"))
      };

      if (!guardar({ material: [...datos.material, item] }, mensajeEquipo)) return;

      formulario.reset();
      mostrarMaterial();
      mensajeEquipo.textContent = `Material añadido: ${nombre}.`;
    });

    function seleccionados() {
      return Array.from(
        inventario.querySelectorAll("input:checked"),
        (casilla) => casilla.value
      );
    }

    function actualizarTotales() {
      const ids = seleccionados();
      const peso = datos.material
        .filter((item) => ids.includes(item.id))
        .reduce((total, item) => total + item.peso, 0);

      buscar("#total-items").textContent = ids.length;
      buscar("#total-peso").textContent = peso;
    }

    function filtrarInventario() {
      const texto = normalizar(buscadorInventario.value);
      const categoria = filtroCategoria.value;

      for (const fila of inventario.children) {
        const coincideNombre = normalizar(fila.querySelector("label").textContent)
          .includes(texto);
        const coincideCategoria = !categoria || fila.dataset.categoria === categoria;
        fila.hidden = !(coincideNombre && coincideCategoria);
      }
    }

    function abrirMochila(mochila = null) {
      editando = mochila?.id ?? null;
      formMochila.reset();
      mensajeModal.textContent = "";
      buscar("#titulo-modal").textContent =
        mochila ? "Modificar mochila" : "Crear nueva mochila";
      buscar("#btn-guardar-mochila").textContent =
        mochila ? "Guardar cambios" : "Crear y guardar mochila";
      buscar("#nombre-mochila").value = mochila?.nombre ?? "";
      buscar("#capacidad-mochila").value = mochila?.capacidad ?? "";
      buscar("#peso-base").value = mochila?.pesoBase ?? "";

      inventario.replaceChildren();

      for (const item of datos.material) {
        const fila = crear("li");
        fila.dataset.categoria = item.categoria;

        const casilla = crear("input");
        casilla.type = "checkbox";
        casilla.id = `inventario-${item.id}`;
        casilla.value = item.id;
        casilla.checked = mochila?.equipo.includes(item.id) ?? false;

        const etiqueta = crear("label", `${item.nombre} (${item.peso} g)`);
        etiqueta.htmlFor = casilla.id;
        fila.append(casilla, etiqueta);
        inventario.append(fila);
      }

      actualizarTotales();
      filtrarInventario();
      modal.showModal();
    }

    function mostrarMochilas() {
      lista.replaceChildren();
      buscar("#total-mochilas").textContent = datos.mochilas.length;

      if (datos.mochilas.length === 0) {
        lista.append(crear("p", "Todavía no tienes mochilas. Pulsa «Nueva mochila»."));
      }

      for (const mochila of datos.mochilas) {
        const equipo = equipoDe(mochila);
        const total = equipo.reduce((peso, item) => peso + item.peso, mochila.pesoBase);
        const tarjeta = crear("article", undefined, "mochila");
        const modificar = crear("button", "Modificar", "btn-modificar");
        const eliminar = crear("button", "Eliminar", "btn-eliminar");

        modificar.type = "button";
        eliminar.type = "button";
        modificar.addEventListener("click", () => abrirMochila(mochila));
        eliminar.addEventListener("click", () => {
          if (!confirm(`¿Eliminar la mochila «${mochila.nombre}»?`)) return;

          const mochilas = datos.mochilas.filter((otra) => otra.id !== mochila.id);
          if (!guardar({ mochilas }, mensajeMochila)) return;

          mostrarMochilas();
          mensajeMochila.textContent = "Mochila eliminada. Las salidas guardadas se conservan.";
          buscar("#btn-nueva-mochila").focus();
        });

        tarjeta.append(
          crear("h3", mochila.nombre),
          crear("p", `Capacidad: ${mochila.capacidad} L | Peso base: ${mochila.pesoBase} g`),
          crear("p", `${equipo.length} elementos | Peso total: ${total} g`),
          modificar,
          eliminar,
          plegable("Ver checklist", equipo.map((item) => `${item.nombre} (${item.peso} g)`))
        );
        lista.append(tarjeta);
      }
    }

    formMochila.addEventListener("submit", (evento) => {
      evento.preventDefault();

      const nombre = buscar("#nombre-mochila").value.trim();
      if (nombre.length < 3) {
        mensajeModal.textContent = "Escribe un nombre de al menos tres caracteres.";
        return;
      }

      const mochila = {
        id: editando ?? nuevoId(),
        nombre,
        capacidad: Number(buscar("#capacidad-mochila").value),
        pesoBase: Number(buscar("#peso-base").value),
        equipo: seleccionados()
      };

      const mochilas = editando
        ? datos.mochilas.map((otra) => otra.id === editando ? mochila : otra)
        : [...datos.mochilas, mochila];

      if (!guardar({ mochilas }, mensajeModal)) return;

      modal.close();
      mostrarMochilas();
      mensajeMochila.textContent = `Mochila guardada: ${nombre}.`;
      buscar("#btn-nueva-mochila").focus();
    });

    buscar("#btn-nueva-mochila").addEventListener("click", () => abrirMochila());
    buscar("#btn-cerrar-modal").addEventListener("click", () => modal.close());
    buscar("#btn-cancelar").addEventListener("click", () => modal.close());
    inventario.addEventListener("change", actualizarTotales);
    buscadorInventario.addEventListener("input", filtrarInventario);
    filtroCategoria.addEventListener("change", filtrarInventario);

    mostrarMaterial();
    mostrarMochilas();
  }

  function iniciarRegistro() {
    const formulario = buscar("#form-registro");
    if (!formulario) return;

    const selector = buscar("#mochila");
    const checklist = formulario.querySelector("fieldset");
    const mensaje = mensajeDespues(formulario);

    selector.replaceChildren(new Option("Selecciona una mochila", ""));
    for (const mochila of datos.mochilas) {
      selector.add(new Option(mochila.nombre, mochila.id));
    }

    if (datos.mochilas.length === 0) {
      buscar("#btn-guardar").disabled = true;
      mensaje.textContent = "Crea una mochila en Equipamiento antes de guardar una salida.";
    }

    function mostrarChecklist() {
      checklist.replaceChildren(crear("legend", "Material que llevo"));
      const mochila = datos.mochilas.find((valor) => valor.id === selector.value);

      if (!mochila) {
        checklist.append(crear("p", "Selecciona una mochila para ver su material."));
        return;
      }

      const equipo = equipoDe(mochila);
      if (equipo.length === 0) {
        checklist.append(crear("p", "Esta mochila no tiene material asignado."));
      }

      for (const item of equipo) {
        const fila = crear("div");
        const casilla = crear("input");
        casilla.type = "checkbox";
        casilla.name = "checklist";
        casilla.id = `salida-${item.id}`;
        casilla.value = item.id;

        const etiqueta = crear("label", item.nombre);
        etiqueta.htmlFor = casilla.id;
        fila.append(casilla, etiqueta);
        checklist.append(fila);
      }
    }

    selector.addEventListener("change", mostrarChecklist);
    mostrarChecklist();

    formulario.addEventListener("submit", (evento) => {
      evento.preventDefault();

      const campos = new FormData(formulario);
      const mochila = datos.mochilas.find((valor) => valor.id === selector.value);
      const lugar = campos.get("lugar").trim();

      if (!mochila || lugar.length < 3) {
        mensaje.textContent = "Selecciona una mochila y escribe un lugar válido.";
        return;
      }

      const marcados = campos.getAll("checklist");
      const ruta = {
        lugar,
        fecha: campos.get("fecha"),
        hora: campos.get("hora"),
        mochilaId: mochila.id,
        mochilaNombre: mochila.nombre,
        checklist: equipoDe(mochila)
          .filter((item) => marcados.includes(item.id))
          .map((item) => item.nombre)
      };

      if (!guardar({ rutas: [...datos.rutas, ruta] }, mensaje)) return;

      formulario.reset();
      mostrarChecklist();
      buscar("#mensaje-tiempo").textContent = "";
      mensaje.replaceChildren(
        document.createTextNode("Salida guardada. "),
        crear("a", "Ver mis rutas")
      );
      mensaje.querySelector("a").href = "rutas.html";
    });
  }

  function iniciarRutas() {
    const lista = buscar("#lista-rutas");
    if (!lista) return;

    const filtro = buscar("#filtro-mochila");
    const titulo = lista.querySelector("h2");
    const opciones = new Map();

    lista.replaceChildren(titulo);
    filtro.replaceChildren(new Option("Todas las mochilas", ""));

    if (datos.rutas.length === 0) {
      lista.append(crear("p", "Todavía no hay salidas guardadas. Añade una en Registro."));
    }

    for (const ruta of [...datos.rutas].reverse()) {
      // Guarda también el nombre histórico, aunque la mochila cambie o se borre.
      const claveFiltro = JSON.stringify([ruta.mochilaId, ruta.mochilaNombre]);
      opciones.set(claveFiltro, ruta.mochilaNombre);

      const tarjeta = crear("article", undefined, "ruta");
      tarjeta.dataset.mochila = claveFiltro;
      const [anio, mes, dia] = ruta.fecha.split("-");

      tarjeta.append(
        crear("h3", ruta.lugar),
        crear("p", `Fecha: ${dia}/${mes}/${anio} a las ${ruta.hora}`),
        crear("p", `Mochila: ${ruta.mochilaNombre}`),
        plegable("Ver material marcado", ruta.checklist)
      );
      lista.append(tarjeta);
    }

    for (const [valor, nombre] of opciones) {
      filtro.add(new Option(nombre, valor));
    }

    buscar("#buscador-rutas").dispatchEvent(new Event("input"));
  }

  iniciarEquipamiento();
  iniciarRegistro();
  iniciarRutas();
})();