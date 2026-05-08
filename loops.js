/* // Pedir para o usuário digitar 1 número
let numero = Number(prompt("Digite um número:"));

// Se for número de verdade
if (!isNaN(numero)) {
    
    // criar contador = 0
    let contador = 0;

    // Enquanto contador < 1000
    while (contador < 1000) {
        
        // mostrar número X contador
        console.log(numero * contador);

        // contador = contador + 1
        contador = contador + 1;
    }

} else {
    console.log("Valor inválido, digite apenas números.");
}

// FIM DO PROGRAMA */

const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Digite um número: ", function(input) {
    let numero = Number(input);

    if (!isNaN(numero)) {
        let contador = 0;

        while (contador < 1000) {
            console.log(numero * contador);
            contador++;
        }
    } else {
        console.log("Valor inválido.");
    }

    rl.close();
});