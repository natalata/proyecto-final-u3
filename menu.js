document.addEventListener("DOMContentLoaded", function () {

    const botones = document.querySelectorAll(".btnIngresar");

    const rutas = {
        agua: "calculoagua/index.html",
        departamentos: "departamentos/index.html",
        reforestacion: "reforestacion/index.html"
    };

    botones.forEach(function (boton) {
        boton.addEventListener("click", function () {
            const app = boton.getAttribute("data-app");
            const ruta = rutas[app];

            if (ruta) {
                window.location.href = ruta;
            }
        });
    });

});