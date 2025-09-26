// =======================
// Proyecto en Node.js
// =======================

// 1. Importar readline para pedir datos por consola
const readline = require("readline");

// 2. Crear la interfaz para leer y escribir en consola
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// 3. Función auxiliar para pedir entradas al usuario
function input(question) {
    return new Promise((resolve) => {
        rl.question(question, (answer) => {
            resolve(answer);
        });
    });
}

async function calculadora() {
    const num1 = parseInt(await input("Ingrese el primer numero: "));
    const num2 = parseInt(await input("Ingrese el segundo numero: "));
    const suma = num1 + num2;
    const resta = num1 - num2;
    const mult = num1 * num2;
    const division = num1 / num2;
    console.log("Suma: ", num1, " ", num2, " es: " + suma);
    console.log("Resta: ", num1, " ", num2, " es: " + resta);
    console.log("Multiplicación: ", num1, " ", num2, " es: " + mult);
    if (num2 !== 0) {
        console.log("División: ", num1, " ", num2, " es: " + division);
    } else {
        console.log("No se puede dividir por cero.");
    }
}

// 4. Función principal (simula el "main" de C/Java)
async function main() {

    await calculadora();
    rl.close();

}

// 5. Ejecutar el programa
main();