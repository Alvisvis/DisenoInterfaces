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


const usersJSON = fs.readFileSync("./usuarios.json", "utf8")
const usuarios = JSON.parse(usersJSON)

async function main() {

    const nombreUser = await preguntar("Introduce el nombre del usuario:\n")

    const user = usuarios.find(user => user.nombre.toLowerCase().trim() === nombreUser.toLowerCase().trim())

    if (!user) {
        console.log("No existe un usuario con ese nombre")
    } else {
        console.log(user)
    }
    const nuevo = await preguntar("Quieres insertar otro user? (s/n)")

    if (nuevo === "s") {
        const nombre = await preguntar("Introduce el nombre:\n")
        const edad = Number(await preguntar("Introduce la edad:\n"))

        const nuevoID = usuarios.length + 1
        usuarios.push({
            "id": nuevoID,
            "nombre": nombre,
            "edad": edad,
            "activo": true
        })
    }
    console.log(usuarios)
    rl.close()

}
main()















