const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

   rl.question("Informe a idade: ", (valor) => {

    let idade = Number (valor);

    if (idade <= 17) {
        console.log("Menor de idade");
    } else {
        (idade <= 18);
        console.log("Maior de idade");
    }
        rl.close();
   });