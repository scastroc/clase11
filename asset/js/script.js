// // Capturamos el enlace por su ID
// const enlaceInicio = document.getElementById("irInicio");

// // Agregamos un "escuchador" al evento click
// enlaceInicio.addEventListener("click", function (event) {
//     event.preventDefault(); // Evita el comportamiento predeterminado del enlace

//     // Usamos el método scrollTo con comportamiento suave
//     window.scrollTo({
//         top: 0,
//         behavior: "smooth"
//     });
// });


$(function() { // Espera a que el DOM esté listo
    $("#irInicio").on("click", function(e) {
        e.preventDefault(); // Evita que el enlace haga su acción por defecto
        
        // jQuery tiene un método animado para desplazar el scroll
        $("html, body").animate({ scrollTop: 0 }, 600); // 600 ms = duración de la animación
    });
});