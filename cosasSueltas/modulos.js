import { obtenerProductos, calcularTotal } from "./util.js";

const ComponenteCarrito = () => {
    const productos = obtenerProductos();
    const total = calcularTotal(productos);
    console.log("Productos:", productos);
    console.log("Total", total);
};
ComponenteCarrito();