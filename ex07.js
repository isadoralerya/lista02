const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Informe o primeiro valor ', (v1) => {
    rl.question('Informe o segundo valor ', (v2) => {

    let n1 = Number(v1);
    let n2 = Number(v2);

        if (v1 > v2){
            console.log("O valor 1 é maior que o valor 2");
        } else if (v1 == v2){
            console.log("Os dois valores são iguais")
        } else {
            console.log("O valor 2 é maior que o valor 1")
        }

    rl.close();
    })
    });