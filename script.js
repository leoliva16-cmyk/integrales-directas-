function integrar() {

    let funcion = document.getElementById("funcion").value.trim().toLowerCase();

    let resultado = "";

    if (funcion === "") {

        resultado = "Ingrese una función válida.";

    }

    else if (funcion === "x") {

        resultado = "(x^2)/2 + C";

    }

    else if (funcion === "x^2") {

        resultado = "(x^3)/3 + C";

    }

    else if (funcion === "x^3") {

        resultado = "(x^4)/4 + C";

    }

    else if (funcion === "x^4") {

        resultado = "(x^5)/5 + C";

    }

    else if (funcion === "sin(x)") {

        resultado = "-cos(x) + C";

    }

    else if (funcion === "cos(x)") {

        resultado = "sin(x) + C";

    }

    else if (funcion === "e^x") {

        resultado = "e^x + C";

    }

    else if (funcion === "1/x") {

        resultado = "ln|x| + C";

    }

    else if (!isNaN(funcion)) {

        resultado = funcion + "x + C";

    }

    else {

        resultado = "Integral directa no registrada.";

    }

    document.getElementById("resultado").innerHTML =
    "<strong>Función:</strong> " + funcion +
    "<br><br>" +
    "<strong>Integral:</strong> " + resultado;
}

function limpiar() {

    document.getElementById("funcion").value = "";

    document.getElementById("resultado").innerHTML =
    "Esperando función...";
}

window.onload = function() {

    document.getElementById("fecha").innerHTML =
    "Fecha: " + new Date().toLocaleDateString();

};