document.addEventListener("DOMContentLoaded", function () {

    const formReforestacion = document.getElementById("formReforestacion");
    const resultadoReforestacion = document.getElementById("resultadoReforestacion");

    formReforestacion.addEventListener("submit", function (evento) {
        evento.preventDefault();

        const numVoluntarios = parseInt(document.getElementById("voluntarios").value);
        const textoArboles = document.getElementById("arbolesPorVoluntario").value;

        const arbolesPorVoluntario = textoArboles
            .split(",")
            .map(function (valor) {
                return parseFloat(valor.trim());
            });

        let totalArboles = 0;
        let contador = 0;
        let detalle = "";

        for (let i = 0; i < numVoluntarios; i++) {
            const arboles = arbolesPorVoluntario[i] ? arbolesPorVoluntario[i] : 0;

            totalArboles += arboles;
            contador++;

            detalle += `<p>Voluntario ${contador} sembró ${arboles} árboles</p>`;
        }

        const promedio = totalArboles / contador;

        let mensajeEcologico = "";

        if (totalArboles >= 100) {
            mensajeEcologico = "¡Excelente trabajo comunitario! Un gran paso para reforestar Guatemala.";
        } else if (totalArboles >= 30) {
            mensajeEcologico = "Buen esfuerzo. Cada árbol sembrado ayuda a nuestro planeta.";
        } else {
            mensajeEcologico = "Todo inicio cuenta. ¡Sigamos sembrando más árboles!";
        }

        resultadoReforestacion.innerHTML = `
            <div class="resultado-card">
                <h3>Resultado de la Simulación</h3>
                ${detalle}
                <p><strong>Total de árboles sembrados:</strong> ${totalArboles}</p>
                <p><strong>Promedio por voluntario:</strong> ${promedio.toFixed(2)}</p>
                <p><strong> ${mensajeEcologico}</strong></p>
            </div>
        `;
    });

});