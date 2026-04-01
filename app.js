// --- 1. LOS CABLES ---
let inputPelicula = document.getElementById("input-pelicula");
let botonBuscar = document.getElementById("boton-buscar");
let divResultado = document.getElementById("resultado");

// Le decimos al botón que escuche nuestro click
botonBuscar.addEventListener("click", buscarPelicula);

// 🟢 NUEVO: Le decimos a la caja de texto que escuche el teclado
inputPelicula.addEventListener("keyup", function(evento) {
    if (evento.key === "Enter") {  // El Semáforo: ¿La tecla que tocaron fue el Enter?
        buscarPelicula();          // Si es el Enter, llamamos al mozo!
    }
});

// --- 2. LA ACCIÓN: EL MOZO VA A BUSCAR LOS DATOS ---
function buscarPelicula() {
    let nombreBuscado = inputPelicula.value; 
    let urlDeLaAPI = "https://api.tvmaze.com/singlesearch/shows?q=" + nombreBuscado;

    // 🌟 DETALLE VIP: Mientras el mozo va a la cocina, mostramos el Spinner
    divResultado.innerHTML = `
        <div class="spinner"></div>
        <p style="color: #888;">Buscando en la base de datos...</p>
    `;

    // MANDAMOS AL MOZO
    fetch(urlDeLaAPI)
        .then(function(respuesta) {
            // EL ESCUDO: Le preguntamos al mozo si la respuesta fue un éxito. 
            // Si nos tira un Error 404 (respuesta.ok === false), abortamos la misión.
            if (respuesta.ok === false) {
                throw new Error("La película no existe en la base de datos");
            }
            return respuesta.json(); // Si todo está bien, abrimos el paquete
        })
        .then(function(datos) {
            // 1. Preparamos una imagen por defecto (nuestro plan B)
            let imagenPoster = "https://via.placeholder.com/210x295?text=Sin+Poster";

            // 2. EL SEMÁFORO: Verificamos si la API nos mandó una imagen real
            // Si "datos.image" NO es null (vacío), entonces reemplazamos nuestro plan B por la foto real
            if (datos.image !== null) {
                imagenPoster = datos.image.medium;
            }

            // 3. EMPLATAMOS LA PELÍCULA (Fijate que ahora en el src usamos nuestra variable 'imagenPoster')
            divResultado.innerHTML = `
                <h2>${datos.name}</h2>
                <img src="${imagenPoster}" alt="Poster de la peli">
                <h4 style="color: #888;">📅 Estreno: ${datos.premiered} | 🗣️ Idioma: ${datos.language}</h4>
                <p>${datos.summary}</p>
            `;
        })
        .catch(function(error) {
            // 🛡️ LA RED DE SEGURIDAD: Si algo salió mal arriba (ej: Error 404), el robot cae acá
            // En vez de explotar en silencio, le dibujamos un mensaje lindo al usuario
            divResultado.innerHTML = `
                <h2 style="color: #e50914;">Ups... 😢</h2>
                <p>No encontramos ninguna película que se llame así.</p>
                <p>¡Fijate si la escribiste bien!</p>
            `;
        });
}