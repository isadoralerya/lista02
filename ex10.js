const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Informe seu pedido \n 1 = Pizza \n 2 = Hambúrger \n 3 = Salada \n', (v1) => {
    
    let nimero = Number(v1);
        
    switch (v1) {

case "1":
    console.log("Pizza")
break;

case "2":
    console.log("Hambúrger")
break;

case "3":
    console.log("Salada")
break;

default:
    console.log("Número inválido")

}
rl.close();
});