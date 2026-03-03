const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Informe um número de 1 a 7:", (valor) => {

    let numero = Number(valor);


    if 
    (numero = 1) {
        console.log("Segunda-Feira");
    }
    else if (numero = 2) {
        console.log("Terça-Feira");
   }
    else if (numero = 3) {
        console.log("Quarta-Feira");
    }
    else if (numero = 4) {
        console.log("Quinta-Feira");
    }
    else if (numero = 5) {
        console.log("Sexta-Feira");
    }
    else if (numero = 6) {
        console.log("Sábado");
    }
    else if (numero = 7) {
        console.log("Domingo");
    }   
});