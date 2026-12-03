{
    function cargarDatos() {
        return new Promise((resolve) => {
            setTimeout( () => {resolve("Datos cargados correctamente")}, 3000)
        });
    }

    function comprobarEdad(edad) {
        return new Promise((resolve, reject) => {

            if (edad >= 18) {
                resolve("Acceso permitido")
                return;
            }
            
            reject(new Error("Acceso denegado"))
        })
    }

    const p1 = {nombre: "Teclado",precio: 25,stock: 10}
    const p2 = {nombre: "",precio: 25,stock: 10}
    const p3 = {nombre: "Teclado",precio: -3,stock: 10}
    const p4 = {nombre: "Teclado",precio: 25,stock: -1}

    function validarProducto(producto) {
        return new Promise((resolve, reject) => {
            if (producto.nombre.trim() === '') {
                return reject(new Error("No tiene nombre"))
            }

            if (producto.precio <= 0) {
                return reject(new Error("Precio no válido"))
            }

            if (producto.stock < 0) {
                return reject(new Error("Stock no válido"))
            }

            resolve("Producto válido")
        })
    }

    async function main() {
        try {

            console.log("EJERCICIO 1")
            const datos = await cargarDatos()
            console.log(datos)

            console.log("\nEJERCICIO 2")
            const acceso = await comprobarEdad(17)
            console.log(acceso)

            console.log("\nEJERCICIO 3")
            console.log(await validarProducto(p1))
            console.log(await validarProducto(p2))
            
        } catch (error) {
            console.log("ERROR:", error.message)
        }
    }

    main()
}