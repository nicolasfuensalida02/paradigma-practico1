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

let tareas = [];

async function menu() {
    let opcion;
    let nombre = await input("Ingrese su nombre: ");
    console.clear();
    console.log("\n¡ Hola", nombre, "!\n");
    console.log("¿Qué deseas hacer?\n");

    do {

        opcion = parseInt(await input("    [1] - Ver mis tareas.\n    [2] - Buscar una tarea.\n    [3] - Agregar una tarea.\n    [0] - Salir.\n\n⫸ "));

        if (![1, 2, 3, 0].includes(opcion) || isNaN(opcion)) {
            console.log("Opciones correctas: 1, 2, 3 y 0");
            console.log("Respuesta incorrecta: ", opcion);
            continue;
        }

        switch (opcion) {
            case 1:
                if (tareas.length === 0) {
                    console.log("Todavia no has guardado ninguna tarea.");
                    break;
                }

                console.clear();
                console.log("¿Qué tareas deseas ver?\n");

                let opcionTarea;

                do {
                    console.log("    [1] - Todas\n    [2] - Pendientes\n    [3] - En curso\n    [4] - Terminadas\n    [0] - Volver\n ");
                    opcionTarea = parseInt(await input("Ingrese la opcion:\n⫸ "));

                    if (opcionTarea === 1) {
                        for (let i = 0; i < tareas.length; i++) {
                            console.log("Tarea N: ", (i + 1));
                            console.log("Titulo: ", tareas[i].titulo);
                            console.log("Descripcion: ", tareas[i].descripcion);
                            console.log("Estado: ", tareas[i].estado);
                            console.log("Dificultad: ", tareas[i].dificultad);
                            console.log("Vencimiento: ", tareas[i].vencimiento);
                        }
                    } else if (opcionTarea === 2) {
                        for (let i = 0; i < tareas.length; i++) {
                            if (tareas[i].estado === "Pendiente") {
                                console.log("Tarea N: ", (i + 1));
                                console.log("Titulo: ", tareas[i].titulo);
                                console.log("Descripcion: ", tareas[i].descripcion);
                                console.log("Estado: ", tareas[i].estado);
                                console.log("Dificultad: ", tareas[i].dificultad);
                                console.log("Vencimiento: ", tareas[i].vencimiento);
                            }
                        }
                    } else if (opcionTarea === 3) {
                        for (let i = 0; i < tareas.length; i++) {
                            if (tareas[i].estado === "En curso") {
                                console.log("Tarea N: ", (i + 1));
                                console.log("Titulo: ", tareas[i].titulo);
                                console.log("Descripcion: ", tareas[i].descripcion);
                                console.log("Estado: ", tareas[i].estado);
                                console.log("Dificultad: ", tareas[i].dificultad);
                                console.log("Vencimiento: ", tareas[i].vencimiento);
                            }
                        }
                    } else if (opcionTarea === 4) {
                        for (let i = 0; i < tareas.length; i++) {
                            if (tareas[i].estado === "Terminada") {
                                console.log("Tarea N: ", (i + 1));
                                console.log("Titulo: ", tareas[i].titulo);
                                console.log("Descripcion: ", tareas[i].descripcion);
                                console.log("Estado: ", tareas[i].estado);
                                console.log("Dificultad: ", tareas[i].dificultad);
                                console.log("Vencimiento: ", tareas[i].vencimiento);
                            }
                        }
                    } else if (opcionTarea === 0) {
                        console.log("Volviendo al menú principal.");
                        break;
                    } else {
                        console.log("Opcion incorrecta.");
                    }
                } while (opcionTarea !== 0);

                break;

            case 2:
                if (tareas.length === 0) {
                    console.log("Todavia no guardo ninguna tarea.\n");
                } else {
                    console.log("\nEstas son todas tus tareas.\n");

                    for (let i = 0; i < tareas.length; i++) {
                        console.log("[", (i + 1), "] - ", tareas[i].titulo);
                    }

                    console.log("\n¿Deseas ver los detalles de alguna?\nIntroduce el numero para verla o 0 para volver.\n⫸ ");
                    let opcionTarea = parseInt(await input("Ingrese la opcion:\n⫸ "));

                    if (opcionTarea > 0 && opcionTarea <= tareas.length) {
                        let tarea = tareas[opcionTarea - 1];
                        console.log("Tarea N: ", opcionTarea);
                        console.log("Titulo: ", tarea.titulo);
                        console.log("Descripcion: ", tarea.descripcion);
                        console.log("Estado: ", tarea.estado);
                        console.log("Dificultad: ", tarea.dificultad);
                        console.log("Vencimiento: ", tarea.vencimiento);
                    } else if (opcionTarea === 0) {
                        console.log("Volviendo al menú principal.");
                    } else {
                        console.log("Opcion incorrecta.");
                    }
                }
                break;

            case 3:
                console.log("Cuantas tareas desea crear: ");
                let cantTareas = parseInt(await input("Numero de tareas a crear ⫸ "));

                for (let i = 0; i < cantTareas; i++) {
                    console.log("\nTarea N[", (i + 1), "]\n");

                    console.log("Estas creando una nueva tarea.\n");

                    let titulo = "";
                    while (titulo.trim() === "" || titulo.length > 100) {
                        titulo = await input("Ingrese el titulo: ");
                        if (titulo.trim() === "") {
                            console.log("No puede ir vacio el titulo.");
                        } else if (titulo.length > 100) {
                            console.log("El titulo no puede tener mas que 100 caracteres.");
                        }
                    }

                    let descripcion = "";
                    while (descripcion.trim() === "" || descripcion.length > 500) {
                        descripcion = await input("Ingrese la descripcion: ");
                        if (descripcion.length > 500) {
                            console.log("La descripcion no puede tener mas de 500 caracteres.");
                        }
                    }

                    estado = "Pendiente";
                    console.log("Estado\n [1] - Pendiente\n [2] - En curso\n [3] - Terminadas\n [0] - Salir");
                    let opcionEstado = parseInt(await input("Ingrese la opcion: "));

                    switch (opcionEstado) {
                        case 1: estado = "Pendiente"; break;
                        case 2: estado = "En curso"; break;
                        case 3: estado = "Terminada"; break;
                        case 0: console.log("Volviendo a el menu principal."); break;
                    }

                    let dificultad = parseInt(await input("Dificultad ([1] / [2] / [3]): "));

                    if (![1, 2, 3].includes(dificultad) || isNaN(dificultad)) {
                        console.log("Respuestas correctas [1] / [2] / [3]\nRespuesta incorrecta: ", dificultad);
                        continue;
                    }
                    if (dificultad === 1) {
                        dificultad = "🌟🌑🌑";
                    } else if (dificultad === 2) {
                        dificultad = "🌟🌟🌑";
                    } else {
                        dificultad = "🌟🌟🌟";
                    }

                    let vencimiento = "";

                    if (vencimiento.trim() === "") {
                        vencimiento = await input("Vencimiento: ");
                    }

                    tareas.push({ titulo, descripcion, estado, dificultad, vencimiento });
                    console.log("Tarea guardada.");
                }
                break;
        }

    } while (opcion !== 0);

    rl.close();
}

async function main() {
    menu();
}

main();
