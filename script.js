function calcular() {
    const entrada = document.getElementById("numero").value;
    const numero = Number(entrada);


    if (entrada === "" || isNaN(numero)) {
        document.getElementById("resultado").innerText =
            "Ingresa un número válido.";
        return;
    }

    let resultado = 1;
    for (let i = 1; i <= numero; i++) {
        resultado *= i;
    }

    document.getElementById("resultado").innerText =
        `El factorial de ${numero} es: ${resultado}`;
}
