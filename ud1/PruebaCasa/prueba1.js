const separador = () => console.log("\n============================================================\n")
{
    const arrayReservas = [
        { cliente: "Ana", noches: 5, precio: 80, estado: "confirmada" },
        { cliente: "Luis", noches: 2, precio: 120, estado: "pendiente" },
        { cliente: "Marta", noches: 7, precio: 65, estado: "confirmada" },
        { cliente: "Pedro", noches: 3, precio: 150, estado: "cancelada" },
        { cliente: "Lucía", noches: 4, precio: 100, estado: "pendiente" },
        { cliente: "Carlos", noches: 6, precio: 90, estado: "confirmada" },
        { cliente: "Elena", noches: 2, precio: 200, estado: "pendiente" }
    ];

    function reservasConfirmadas() {
        const confirmadas = arrayReservas.filter(reserva => reserva.estado == "confirmada")
        return confirmadas
    }

    function importeReservasPendientes() {

        const pendientes = arrayReservas.filter(reserva => reserva.estado === "pendiente")

        return pendientes.reduce((acumulador, reserva) => acumulador + (reserva.precio * reserva.noches), 0)

        /* 
        let total = 0;
        
        for (const reserva of pendientes){
            total += (reserva.precio * reserva.noches)
        } 
            
        return total;*/


    }

    function reservasConfirmadasMasTresNoches() {
        const confirmadas = arrayReservas.filter(reserva => reserva.estado == "confirmada")
        return confirmadas.every(reserva => reserva.noches >= 3)

        /*     
        const menosTresNoches = arrayReservas.filter(reserva => reserva.estado == "confirmada" && reserva.noches < 3)
        return menosTresNoches.length >0 
        */
    }

    function nuevoArrayNombreEImporte() {
        const confirmadas = arrayReservas.filter(reserva => reserva.estado === "confirmada")
        const nuevoArray = confirmadas.map(reserva => ({
            cliente: reserva.cliente,
            importe: reserva.noches * reserva.precio
        }))
        nuevoArray.sort((a, b) => b.importe - a.importe)

        return nuevoArray;
    }

    separador()
    console.log("Num reservas confirmadas")
    console.log(reservasConfirmadas().length)
    separador()

    console.log("Importe de reservas pendientes")
    console.log(importeReservasPendientes())
    separador()

    console.log("HAY RESERVAS CONFIRMADAS CON MENOS DE TRES NOCHES")
    console.log(reservasConfirmadasMasTresNoches())
    separador()

    console.log("ARRAY ORDENADO DE cliente/importe")
    console.log(nuevoArrayNombreEImporte())
    separador()
}

{
    const empleados = [
        { nombre: "Ana", edad: 23, salario: 1800 },
        { nombre: "Luis", edad: 35, salario: 2500 },
        { nombre: "Marta", edad: 28, salario: 2100 },
        { nombre: "Pedro", edad: 19, salario: 1500 },
        { nombre: "Lucía", edad: 42, salario: 3000 }
    ];
    const vacio = []

    function analizarEmpleados(empleados) {

        if (empleados.length == 0) {
            return "Array vacío"
        }

        const salarios = empleados.map(e => e.salario) // SOLO SALARIOS EN NUM

        const maximo = Math.max(...salarios)
        const minimo = Math.min(...salarios)
        const medio = empleados.reduce((total, empleado) => total + empleado.salario, 0) / empleados.length

        const empleadosMasDosmil = empleados.filter(emp => emp.salario >= 2000).length

        const empMenos25 = empleados.some(emp => emp.edad < 25)

        return {
            numEmp: empleados.length,
            salarioMaximo: maximo,
            salarioMinimo: minimo,
            salarioMedio: medio,
            numMaxDos: empleadosMasDosmil,
            menorEdad: empMenos25

        };

    }

    console.log("EJERCICIO 2")
    console.log(analizarEmpleados(empleados))
    console.log("\nA2:")
    analizarEmpleados(vacio)
    separador()
}

{
    const fs = require("fs");
    const readline = require("readline")
    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    })

    const listaPelis = JSON.parse(fs.readFileSync("peliculas.json", "utf8"))


    console.log("\nEJERCICIO 3")
    console.log("LISTA PELIS\n", listaPelis)

    function preguntar(texto) {
        return new Promise(resolve => {
            rl.question(texto, respuesta => {
                resolve(respuesta);
            });
        });
    }

    function filtrarPorDirector(peliculas, director) {
        return peliculas.filter(pelicula => pelicula.director.toLowerCase().trim() === director.toLowerCase().trim())
    }




    async function main() {
        const director = await preguntar("Nombre del director:\n")
        const peliculasDirector = filtrarPorDirector(listaPelis, director)

        if(peliculasDirector.length === 0){
            return console.log("No hay peliculas de este director")}

        peliculasDirector.map(pelicula => console.log(pelicula.titulo + " " + pelicula.precio))
        
        const nuevoArrayPeliculasDisponibles = peliculasDirector.filter(pelicula => pelicula.disponible).map(pelicula => ({
            titulo: pelicula.titulo,
            precio: pelicula.precio
        }))
        nuevoArrayPeliculasDisponibles.sort((a, b) => a.precio - b.precio)

        console.log("NUEVO:")
        console.log(nuevoArrayPeliculasDisponibles)

        const total = nuevoArrayPeliculasDisponibles.reduce((total, pelicula) => total + pelicula.precio, 0)
        console.log("TOTAL: "+ total)
        console.log("Alguna supera los 13€?", nuevoArrayPeliculasDisponibles.some(pelicula => pelicula.precio > 13))

    }
    main().finally(() => rl.close())
}


{
    const compra = {
    comprador: "Carlos",
    edad: 16,
    importe: 35,
    pagada: false
};


function validarCompra(compra){
    const promera = new Promise((resolve, reject) => {
        resolve(
        compra.importe > 50 && compra.edad >= 18 && compra.pagada
    )})


}





}







