/* ==========================================================================
   Cursos de nivelación · Ingreso 2027 · FCNyCS – UNPSJB
   DATOS DE LA PÁGINA: este es el único archivo que hay que tocar para sumar,
   cambiar o sacar un curso. La página arma sola los filtros de sede y carrera.

   Para sumar un curso:
     1. Subí el flyer a la carpeta "flyers" (PNG o JPG). Si querés, también una
        versión chica en "flyers/miniaturas" con el mismo nombre en .jpg.
     2. Copiá un bloque { ... } de la lista "cursos", pegalo en el lugar donde
        querés que aparezca y cambiá los datos. Respetá las comillas y las comas.
     3. Si el curso es de una sede nueva, sumala también a la lista "sedes".

   Campos de cada curso (los que dicen "opcional" se pueden borrar):
     sede       id de la sede (ver la lista "sedes").
     curso      nombre del curso, como en el flyer.
     detalle    opcional: una línea debajo del nombre.
     carreras   las carreras a las que está destinado. Escribilas siempre igual,
                porque el filtro de carreras se arma con estos nombres.
     datos      opcional: filas de información, cada una ["Rótulo", "Texto"].
     texto      opcional: una aclaración corta.
     boton      opcional: el enlace principal, el mismo al que lleva el QR del
                flyer. La página muestra el botón y dibuja el QR sola.
                  rotulo  qué es (por ejemplo, "Inscripción")
                  texto   lo que dice el botón
                  url     el enlace (formulario, aula virtual, Instagram,
                          carpeta de Drive o "mailto:correo@..." para un correo)
                  nota    opcional: texto chico debajo del botón (si es un correo
                          o Instagram, la página ya muestra la dirección o la cuenta)
     clave      opcional: clave de automatriculación del aula virtual.
     consultas  opcional: correo para consultas.
     consultasRotulo  opcional: cómo se llama esa fila (por defecto, "Consultas").
     flyer      la imagen del flyer.
     miniatura  opcional: versión chica del flyer (si no está, se usa el flyer).
     pdf        opcional: el flyer en PDF, para descargar.
   ========================================================================== */

