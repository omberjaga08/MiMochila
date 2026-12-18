# MiMochila
Web para preparar mochilas de montaña, con un inventario, checklists, registro de salidas y prevision del tiempo. (HTML, CSS y JS).


## Tabla de planificacion 
| Requisitos               | Respuesta del alumno                                                                                                                                                                                

| Temática                 | Planificador de salidas de montaña: gestión de equipo por mochilas, checklist de equipo y registro de rutas.                                                

| Objetivo                 | Que el usuario guarde su equipo en distintas mochilas según la ocasión, use la aplicación como checklist para no dejarse nada y pueda guardar sus rutas.                                            

| Target                   | Personas entre 16 y 50 años con un nivel de iniciación a avanzado en el senderismo.                                                                                                                 

| Alcance                  | Global: cualquier senderista del mundo puede usarla, y la previsión del tiempo funciona para cualquier lugar.                                                                                       

| Nombre del sitio         | MiMochila                                                                                                                                                                                           

| Logo del sitio           | assets/logo.svg                                                                                                                                                                                     

| Paleta de colores        | Modo claro: texto #263238, fondo #ECEFF1, superficie #FFFFFF, primario #2E7D32, secundario #66BB6A, acento #FF9800. 
                           Modo oscuro: texto #ECEFF1, fondo #263238, superficie #37474F, primario #80D084; secundario y acento iguales que en el modo claro.
                             
| Nombre y URL API externa | Open-Meteo (previsión meteorológica): https://api.open-meteo.com/v1/forecast                                                                                                                        

| Tipografía principal     | JetBrains Mono. H1: 32 px, H2: 24 px, H3: 18 px.                                                                                                                                                    

| Tipografía secundaria    | Open Sans, tamaño de párrafo 16 px.                                                                                                                                                                 

| Repositorio GitHub       | https://github.com/omberjaga08/MiMochila                                                                                                                                                            

| Despliegue Vercel        | Sin desplegar todavia            

## Funcionamiento de la web

- Muestra el menú principal y al desplazarse aparecen botones
<img width="1905" height="1079" alt="Captura de pantalla 2026-12-18 134253" src="https://github.com/user-attachments/assets/0084a873-ca26-4881-9de2-c4af07130230" />
<img width="1904" height="1076" alt="Captura de pantalla 2026-12-18 134259" src="https://github.com/user-attachments/assets/6adda529-44d4-446b-a4e5-d1e250b2ae6e" />
- Esta es la pagina de Registro
<img width="1919" height="1079" alt="Captura de pantalla 2026-12-18 134307" src="https://github.com/user-attachments/assets/aa03d7dc-4d50-4af1-b9d6-a4e01c66a59d" />

- Rellenamos de prueba usando mochila de dia
<img width="1919" height="1079" alt="Captura de pantalla 2026-12-18 134332" src="https://github.com/user-attachments/assets/2d0d7013-6af0-433e-ab00-03c40d610075" />

- Esta es la pagina de equipamiento, podemos añadir equipamiento nuevo y modificar nuestras mochilas
<img width="1905" height="1079" alt="Captura de pantalla 2026-12-18 134352" src="https://github.com/user-attachments/assets/520a1164-b483-485f-b8df-59813cce74fa" />

- Vamos a crear un equipamiento de prueba.
<img width="1905" height="1078" alt="Captura de pantalla 2026-12-18 134413" src="https://github.com/user-attachments/assets/72bc576f-e2ac-4783-b3dd-2e516524f34a" />
- Aquí podemos ver que se a creado correctamente
<img width="1543" height="594" alt="Captura de pantalla 2026-12-18 134420" src="https://github.com/user-attachments/assets/c5f65fa2-fac2-467d-b4fa-3890384e1faa" />

- Vamos a crear una mochila usando el objeto de prueba
<img width="1902" height="1076" alt="Captura de pantalla 2026-12-18 134459" src="https://github.com/user-attachments/assets/923f7b2b-45e2-486e-a25f-1cfa44a86786" />
<img width="1203" height="355" alt="Captura de pantalla 2026-12-18 134516" src="https://github.com/user-attachments/assets/6a852ea2-99ae-4a57-ab31-e6296c98da6a" />

- Esta es la pagina de mis rutas, se pueden filtrar por lugar o tipo de mochila
<img width="1919" height="1079" alt="Captura de pantalla 2026-12-18 134522" src="https://github.com/user-attachments/assets/c3e941d7-3ae2-4e07-85cf-440f339d2365" />

- Aqui podemos observar la ruta creada antes y una ruta creada con la mochila de prueba.
<img width="400" height="294" alt="Captura de pantalla 2026-12-18 142643" src="https://github.com/user-attachments/assets/de364202-0faa-4751-9d83-3c007f4778b0" />
<img width="407" height="301" alt="Captura de pantalla 2026-12-18 134529" src="https://github.com/user-attachments/assets/5c0a8059-e1e6-4701-bd23-082203dcd63a" />

##Boceto móvil
<img width="1344" height="756" alt="BocetoIA_Movil" src="https://github.com/user-attachments/assets/832330d3-e26e-460d-b159-f0f55347386f" />

##Boceto escritorio
<img width="1344" height="756" alt="BocetoIA_PC" src="https://github.com/user-attachments/assets/8aca2678-94da-40d9-bec2-3e27e63f0ce9" />

## Declaracion de ia
He usado la ia para:

- Organizar el tiempo
- Planificacion de los commit
- Generacion del logo 
- Los Bocetos de la web, (los diseñe a mano pero use la ia para que sean mas profesionales)
- He generado un HTML básico con la ia basándome en las plantillas, he editado el código en base a mi gusto y he añadido comentarios explicando los cambios y que hace cada cosa. 
- He usado la ia paara crear lo basico del css basandome en la paleta tipografia y las especificaciones del texto, tambnien la he usado para generar comentarios, todo esto a sido revisado por mi y he modificado varios comentarios junto a varias lineas de codigo.
- Obtener propuestas de código CSS y de comentarios, que después he revisado y adaptado.
- Organizar los estilos en un archivo general y uno por página.
- Resolver problemas de diseño en móvil y escritorio, como la cabecera y la separación de secciones(todo revisado por mi).
- La ia me a ayudado con el cambio de modo claro/oscuro y con el guardado de localstorage.
- La ia me a ayudado con el diagnostico de un error en el fondo de las montañas, usando la consola del navegador para comprobar los estilos.

##Limites de la IA
- La ia me sugirio codigo y explicaciones pero no tuvo acceso a mi repositorio ni a mis archivos, todo fue revisado por mi y corregidas o modificadas a mi gusto.
  
