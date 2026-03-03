const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Informe o primeiro valor ', (v1) => {
    rl.question('Informe o segundo valor ', (v2) => {
        rl.question('Infrome a operação \n 1 = + \n 2 = - \n 3 = * \n 4 = /', (v3)=> {

    let numero1 = Number(v1);
    let numero2 = Number(v2);
    let numero3 = Number(v3);

        switch (v3) {

case "1":
    console.log((v1 + v2))
    rl.close(); 
break;

case "2":
    console.log((v1 - v2))
    rl.close(); 
break;

case "3":
    console.log((v1 * v2))
    rl.close(); 
break;

case "4":
    console.log((v1 / v2))
    rl.close(); 
break;

default:
    console.log("Inválido")

       }
 rl.close(); 
})
})
}); 