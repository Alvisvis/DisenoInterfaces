const fs = require("fs");
const readline = require("readline");
const { arrayBuffer } = require("stream/consumers");

const pedidos = [
    { id: 101, cliente: "Ana", total: 85, entregado: true },
    { id: 102, cliente: "Luis", total: 150, entregado: false },
    { id: 103, cliente: "Marta", total: 45, entregado: false },
    { id: 104, cliente: "Pedro", total: 210, entregado: true },
    { id: 105, cliente: "Lucía", total: 120, entregado: false }
];

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

const listaVideojuegos = JSON.parse(fs.readFileSync("videojuegos.json", "utf8"));


// EJERCICIO 1. Gestión de pedidos
// a) Número de pedidos pendientes
// b) Importe total de pedidos pendientes
// c) Comprobar si algún pedido supera los 200 €
// d) Crear y ordenar un nuevo array con cliente e importe

function gestionPedidos(){
    //Número pedidos pendientes
    let pedidosPendientes = pedidos.filter(pedido => pedido.entregado==false);
    console.log("El total de pedidos pendientes es ", pedidosPendientes.length);
    //Importes pendientes
    let costeTotal = 0;
    pedidosPendientes.map(pedido=>{
        costeTotal= costeTotal+pedido.total;
    })
    console.log("El total de los importes pendientes es ", costeTotal);
    //Comprobar pedidos superior a 200
    if(pedidosPendientes.find(pedido=> pedido.total>200)==undefined){
        console.log("No hay pedidos con un coste mayor de 200 euros");
    }else{
        console.log("Hay pedidos con un coste mayor de 200 euros");
    }
    //Nuevo array
    let {id, entregado,...nuevoArray} = pedidos;
    console.log(nuevoArray);
}

// EJERCICIO 2. Análisis de calificaciones
// Definir y probar la función analizarNotas(notas)

const analisisCalificaciones = (notas) =>{
    
    if(notas.length !=0){
    //Ordena notas
    let notasOrdenadas= notas.sort( (a,b)=> b-a);
    //Imprime la más alta
    console.log("La nota máxima es un ", notasOrdenadas[0])
    //Imprime la más baja
    console.log("La nota mínima es un ", notasOrdenadas[notasOrdenadas.length-1])
    let total=0;
    //Imprime la media
    notasOrdenadas.map((nota) => total=total+nota);
    console.log("La media del alumnado es de un ", total/notasOrdenadas.length)
    //Imprime la cantidad de alumnos aprobados
    console.log("Alumnos aprobados: ", notasOrdenadas.filter(nota=> nota>=5).length)
    }else{
        console.log("El array está vacío")
    }

}



// EJERCICIO 3. Catálogo de videojuegos
// Leer videojuegos.json y solicitar el género por terminal
// a) Definir la función filtrarPorGenero(videojuegos, genero)
// b) Mostrar título y precio de los videojuegos encontrados
// c) Obtener y ordenar los videojuegos disponibles del género
// d) Comprobar si algún videojuego disponible supera los 50 €

function filtrarPorGenero(videojuegos, genero) {
    //Filtrado por género
   let videojuegosGenero=videojuegos.filter(videojuego => videojuego.genero== genero);
    //Imprime por género
    if(videojuegosGenero.length==0){
        console.log("No tenemos juegos de ese género")
    } else{
        console.log("Juegos del género ",genero,": ")
        videojuegosGenero.map(videojuego=>{
            console.log("Título: ", videojuego.titulo, " Precio: ", videojuego.precio);
        });

        //Obtener y ordenar 
        console.log("Disponibles ordenados por precio: ")
        let videojuegosGeneroOrdenado= videojuegosGenero.filter(videojuego => videojuego.disponible==true).sort((a,b)=> b.precio-a.precio);
        videojuegosGeneroOrdenado.map(videojuego=>{
        console.log("Título: ", videojuego.titulo, " Precio: ", videojuego.precio, " Disponible: SI");
        });

        //Algún juego mayor de 50
        if(videojuegosGeneroOrdenado.find(videojuego => videojuego.precio>50)){
            console.log("Hay algún juego que vale más de 50 euros.")
        } else{
            console.log("No hay algún juego que vale más de 50 euros.")
        }

    }
    
}


// EJERCICIO 4. Validación de jugadores
// a) Definir la función validarJugador(jugador) mediante promesas
// b) Rechazar la promesa indicando todos los motivos
// c) Gestionar el resultado con async/await y try/catch
// d) Probar un jugador válido y otro que incumpla ambas condiciones

//Validación jugador
function validarJugador(jugador){
    return new Promise((resolve, reject)=> {
        if(jugador.edad>=18 && jugador.nivel>=10){
            resolve("El jugador es válido");
        }else{
            if(jugador.edad<18 && jugador.nivel<10){
                reject("El jugador no es válido porque no tiene ni la edad ni el nivel necesario")
            }else if(jugador.edad<18){
                reject("El jugador no es válido porque no tiene la edad necesaria")
            }else{
                reject("El jugador no es válido porque no tiene el nivel necesario")
            }
        }
    })
} 

//Gestion para validar jugadores
function validacionesJugadores(){
    try{
        console.log("Validación de Paco:", validarJugador({nombre: "Paco", edad: 19, nivel: 30}));
    }catch(error){
        console.log(error);
    }

    try{
        console.log("Validación de Manolo:",validarJugador({nombre: "Manolo", edad: 1, nivel: 3}));
    }catch(error){
        console.log(error);
    }
  
}
   

//Llamadas
gestionPedidos();
analisisCalificaciones([]);
analisisCalificaciones([3,1,9,5]);
analisisCalificaciones([0,4,10,1]);
filtrarPorGenero(listaVideojuegos, "RPG");
validacionesJugadores();