const departamentos = [
    { nombre: "Alta Verapaz", cabecera: "Cobán", extension: "8,686 km²", poblacion: "≈ 1,215,000 hab.", clima: "Frío y húmedo", turismo: "Semuc Champey", imagen: "altav.jpg" },
    { nombre: "Baja Verapaz", cabecera: "Salamá", extension: "3,124 km²", poblacion: "≈ 316,000 hab.", clima: "Templado", turismo: "Biotopo del Quetzal", imagen: "bajav.jpg" },
    { nombre: "Chimaltenango", cabecera: "Chimaltenango", extension: "1,979 km²", poblacion: "≈ 719,000 hab.", clima: "Frío", turismo: "Ruinas de Iximché", imagen: "chima.jpg" },
    { nombre: "Chiquimula", cabecera: "Chiquimula", extension: "2,376 km²", poblacion: "≈ 421,000 hab.", clima: "Cálido", turismo: "Ruinas de Copán (zona fronteriza) y Esquipulas", imagen: "chiqui.jpg" },
    { nombre: "El Progreso", cabecera: "Guastatoya", extension: "1,922 km²", poblacion: "≈ 168,000 hab.", clima: "Cálido y seco", turismo: "Laguna de San Cristóbal Acasaguastlán", imagen: "prog.jpg" },
    { nombre: "Escuintla", cabecera: "Escuintla", extension: "4,384 km²", poblacion: "≈ 782,000 hab.", clima: "Cálido tropical", turismo: "Playas de Puerto San José y Monterrico", imagen: "esc.jpg" },
    { nombre: "Guatemala", cabecera: "Ciudad de Guatemala", extension: "2,253 km²", poblacion: "≈ 3,015,000 hab.", clima: "Templado", turismo: "Centro Histórico de la Ciudad de Guatemala", imagen: "cd.jpg" },
    { nombre: "Huehuetenango", cabecera: "Huehuetenango", extension: "7,400 km²", poblacion: "≈ 1,150,000 hab.", clima: "Frío en la sierra, cálido en la costa", turismo: "Cuevas de Candelaria", imagen: "hue.jpg" },
    { nombre: "Izabal", cabecera: "Puerto Barrios", extension: "9,038 km²", poblacion: "≈ 480,000 hab.", clima: "Cálido tropical", turismo: "Río Dulce y Castillo de San Felipe", imagen: "iza.jpg" },
    { nombre: "Jalapa", cabecera: "Jalapa", extension: "2,063 km²", poblacion: "≈ 375,000 hab.", clima: "Templado", turismo: "Laguna de Ayarza", imagen: "jal.jpg" },
    { nombre: "Jutiapa", cabecera: "Jutiapa", extension: "3,219 km²", poblacion: "≈ 489,000 hab.", clima: "Cálido", turismo: "Laguna de Retana", imagen: "jut.jpg" },
    { nombre: "Petén", cabecera: "Flores", extension: "35,854 km²", poblacion: "≈ 750,000 hab.", clima: "Cálido tropical", turismo: "Tikal", imagen: "pet.jpg" },
    { nombre: "Quetzaltenango", cabecera: "Quetzaltenango", extension: "1,951 km²", poblacion: "≈ 900,000 hab.", clima: "Frío", turismo: "Fuentes Georginas", imagen: "quetz.jpg" },
    { nombre: "Quiché", cabecera: "Santa Cruz del Quiché", extension: "8,378 km²", poblacion: "≈ 1,000,000 hab.", clima: "Frío en la sierra", turismo: "Ruinas de Q'umarkaj (Utatlán)", imagen: "quich.jpg" },
    { nombre: "Retalhuleu", cabecera: "Retalhuleu", extension: "1,856 km²", poblacion: "≈ 340,000 hab.", clima: "Cálido", turismo: "Parque Xetulul e IRTRA", imagen: "ret.jpg" },
    { nombre: "Sacatepéquez", cabecera: "Antigua Guatemala", extension: "465 km²", poblacion: "≈ 340,000 hab.", clima: "Templado", turismo: "Antigua Guatemala (Patrimonio de la Humanidad)", imagen: "ant.jpg" },
    { nombre: "San Marcos", cabecera: "San Marcos", extension: "3,791 km²", poblacion: "≈ 1,150,000 hab.", clima: "Frío en la sierra, cálido en la costa", turismo: "Volcán Tajumulco", imagen: "sanm.jpg" },
    { nombre: "Santa Rosa", cabecera: "Cuilapa", extension: "2,955 km²", poblacion: "≈ 380,000 hab.", clima: "Cálido", turismo: "Playa Blanca, Chiquimulilla", imagen: "santa.jpg" },
    { nombre: "Sololá", cabecera: "Sololá", extension: "1,061 km²", poblacion: "≈ 480,000 hab.", clima: "Frío", turismo: "Lago de Atitlán", imagen: "atl.jpg" },
    { nombre: "Suchitepéquez", cabecera: "Mazatenango", extension: "2,510 km²", poblacion: "≈ 570,000 hab.", clima: "Cálido", turismo: "Parque Acuático Xocomil", imagen: "such.jpg" },
    { nombre: "Totonicapán", cabecera: "Totonicapán", extension: "1,061 km²", poblacion: "≈ 500,000 hab.", clima: "Frío", turismo: "Los Riscos de Momostenango", imagen: "toto.jpg" },
    { nombre: "Zacapa", cabecera: "Zacapa", extension: "2,690 km²", poblacion: "≈ 240,000 hab.", clima: "Cálido y seco", turismo: "Valle de la Fragua", imagen: "zac.jpg" }
];

document.addEventListener("DOMContentLoaded", function () {

    const select = document.getElementById("selectDepartamento");
    const infoDepartamento = document.getElementById("infoDepartamento");

    departamentos.forEach(function (depto, indice) {
        const opcion = document.createElement("option");
        opcion.value = indice;
        opcion.textContent = depto.nombre;
        select.appendChild(opcion);
    });

    select.addEventListener("change", function () {
        const valor = select.value;

        if (valor === "") {
            infoDepartamento.innerHTML = "";
            return;
        }

        const depto = departamentos[valor];

        let tamanio = "";
        const extensionNumerica = parseFloat(depto.extension);

        if (extensionNumerica < 2000) {
            tamanio = "Departamento pequeño";
        } else if (extensionNumerica <= 5000) {
            tamanio = "Departamento mediano";
        } else {
            tamanio = "Departamento grande";
        }

        infoDepartamento.innerHTML = `
            <div class="resultado-card">
                <img src="img/${depto.imagen}" alt="${depto.nombre}">
                <h3>${depto.nombre}</h3>
                <p>${tamanio}</p>
                <p><strong>Cabecera departamental:</strong> ${depto.cabecera}</p>
                <p><strong>Extensión territorial:</strong> ${depto.extension}</p>
                <p><strong>Población aproximada:</strong> ${depto.poblacion}</p>
                <p><strong>Clima predominante:</strong> ${depto.clima}</p>
                <p><strong>Lugar turístico destacado:</strong> ${depto.turismo}</p>
            </div>
        `;
    });

});