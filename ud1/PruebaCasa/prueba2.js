const fs = require("fs")

const readline = require("readline")

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

function preguntar(texto) {
    return new Promise(resolve => {
        rl.question(texto, respuesta => {
            resolve(respuesta)
        })
    })
}

const peliculas = fs.readFileSync("./pelis2.json", "utf8")

const pelis = JSON.parse(peliculas)


async function main() {
    try {
        const director = await preguntar("Nombre del director:\n")
        const pelisDirector = pelis.filter(peli => peli.director.toLowerCase().trim() === director.toLowerCase().trim())

        if (pelisDirector.length === 0) {
            return console.log("No hay peliculas de este director")
        }

        const pelisDisponibles = pelisDirector.filter(peli => peli.disponible).map(peli => ({
            titulo: peli.titulo,
            precio: peli.precio
        }))

        if (pelisDisponibles.length === 0) {
            return console.log("No hay peliculas disponibles de este director")
        }

        const ordenadas = pelisDisponibles.sort((a, b) => a.precio - b.precio)


        const total = pelisDisponibles.reduce((total, peli) => total + peli.precio, 0)


        const superaCatorce = pelisDisponibles.some(peli => peli.precio > 13)

        console.log("\nDISPONIBLES")
        console.log(pelisDisponibles)
        console.log("\nORDENADAS")
        console.log(ordenadas)
        console.log("\nPrecio total")
        console.log(total)
        console.log("\nMayor de 13€")
        console.log(superaCatorce)

    } catch (error) {
        console.log("ERROR:", error.message)
    } finally {
        rl.close()
    }
}

main()












