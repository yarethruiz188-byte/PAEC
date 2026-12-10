document.addEventListener("DOMContentLoaded", () => {
    // 1. Cargar cualquier imagen desde el dispositivo sin importar nombre ni ruta
    const inputsImagen = document.querySelectorAll('input[type="file"][data-target]');
    inputsImagen.forEach((input) => {
        input.addEventListener("change", (e) => {
            const archivo = e.target.files[0];
            if (!archivo) return;

            const idDestino = input.getAttribute("data-target");
            const imgDestino = document.getElementById(idDestino);
            if (imgDestino) {
                imgDestino.src = URL.createObjectURL(archivo);
            }
        });
    });

    // 2. Mensajes de reflexión sobre el cuidado de los espacios escolares
    const mensajesReflexion = [
        "🌱 Cuidar las áreas de convivencia del CBTIS No. 5 ayuda a mantener un ambiente limpio y agradable para todos.",
        "♻️ Reutilizar y reciclar materiales reduce residuos y fomenta el compromiso ambiental en la escuela.",
        "🤝 El mobiliario de fierro dura más cuando todos lo usamos con respeto y responsabilidad.",
        "📚 Contar con espacios cómodos facilita estudiar, descansar y convivir en armonía."
    ];

    const btnMensaje = document.getElementById("btn-mensaje");
    const textoMensaje = document.getElementById("texto-mensaje");

    btnMensaje.addEventListener("click", () => {
        const indice = Math.floor(Math.random() * mensajesReflexion.length);
        textoMensaje.textContent = mensajesReflexion[indice];
        textoMensaje.classList.remove("oculto");
    });

    // 3. Calculadora para sumar cantidades de latas recolectadas
    const btnCalcular = document.getElementById("btn-calcular");
    const resultadoCalc = document.getElementById("resultado-calc");

    btnCalcular.addEventListener("click", () => {
        const cant1 = parseInt(document.getElementById("latas1").value, 10) || 0;
        const cant2 = parseInt(document.getElementById("latas2").value, 10) || 0;
        const cant3 = parseInt(document.getElementById("latas3").value, 10) || 0;

        if (cant1 < 0 || cant2 < 0 ||cant3 < 0) {
            resultadoCalc.textContent = "⚠️ Ingresa cantidades positivas.";
            return;
        }

        const total = cant1 + cant2 + cant3;
        resultadoCalc.textContent = `✅ Total sumado: ${total} latas recolectadas.`;
    });

    // 4. Encuesta interactiva sobre preferencia de espacios de convivencia
    const formEncuesta = document.getElementById("form-encuesta");
    const resultadoEncuesta = document.getElementById("resultado-encuesta");

    formEncuesta.addEventListener("submit", (e) => {
        e.preventDefault();
        const seleccionada = document.querySelector('input[name="espacio"]:checked');
        if (seleccionada) {
            resultadoEncuesta.textContent = `🗳️ Voto registrado para: "${seleccionada.value}".`;
        }
    });

    // 5. Cambiar tema de colores de la página
    const btnTema = document.getElementById("btn-tema");
    btnTema.addEventListener("click", () => {
        document.body.classList.toggle("tema-azul");
    });

    // 6. Contador de personas que apoyan el proyecto
    const btnApoyo = document.getElementById("btn-apoyo");
    const contadorSpan = document.getElementById("contador-apoyo");
    let apoyos = 0;

    btnApoyo.addEventListener("click", () => {
        apoyos += 1;
        contadorSpan.textContent = apoyos;
    });
});