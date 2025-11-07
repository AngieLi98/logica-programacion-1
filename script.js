const prompt = require("prompt-sync")();

let numero1 = Number(prompt("Ingresa el primer número: "))
let numero2 = Number(prompt("Ingresa el segundo número: "))
let numero3 = Number(prompt("Ingresa el tercer número: "))

let numeros = [numero1, numero2, numero3]

if(numero1 === numero2 || numero1 === numero3 || numero2 === numero3){
    console.log("Hay números son iguales");
}

function mayorAmenor() {
    numeros.sort(function(a, b) {
    return b - a;
})
    console.log("De mayor a menor:", numeros);
}

function menorAmayor() {
    numeros.sort(function(a, b) {
    return a - b;
})
    console.log("De menor a mayor:", numeros);
}

mayorAmenor()
menorAmayor()