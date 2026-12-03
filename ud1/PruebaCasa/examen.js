const fs = require("fs");
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Pequeño separador para que la salida por consola sea legible
const separador = () => console.log("\n=========================================\n");

const pedidos = [
    { id: 101, cliente: "Ana", total: 85, entregado: true },
    { id: 102, cliente: "Luis", total: 150, entregado: false },
    { id: 103, cliente: "Marta", total: 45, entregado: false },
    { id: 104, cliente: "Pedro", total: 210, entregado: true },
    { id: 105, cliente: "Lucía", total: 120, entregado: false }
];

// =====================================================================
// EJERCICIO 1. Gestión de pedidos
// =====================================================================
console.log("EJERCICIO 1. GESTIÓN DE PEDIDOS\n");

// Pedidos pendientes = los que NO están entregados.
// filter() devuelve un array NUEVO con los elementos que cumplen la condición,
// por lo que no modifica el array original.
const pedidosPendientes = pedidos.filter(pedido => !pedido.entregado);

// a) Número de pedidos pendientes
// El enunciado pide el NÚMERO, es decir, la cantidad: basta con .length
console.log("a) Número de pedidos pendientes:", pedidosPendientes.length);
separador();

// b) Importe total de los pedidos pendientes
// reduce() recorre el array acumulando un valor (sum). Empezamos en 0 y
// vamos sumando el campo total de cada pedido pendiente.
const importeTotalPendientes = pedidosPendientes.reduce((sum, { total }) => sum + total, 0);
console.log("b) Importe total de pedidos pendientes:", importeTotalPendientes, "€");
separador();

// c) ¿Existe algún pedido con importe superior a 200 €?
// some() devuelve true/false: es el método adecuado cuando solo queremos
// saber si AL MENOS UNO cumple la condición (más claro que find()).
const algunoSupera200 = pedidos.some(pedido => pedido.total > 200);
console.log("c) ¿Algún pedido supera los 200 €?:", algunoSupera200 ? "Sí" : "No");
separador();

// d) Nuevo array con cliente e importe de los pedidos PENDIENTES,
//    ordenado de mayor a menor importe, sin modificar el original.
// - map() crea un array nuevo de objetos {cliente, importe}.
//   (En tu versión usabas push dentro de map, mezclando cliente e importe
//   en un array plano; map ya devuelve el array, no hace falta push.)
// - sort() ordena el array nuevo IN SITU, pero como ese array es una copia
//   creada por filter/map, el array "pedidos" original queda intacto.
// - (a, b) => b.importe - a.importe  -> orden descendente.
const clientesImportePendientes = pedidosPendientes
    .map(({ cliente, total }) => ({ cliente, importe: total }))
    .sort((a, b) => b.importe - a.importe);

console.log("d) Clientes e importes pendientes (mayor a menor):");
console.log(clientesImportePendientes);
separador();

// =====================================================================
// EJERCICIO 2. Análisis de calificaciones
// =====================================================================

// Función flecha que recibe un array de notas y devuelve un objeto con
// estadísticas, o un mensaje si el array está vacío.
const analizarNotas = notas => {
    // Gestión del array vacío (0,4 puntos): comprobamos antes de calcular,
    // porque Math.max() de nada daría -Infinity y la media dividiría entre 0.
    if (notas.length === 0) {
        return "No hay calificaciones para analizar.";
    }

    return {
        // El operador spread (...) pasa los elementos del array como
        // argumentos sueltos a Math.max / Math.min (sin usar bucles).
        notaMaxima: Math.max(...notas),
        notaMinima: Math.min(...notas),
        // Media = suma de todas las notas / cantidad de notas
        media: Number((notas.reduce((suma, nota) => suma + nota, 0) / notas.length).toFixed(2)),
        // Aprobados: filtramos las notas >= 5 y contamos
        aprobados: notas.filter(nota => nota >= 5).length
    };
};

// Pruebas: dos arrays distintos y uno vacío
console.log("EJERCICIO 2. ANÁLISIS DE CALIFICACIONES\n");
console.log("Array 1:", analizarNotas([4, 7.5, 9, 5, 2.5, 6]));
console.log("Array 2:", analizarNotas([10, 8, 9.5, 7]));
console.log("Array vacío:", analizarNotas([]));
separador();

// =====================================================================
// EJERCICIO 3. Catálogo de videojuegos
// =====================================================================

// a) filtrarPorGenero: devuelve los videojuegos del género indicado
//    SIN distinguir mayúsculas/minúsculas.
// Pasamos ambos textos a minúsculas antes de comparar. Tu versión usaba ==
// directamente, por lo que "aventura" no habría encontrado "Aventura".
// trim() elimina espacios accidentales al escribir por terminal.
const filtrarPorGenero = (videojuegos, genero) =>
    videojuegos.filter(
        videojuego => videojuego.genero.toLowerCase() === genero.trim().toLowerCase()
    );

