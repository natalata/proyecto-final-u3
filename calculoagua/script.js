document.addEventListener("DOMContentLoaded", function () {

    const formAgua = document.getElementById("formAgua");
    const resultadoAgua = document.getElementById("resultadoAgua");

    formAgua.addEventListener("submit", function (evento) {
        evento.preventDefault();

        const personas = parseFloat(document.getElementById("personas").value);
        const litros = parseFloat(document.getElementById("litros").value);

        const consumoDiario = personas * litros;
        const consumoSemanal = consumoDiario * 7;
        const consumoMensual = consumoDiario * 30;

        let recomendacion = "";

        if (consumoDiario <= 100) {
            recomendacion = "Excelente. Tu consumo de agua es bajo y responsable.";
        } else if (consumoDiario <= 300) {
            recomendacion = "Tu consumo es moderado. Intenta cuidar aún más el agua.";
        } else {
            recomendacion = "Tu consumo es alto. Te recomendamos reducir el uso de agua en casa.";
        }

        resultadoAgua.innerHTML = `
            <div class="resultado-card">
                <h3>Resultados</h3>
                <p>Consumo diario total: ${consumoDiario.toFixed(2)} litros</p>
                <p>Consumo semanal: ${consumoSemanal.toFixed(2)} litros</p>
                <p>Consumo mensual: ${consumoMensual.toFixed(2)} litros</p>
                <p>Recomendación: ${recomendacion}</p>
            </div>
        `;
    });

});