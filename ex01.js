const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Informe o valor do seu saldo: ", (valor) => {

    let saldo = Number (valor);

  if (saldo >= 0) {
console.log("O saldo é positivo");
}
 else { 
    (saldo <= 0);
    console.log("O saldo é negativo");
}

ler.close();
});