const fs = require("fs");
const readline = require("readline");

// EJERCICIO 1. Gestión de pedidos
// a) Número de pedidos pendientes
// b) Importe total de pedidos pendientes
// c) Comprobar si algún pedido supera los 200 €
// d) Crear y ordenar un nuevo array con cliente e importe

const pedidos = [
    { id: 101, cliente: "Ana", total: 85, entregado: true },
    { id: 102, cliente: "Luis", total: 150, entregado: false },
    { id: 103, cliente: "Marta", total: 45, entregado: false },
    { id: 104, cliente: "Pedro", total: 210, entregado: true },
    { id: 105, cliente: "Lucía", total: 120, entregado: false }
];

const pendientes = pedidos.filter(p => !p.entregado);

console.log("Número de pedidos pendientes:", pendientes.length);

const totalPendiente = pendientes.reduce((suma, p) => suma + p.total, 0);

console.log("Importe total pendiente:", totalPendiente);

console.log(
    "¿Hay algún pedido superior a 200 €?",
    pedidos.some(p => p.total > 200)
);

const resumenPedidos = pendientes
    .map(p => ({ cliente: p.cliente, total: p.total }))
    .sort((a, b) => b.total - a.total);

console.log("Pedidos pendientes ordenados:", resumenPedidos);


// EJERCICIO 2. Análisis de calificaciones
// Definir y probar la función analizarNotas(notas)

const analizarNotas = notas => {
    if (notas.length === 0) {
        return "No hay calificaciones para analizar";
    }

    return {
        maxima: Math.max(...notas),
        minima: Math.min(...notas),
        media: notas.reduce((suma, nota) => suma + nota, 0) / notas.length,
        aprobados: notas.filter(nota => nota >= 5).length
    };
};

console.log(analizarNotas([4, 7, 8, 3, 6]));
console.log(analizarNotas([5, 9, 2, 10]));
console.log(analizarNotas([]));



// EJERCICIO 3. Catálogo de videojuegos
// Leer videojuegos.json y solicitar el género por terminal
// a) Definir la función filtrarPorGenero(videojuegos, genero)
// b) Mostrar título y precio de los videojuegos encontrados
// c) Obtener y ordenar los videojuegos disponibles del género
// d) Comprobar si algún videojuego disponible supera los 50 €

const videojuegos = JSON.parse(
    fs.readFileSync("videojuegos.json", "utf8")
);

const filtrarPorGenero = (videojuegos, genero) =>
    videojuegos.filter(
        v => v.genero.toLowerCase() === genero.toLowerCase()
    );

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Introduce un género: ", genero => {
    const encontrados = filtrarPorGenero(videojuegos, genero);

    if (encontrados.length === 0) {
        console.log("No se han encontrado videojuegos.");
    } else {
        console.log(encontrados.map(v => v.titulo + " - " + v.precio + " €"));

        const disponibles = encontrados
            .filter(v => v.disponible)
            .sort((a, b) => b.precio - a.precio);

        console.log("Videojuegos disponibles ordenados por precio:");
        console.log(disponibles);

        const hayCaros = disponibles.some(v => v.precio > 50);

        console.log(
            hayCaros
                ? "Hay videojuegos que superan los 50 €."
                : "No hay videojuegos que superen los 50 €."
        );
    }

    rl.close();
});


// EJERCICIO 4. Validación de jugadores
// a) Definir la función validarJugador(jugador) mediante promesas
// b) Rechazar la promesa indicando todos los motivos
// c) Gestionar el resultado con async/await y try/catch
// d) Probar un jugador válido y otro que incumpla ambas condiciones

const validarJugador = jugador => {
    return new Promise((resolve, reject) => {
        const errores = [];

        if (jugador.edad < 18) {
            errores.push("Debe tener al menos 18 años");
        }

        if (jugador.nivel < 10) {
            errores.push("Debe tener un nivel mínimo de 10");
        }

        if (errores.length > 0) {
            reject(new Error(errores.join(". ")));
        } else {
            resolve("Jugador válido");
        }
    });
};

const comprobarJugador = async jugador => {
    try {
        const resultado = await validarJugador(jugador);
        console.log(resultado);
    } catch (error) {
        console.log(error.message);
    }
};

comprobarJugador({ edad: 20, nivel: 15 });
comprobarJugador({ edad: 16, nivel: 5 });