// Función que realiza los apartados b), c) y d) para un género dado.
const consultarCatalogo = genero => {
    // Leemos el JSON (debe estar en la misma carpeta que este archivo).
    // JSON.parse convierte el texto en un array de objetos JavaScript.
    const videojuegos = JSON.parse(fs.readFileSync("videojuegos.json", "utf-8"));

    const videojuegosGenero = filtrarPorGenero(videojuegos, genero);

    // b) Mostrar título y precio de los videojuegos encontrados.
    //    Si no hay resultados, informar de ello.
    console.log(`b) Videojuegos del género "${genero}":`);
    if (videojuegosGenero.length === 0) {
        console.log("   No se han encontrado videojuegos de ese género.");
        separador();
        return; // Sin resultados no tiene sentido seguir con c) y d)
    }
    // map() transforma cada juego en un objeto con solo título y precio
    // y console.table lo muestra en forma de tabla.
    console.table(videojuegosGenero.map(({ titulo, precio }) => ({ titulo, precio })));
    separador();

    // c) Videojuegos DISPONIBLES del género, ordenados de mayor a menor precio.
    // filter() ya crea un array nuevo, así que sort() no toca el original.
    // (Si ordenásemos directamente "videojuegosGenero" también sería una
    // copia, pero conviene tenerlo claro: nunca hacer sort sobre el array
    // leído del JSON.)
    const disponiblesOrdenados = videojuegosGenero
        .filter(juego => juego.disponible === true)
        .sort((a, b) => b.precio - a.precio);

    console.log("c) Videojuegos disponibles ordenados por precio (mayor a menor):");
    console.table(disponiblesOrdenados, ["titulo", "genero", "precio", "disponible"]);
    separador();

    // d) ¿Algún videojuego disponible supera los 50 €?
    // Tu versión usaba filter(...) != null, que SIEMPRE es true porque filter
    // devuelve un array (aunque esté vacío), nunca null. El método correcto
    // es some(), que devuelve true/false.
    const algunoSupera50 = disponiblesOrdenados.some(juego => juego.precio > 50);
    console.log("d) ¿Algún videojuego disponible supera los 50 €?:", algunoSupera50 ? "Sí" : "No");
    separador();
};

// =====================================================================
// EJERCICIO 4. Validación de jugadores
// =====================================================================

// a) y b) validarJugador devuelve una Promesa.
// - resolve(...) -> se cumple la promesa (jugador válido).
// - reject(...)  -> se rechaza la promesa; aquí pasamos un array con TODOS
//   los motivos por los que el jugador no es válido (no solo el primero).
const validarJugador = jugador =>
    new Promise((resolve, reject) => {
        const motivos = [];

        if (jugador.edad < 18) {
            motivos.push(`La edad (${jugador.edad}) es inferior a 18 años`);
        }
        if (jugador.nivel < 10) {
            motivos.push(`El nivel (${jugador.nivel}) es inferior a 10`);
        }

        // Si no se ha acumulado ningún motivo, cumple ambas condiciones.
        if (motivos.length === 0) {
            resolve(`El jugador ${jugador.nombre} es válido`);
        } else {
            reject(motivos);
        }
    });

// c) Función asíncrona que gestiona la promesa con async/await y try/catch.
// - await "espera" a que la promesa termine y devuelve el valor de resolve.
// - Si la promesa se rechaza, await lanza una excepción con el valor de
//   reject, que capturamos en el catch.
const comprobarJugador = async jugador => {
    try {
        const resultado = await validarJugador(jugador);
        console.log("✔", resultado);
    } catch (motivos) {
        console.log(`✘ El jugador ${jugador.nombre} NO es válido. Motivos:`);
        // map() para imprimir cada motivo sin usar bucles
        motivos.map(motivo => console.log("   -", motivo));
    }
};

// d) Prueba con dos jugadores: uno válido y otro que incumple ambas condiciones.
const ejercicio4 = async () => {
    console.log("EJERCICIO 4. VALIDACIÓN DE JUGADORES\n");
    await comprobarJugador({ nombre: "Carlos", edad: 25, nivel: 15 }); // válido
    await comprobarJugador({ nombre: "Lola", edad: 16, nivel: 5 });    // incumple ambas
    separador();
};

// =====================================================================
// PROGRAMA PRINCIPAL
// =====================================================================

// rl.question usa callbacks; la envolvemos en una promesa para poder usar
// await y así garantizar el orden: primero pedimos el género (Ej. 3) y
// después ejecutamos el Ej. 4.
const preguntar = texto => new Promise(resolve => rl.question(texto, resolve));

const main = async () => {
    console.log("EJERCICIO 3. CATÁLOGO DE VIDEOJUEGOS\n");
    const genero = await preguntar("Introduce el género a consultar: ");
    console.log();
    consultarCatalogo(genero);

    await ejercicio4();

    rl.close(); // Cerramos readline para que el programa termine
};

main();