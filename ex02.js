const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

   rl.question("Informe a temperatura: ", (valor) => {

    let temperatura = Number (valor);

    if 
    (temperatura <= 15) {
        console.log("O clima está frio");
}
    else 
        (temperatura >= 30) {
    console.log("O clima está quente");
}
    else {
        console.log("O clima está agradável");
}
ler.close();
});