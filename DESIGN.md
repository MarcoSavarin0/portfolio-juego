# Software a medida de Marco Savarino

Borrador de identidad propia sin referencia externa. Marco vende desarrollo a medida en primera persona. El visitante puede entender la oferta, verificar la experiencia y escribirle sin conocer comandos. La compu con mate saluda al visitante sin interrumpir la navegación.

## Dirección

- Papel #faf9f5, tinta #1b1a18, grafito #4c4a46 y separadores #d7d4cb. El naranja #ff741e viene de la cara de la pantalla y distingue la acción de contacto. La base clara fija reproduce el plástico claro de la compu y mantiene legible su silueta.
- DM Sans con ajuste óptico combina letras compactas en títulos con buena lectura en textos.
- La carita pixelada identifica a Marco desde el favicon hasta el monitor. Los pictogramas distinguen tipos de servicio. El relieve corto marca los botones principales que se pueden presionar. Las flechas diagonales indican que el enlace sale del sitio.
- La compu parpadea una vez y sigue al cursor con los ojos. La perspectiva cambia suavemente con el puntero. Al saludarla, guiña un ojo y aparece un corazón. Con movimiento reducido se omiten el seguimiento y el parpadeo automático. Los gestos pasan a ser respuestas estáticas breves.

## Composición

Se descartó centrar la oferta sobre un listado de tecnologías. Un comercio necesita ver qué puede resolver, y esa opción escondía la parte personal del portfolio. En la propuesta elegida el título y la conversación empiezan a la izquierda. La compu ocupa la derecha y pasa debajo del texto en móvil.

```
[Marco Savarino]              [secciones] [contacto]
[Software a medida]           [computadora con mate]
[presentación y empleo]       [saludo interactivo]
[contacto] [servicios]
---------------------------------------------------
[Servicios]                   [opciones desplegables]
[Ayudame a elegir]            [calculadora en Automatizaciones]
[Experiencia]                 [historial y fechas]
[¿Qué querés resolver?]       [solución y mensaje editable]
[Invitación a escribir]       [WhatsApp y correo]
```

La trayectoria muestra el empleo actual y la experiencia en Gaucho Digital. El contacto es directo por WhatsApp o correo.

La calculadora usa los colores del monitor para destacar el tiempo mensual dedicado a la tarea. La consulta guiada permite elegir un problema cotidiano y adaptar el mensaje antes de abrir WhatsApp.

La portada conserva su espacio mientras el monitor flota solo. La cámara se acerca al vidrio para que la cara y las frases de hasta dos líneas se lean en pantallas chicas. La consulta y el pie de página reservan espacio a la derecha para que el monitor se mantenga visible sin tapar el mensaje ni los enlaces. Solo se oculta temporalmente si coincide con un control de los servicios.

## Movimiento

La portada guía la mirada hacia la oferta y después hacia el contacto. Las listas se revelan una sola vez. Los controles siguen disponibles durante la transición y con movimiento reducido cambian de estado al instante.

| Elemento | Disparador | Movimiento | Tiempo |
| --- | --- | --- | --- |
| Título, presentación y acciones | Primera carga | Aparecen desde 18 px más abajo con salida suave | 520 ms, con 70 ms entre elementos |
| Compu | Primera carga | Entra al 96 % y llega a su tamaño natural antes del parpadeo | 560 ms, tras 100 ms |
| Giro táctil | Arrastrar hacia un costado y luego en cualquier dirección | Gira e inclina la escena. Un gesto vertical desde el inicio desplaza la página | Vuelve al centro 300 ms después de soltar |
| Saludo | Pasar el cursor o activar la compu | Guiño y corazón pixelado | 1050 ms |
| Mate | Tocar el mate | Sube el vapor y la compu sonríe con los ojos cerrados | 1350 ms |
| Teclado | Tocar una tecla | Se hunde y aparece su carácter en el monitor | 150 ms de recorrido y 650 ms en pantalla |
| Servicios y empleos | Primera entrada en pantalla de cada fila | Opacidad y desplazamiento vertical de 14 px | 420 ms, con 55 ms entre filas simultáneas |
| Detalle del servicio | Abrir o cerrar | Altura del contenido, opacidad y giro del signo | 260 ms al abrir y 200 ms al cerrar |
| Compu flotante | Al pasar la mascota o volver a la portada | Cambia de escala entre su lugar original y la esquina inferior derecha | 460 ms, inmediato con movimiento reducido |
| Frases del monitor | Al tocarlo o tras una pausa | La frase naranja da paso a la sonrisa | 3,4 s por frase y entre 5 y 8,5 s de pausa. Con movimiento reducido solo se activa al tocar o por teclado |
| Menú móvil | Abrir o cerrar | Despliegue desde la esquina del botón | 180 ms |


## Mascota 3D

La escena de Three.js conserva la cara pixelada sobre un vidrio curvo, el plástico color crema y los acentos naranjas. La bombilla de metal, la costura del mate y la yerba se modelan por separado. El primer cuadro se sirve como WebP mientras se carga la escena. La cámara ortográfica mantiene el tamaño de la compu al girar. El render se pausa en reposo y fuera de pantalla.

## Ilustración original

La [computadora con mate](public/escritorio.png) se creó con la herramienta integrada ImageGen. Se sirve con optimización de Next.js. El icono del sitio y los pictogramas de servicios son SVG independientes.

<details>
<summary>Prompt de la ilustración</summary>

Create a single gorgeous handcrafted retro pixel art sprite for an Argentinian software developer's personal website. Transparent background, isolated. Landscape composition 5:4 aspect ratio with the illustration filling the frame tightly, no cropping, no excessive margins. A cohesive, beautifully shaded iconic vintage 1980s light warm ivory all-in-one Macintosh-style compact chunky computer, shown in subtle three-quarter perspective, seen slightly from above, front faces a little to the left, right side visible. Large dark charcoal black curved CRT screen smiling with a bright saturated tangerine-orange chunky pixel smiley face (two vertical rectangular eyes and a friendly stair-stepped smile), a tiny subtle grey reflection in corner. Ivory thick plastic bevels around screen, ventilation slits on the right side, a thin floppy drive slot and little orange square power light below screen. Matching detailed beige mechanical keyboard diagonally in front extending left into foreground with single orange escape key, and a small beige single-button vintage mouse on right foreground with dark cable curling around right side. To the LEFT of computer, just behind keyboard, include a distinctive small Argentine mate gourd of warm reddish brown leather with a metal rim, green yerba, and single angled silver bombilla metal straw. Small details and personality. A few tiny scattered four point pixel twinkles and tiny square pixels in orange and dark charcoal, in negative space around the sides of the computer. Flat short hard edged pixelated grounding shadows in warm grey, tiny dithered edges, no table or floor. Crisp, deliberate black outlines, prominent chunky visible square pixels, pixel-perfect detail like beautifully art-directed Japanese 16 bit game sprites drawn by a master pixel artist, limited palette, subtle stippling, warm grey halftones with dither, no fuzzy gradients. Cute, sophisticated and playful. No words, no text, no logos, no letters, no watermark, no labels, no other props, no background. No photorealism or 3D render, no vector art. A single iconic desktop setup.

</details>
