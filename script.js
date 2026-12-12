function evaluarAdopcion() {
    let p1 = parseInt(document.getElementById("preg1").value);
    let p2 = parseInt(document.getElementById("preg2").value);
    let p3 = parseInt(document.getElementById("preg3").value);
    let salida = document.getElementById("resultadoTest");

    let puntos = p1 + p2 + p3;

    if (puntos >= 5) {
        salida.textContent = "Puntaje: " + puntos + "/6 — pefetito Cuentas con muy buenas bases para adoptar de forma responsable.";
    } else if (puntos >= 3) {
        salida.textContent = "Puntaje: " + puntos + "/6 — Vas por buen camino pero te falta papa .";
    } else {
        salida.textContent = "Puntaje: " + puntos + "/6 — Todavia no mi rey.";
    }
}

function calcularRacion() {
    let peso = parseFloat(document.getElementById("pesoMascota").value);
    let salida = document.getElementById("resultadoRacion");

    if (isNaN(peso) || peso <= 0) {
        salida.textContent = "Escribe un peso válido mayor a 0 kg.";
        return;
    }

    let gramosAprox = Math.round(peso * 20);
    salida.textContent = "Estimación para " + peso + " kg: ~" + gramosAprox + " g de alimento al día (ajusta según edad y marca con tu veterinario).";
}



function enviarApoyo(evento) {
    evento.preventDefault();
    let nombre = document.getElementById("nombreApoyo").value.trim();
    let tipo = document.getElementById("tipoApoyo").value;
    let mensaje = document.getElementById("mensajeApoyo").value.trim();
    let salida = document.getElementById("resultadoApoyo");

    if (nombre === "" || mensaje === "") {
        salida.textContent = "Por favor completa tu nombre y un mensaje antes de enviar.";
        return;
    }

    salida.textContent = "¡Gracias, " + nombre + "! Registramos tu interés en: " + tipo + " — Mensaje: \"" + mensaje + "\".";
}