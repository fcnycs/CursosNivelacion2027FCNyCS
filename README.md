# Cursos de Nivelación · Ingreso 2027 · FCNyCS – UNPSJB

Página para difundir los cursos de nivelación del Ingreso 2027 de la Facultad de Ciencias Naturales y Ciencias de la Salud (UNPSJB). Cada persona elige su **sede** y su **carrera** y ve qué cursos le corresponden, con el botón y el código QR para inscribirse o consultar, y el flyer de cada curso para descargar o compartir.

**Página publicada:** https://fcnycs.github.io/CursosNivelacion2027FCNyCS/

## Cómo sumar o cambiar un curso

Todo se carga en **`cursos.js`**: no hace falta tocar `index.html`.

1. Subí el flyer a la carpeta `flyers/` (PNG o JPG). Si querés, también una versión chica en `flyers/miniaturas/` con el mismo nombre en `.jpg`; si no está, la página usa el flyer.
2. En `cursos.js`, copiá un bloque `{ ... }` de la lista `cursos`, pegalo donde quieras que aparezca y cambiá los datos. Respetá las comillas y las comas.
3. En `boton.url` va el mismo enlace al que lleva el QR del flyer (formulario, aula virtual, Instagram, carpeta de Drive o `mailto:` para un correo). La página dibuja el QR sola.
4. Escribí los nombres de las carreras siempre igual, porque con ellos se arma el filtro de carreras.
5. Actualizá la fecha de `actualizado`.

Ejemplo de un curso:

```js
{
  sede: "comodoro",
  curso: "Física",
  carreras: ["Geología", "Licenciatura en Química"],
  datos: [["Comienza", "Lunes 1 de febrero de 2027"]],
  boton: {
    rotulo: "Inscripción: formulario online",
    texto: "Completar el formulario",
    url: "https://docs.google.com/forms/..."
  },
  consultas: "correo@gmail.com",
  flyer: "flyers/comodoro-fisica.png"
},
```

Si después de un cambio la página dice "No se pudieron cargar los cursos", casi siempre falta una coma o una comilla en `cursos.js`.

## Enlaces directos

El botón "Compartir esta búsqueda" arma el enlace solo. También se pueden escribir a mano:

- Una sede: `?sede=comodoro`, `?sede=trelew`, `?sede=madryn` o `?sede=esquel`
- Sede y carrera: `?sede=comodoro&carrera=bioquimica`

## Qué hay en cada carpeta

- `index.html`: la página, con el diseño del sitio nuevo de la Facultad (el mismo del calendario, las mesas de examen y Quiero Inscribirme).
- `cursos.js`: los datos de los cursos.
- `flyers/`: los flyers, sus miniaturas y el PDF de Trelew con los enlaces.
- `sitio/`: el logo.
- `compartir.jpg`: la imagen que se ve al compartir el enlace en WhatsApp o en redes.
- `js/qrcode.min.js`: la biblioteca que dibuja los QR ([qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator), de Kazuhiko Arase, licencia MIT).

## Autoría

Autor: **Cristian Ariel Galego**. Desarrollado con asistencia de Claude, el modelo de inteligencia artificial de Anthropic.