window.CURSOS_NIVELACION = {

  actualizado: "2026-12-01",

  sedes: [
    { id: "comodoro", nombre: "Comodoro Rivadavia" },
    { id: "trelew",   nombre: "Trelew" },
    { id: "madryn",   nombre: "Puerto Madryn" },
    { id: "esquel",   nombre: "Esquel" }
  ],

  cursos: [

    /* ---------------------------- Comodoro Rivadavia ---------------------------- */
    {
      sede: "comodoro",
      curso: "Biología",
      carreras: ["Medicina"],
      boton: {
        rotulo: "Inscripción: formulario online",
        texto: "Completar el formulario",
        url: "https://docs.google.com/forms/d/e/1FAIpQLSfpRz2YnxaK5Jy22VuUgZEjGtBKRjqeyDlBHqXKVflYma20OQ/viewform?usp=preview"
      },
      flyer: "flyers/comodoro-biologia-medicina.png",
      miniatura: "flyers/miniaturas/comodoro-biologia-medicina.jpg"
    },
    {
      sede: "comodoro",
      curso: "Matemática",
      carreras: ["Bioquímica", "Farmacia", "Geología", "Medicina"],
      boton: {
        rotulo: "Inscripción: a través de Instagram",
        texto: "Abrir Instagram",
        url: "https://www.instagram.com/cvm_fcnycs_unpsjb/"
      },
      flyer: "flyers/comodoro-matematica.png",
      miniatura: "flyers/miniaturas/comodoro-matematica.jpg"
    },
    {
      sede: "comodoro",
      curso: "Matemática I y II",
      carreras: [
        "Licenciatura en Ciencias Biológicas",
        "Licenciatura en Protección y Saneamiento Ambiental",
        "Licenciatura en Química",
        "Profesorado en Ciencias Biológicas",
        "Profesorado en Química",
        "Técnico Universitario en Química",
        "Técnico Universitario en Protección Ambiental"
      ],
      boton: {
        rotulo: "Cuadernillo de Matemática",
        texto: "Descargar el cuadernillo",
        url: "https://drive.google.com/drive/folders/13tkPzSvHr4kbhvafT7eVgiygkNUJKb6q?usp=sharing"
      },
      consultas: "ingreso.qca.biol.lipsa@gmail.com",
      consultasRotulo: "Inscripción y consultas",
      flyer: "flyers/comodoro-matematica-1-y-2.png",
      miniatura: "flyers/miniaturas/comodoro-matematica-1-y-2.jpg"
    },
    {
      sede: "comodoro",
      curso: "Química",
      carreras: [
        "Licenciatura en Ciencias Biológicas",
        "Licenciatura en Protección y Saneamiento Ambiental",
        "Licenciatura en Química",
        "Profesorado en Ciencias Biológicas",
        "Profesorado en Química",
        "Técnico Universitario en Química",
        "Técnico Universitario en Protección Ambiental",  // en el flyer dice "Técnico en Protección y Saneamiento Ambiental"
        "Bioquímica",
        "Farmacia",
        "Geología"
      ],
      boton: {
        rotulo: "Inscripción y consultas: por correo",
        texto: "Escribir un correo",
        url: "mailto:qpiunpsjb@gmail.com?subject=Consulta%20Curso%20de%20Nivelaci%C3%B3n%20de%20Qu%C3%ADmica%20-%20Ingreso%202027"
      },
      flyer: "flyers/comodoro-quimica.png",
      miniatura: "flyers/miniaturas/comodoro-quimica.jpg"
    },
    {
      sede: "comodoro",
      curso: "Enfermería",
      carreras: ["Enfermería", "Licenciatura en Enfermería"],
      boton: {
        rotulo: "Inscripción: formulario online",
        texto: "Completar el formulario",
        url: "https://docs.google.com/forms/d/e/1FAIpQLSfG3mA_vu8boIS7g5Q7Orm0q5x52A0QAMeOfG0ikyvvdPyNKA/viewform?usp=publish-editor"
      },
      flyer: "flyers/comodoro-enfermeria.png",
      miniatura: "flyers/miniaturas/comodoro-enfermeria.jpg"
    },

    /* --------------------------------- Trelew --------------------------------- */
    {
      sede: "trelew",
      curso: "Matemática",
      carreras: [
        "Licenciatura en Ciencias Biológicas",
        "Profesorado en Ciencias Biológicas",
        "Licenciatura en Protección y Saneamiento Ambiental",
        "Técnico Universitario en Protección Ambiental"
      ],
      boton: {
        rotulo: "Aula virtual (campus UNPSJB)",
        texto: "Entrar al aula",
        url: "https://campusvirtual.unp.edu.ar/course/view.php?id=1462"
      },
      clave: "MAT12027",
      consultas: "matematicafcn.tw@gmail.com",
      flyer: "flyers/trelew.jpg",
      miniatura: "flyers/miniaturas/trelew.jpg",
      pdf: "flyers/trelew.pdf"
    },
    {
      sede: "trelew",
      curso: "Química",
      carreras: [
        "Licenciatura en Ciencias Biológicas",
        "Profesorado en Ciencias Biológicas",
        "Licenciatura en Protección y Saneamiento Ambiental",
        "Técnico Universitario en Protección Ambiental"
      ],
      boton: {
        rotulo: "Aula virtual (campus UNPSJB)",
        texto: "Entrar al aula",
        url: "https://campusvirtual.unp.edu.ar/course/view.php?id=1459"
      },
      clave: "nivelquimtw27",
      consultas: "nivelacion.quimica.fcnycs@gmail.com",
      flyer: "flyers/trelew.jpg",
      miniatura: "flyers/miniaturas/trelew.jpg",
      pdf: "flyers/trelew.pdf"
    },
    {
      sede: "trelew",
      curso: "Taller integrador",
      detalle: "Habilidades para el éxito académico: lectura, comprensión y comunicación científica",
      carreras: [
        "Licenciatura en Ciencias Biológicas",
        "Profesorado en Ciencias Biológicas",
        "Licenciatura en Protección y Saneamiento Ambiental",
        "Técnico Universitario en Protección Ambiental"
      ],
      datos: [
        ["Día", "Lunes 8 de marzo de 2027"],
        ["Horario", "De 18 a 20.30 h"],
        ["Lugar", "Aula 32"]
      ],
      flyer: "flyers/trelew.jpg",
      miniatura: "flyers/miniaturas/trelew.jpg",
      pdf: "flyers/trelew.pdf"
    },

    /* ------------------------------ Puerto Madryn ------------------------------ */
    {
      sede: "madryn",
      curso: "Curso de nivelación",
      carreras: ["Licenciatura en Ciencias Biológicas"],
      boton: {
        rotulo: "Consultas: por correo",
        texto: "Escribir un correo",
        url: "mailto:alumnos.madryn@unp.edu.ar?subject=Consulta%20Curso%20de%20Nivelaci%C3%B3n%20-%20Ingreso%202027%20-%20Sede%20Puerto%20Madryn"
      },
      flyer: "flyers/puerto-madryn.jpg",
      miniatura: "flyers/miniaturas/puerto-madryn.jpg"
    },

    /* --------------------------------- Esquel --------------------------------- */
    {
      sede: "esquel",
      curso: "Matemática y Química",
      carreras: ["Licenciatura en Ciencias Biológicas", "Guardaparque Universitario"],
      datos: [
        ["Comienza", "Lunes 22 de febrero de 2027"]
      ],
      boton: {
        rotulo: "Consultas: por correo",
        texto: "Escribir un correo",
        url: "mailto:alumnos.naturales.esquel@gmail.com?subject=Consulta%20Curso%20de%20Nivelaci%C3%B3n%20-%20Ingreso%202027%20-%20Sede%20Esquel"
      },
      flyer: "flyers/esquel.jpg",
      miniatura: "flyers/miniaturas/esquel.jpg"
    }

  ]
};
