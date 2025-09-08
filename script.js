// Seleccionamos el botón con el ID "btn-traducir" del documento HTML
const btnTraducir = document.getElementById("btn-traducir");

// Definimos una variable para almacenar el idioma actual, inicializada en español ("es")
let idiomaActual = "es";

// Añadimos un evento de clic al botón para ejecutar la función de cambio de idioma
btnTraducir.addEventListener("click", () => {
    // Seleccionamos todos los elementos HTML que tienen el atributo "data-en"
    const elementos = document.querySelectorAll("[data-en]");

    // Iteramos sobre cada elemento seleccionado
    elementos.forEach(el => {
        if (idiomaActual === "es") {
            // Si el idioma actual es español, cambiamos el texto al inglés
            // Guardamos el texto original en español en el atributo "data-original"
            el.dataset.original = el.textContent;
            // Reemplazamos el texto del elemento con el valor del atributo "data-en" (texto en inglés)
            el.textContent = el.getAttribute("data-en");
        } else {
            // Si el idioma actual es inglés, restauramos el texto original en español
            // Usamos el texto guardado en "data-original" para volver al español
            el.textContent = el.dataset.original;
        }
    });

   // Alternamos el valor de idiomaActual entre "es" (español) y "en" (inglés)
    idiomaActual = idiomaActual === "es" ? "en" : "es";

    // Actualizamos el texto del botón según el idioma actual
    // Si es español, el botón muestra "🌐 English"; si es inglés, muestra "🌐 Español"
    btnTraducir.textContent = idiomaActual === "es" ? "🌐 English" : "🌐 Español";
});


// Seleccionamos todos los títulos del acordeón
const titulos = document.querySelectorAll(".acordeon-titulo");

titulos.forEach(titulo => {
  titulo.addEventListener("click", () => {
    const item = titulo.parentElement;

    // Si ya está abierto, lo cerramos
    if (item.classList.contains("activo")) {
      item.classList.remove("activo");
    } else {
      // Cerramos los demás
      document.querySelectorAll(".acordeon-item").forEach(el => {
        el.classList.remove("activo");
      });
      // Abrimos el actual
      item.classList.add("activo");
    }
  });
});
