const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Informe o mês", (valor1) => {
    
    let numero1 = Number(valor1);
        
    switch (valor1) {

case "12":
case "1":
case "2":
    console.log("Verão")
break;

case "3":
case "4":
case "5":
    console.log("Outono")
break;

case "6":
case "7":
case "8":
    console.log("Inverno")
break;

case "9":
case "10":
case "11":
    console.log("Primavera")
break;

default:
    console.log("Número inválido")


}

rl.close();
});