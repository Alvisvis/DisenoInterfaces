export const obtenerProductos = () => [
    { id: 1, nombre: "Laptop", precio: 1000},
    { id: 2, nombre: "Telefono", precio: 500}
];

export const calcularTotal = productos => productos.reduce((sum,{ precio }) => sum+ precio, 0);