# Portfolio de Marco Savarino

La portada presenta los servicios y la experiencia de Marco. Los enlaces de contacto abren WhatsApp o el correo directamente.

## Desarrollo

Usá `npm ci` y `npm run dev` para abrir el proyecto en http://localhost:3000. Para producción, ejecutá `npm run build` y `npm start`.

## Contenido

- La portada y la descripción de los servicios están en `app/page.jsx`. La identidad visual se documenta en [DESIGN.md](DESIGN.md).
- La calculadora de tiempo y la consulta guiada están en `app/service-tools.jsx`. La calculadora usa 20 días de trabajo por mes. Las opciones y los borradores se conservan en memoria mientras la página siga abierta.
- `app/contact-button.jsx` prepara enlaces de WhatsApp con un borrador opcional. El visitante elige si envía el mensaje desde WhatsApp.
- La trayectoria se edita en `app/experience.js` y los enlaces en `app/profile.js`. La primera experiencia corresponde al trabajo actual.
- La mascota se carga desde `app/computer.jsx`. El modelo, la pantalla y las animaciones de Three.js están en `app/mascot/`. Tocá la compu para saludarla, el mate para ver el vapor o las teclas para verlas en pantalla. También podés saludar con Enter o la barra espaciadora cuando el botón tiene el foco.
- Al pasar la compu, solo el monitor acompaña al visitante en la esquina inferior derecha. Tocarlo, hacer clic o pulsar Enter muestra una frase nueva. La lista se edita en `app/mascot/use-messages.js`. Usá hasta dos líneas de seis caracteres cada una para que se lean en celulares.
- Las frases se mezclan y salen una vez por ronda. Se pausan al ocultar la pestaña o si el monitor se aparta para dejar libre un control. Con movimiento reducido, las frases aparecen solo a pedido.
- En pantallas táctiles, arrastrá hacia los costados para girar la compu. Con el giro iniciado también podés inclinarla. Al soltar vuelve al centro. La preferencia de movimiento reducido desactiva el giro.
- La primera imagen en `public/compu.webp` es una captura transparente de la escena en reposo. Si el navegador no tiene WebGL 2 se usa la versión en pixel art. Podés probarla en `/?vista=pixel`.
- El escritorio anterior quedó fuera de las rutas públicas en `app/_escritorio/`. La dirección anterior redirige al inicio.
- La fuente DM Sans se sirve de forma local mediante Fontsource.

El diseño original se guió por [unslop-anything](https://github.com/erkamyaman/unslop-anything) y [Unslop](https://github.com/heydamir/unslop), de Damir Sokolovsky (CC BY 4.0).
