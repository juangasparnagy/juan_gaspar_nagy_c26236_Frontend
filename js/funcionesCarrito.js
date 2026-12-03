import {guardarCarrito,
        obtenerCarrito,
        vaciarCarritoStorage}
        from "./storage.js";

import {actualizarContador, mostrarMensaje} from "./ui.js"

export const agregarAlCarrito = (producto) => {
    const carrito = obtenerCarrito();
    carrito.push(producto);
    guardarCarrito(carrito);
    actualizarContador(carrito);
    mostrarMensaje("Se agregó el producto al carrito de compras")
}

export const eliminarProducto = (indice) => {
    const carrito = obtenerCarrito();
    carrito.splice(indice, 1);
    guardarCarrito(carrito);
    actualizarContador(carrito);
    mostrarMensaje("Se eliminó el producto al carrito de compras")
}

export const vaciarCarrito = () => {
    const carrito = obtenerCarrito();
    const consultarAntes = confirm("Desea realmente eliminar todos los productos del carrito de compras.\n(Esto es irreversible y tendrá que comenzar el proceso de compra nuevamente)");
    if(consultarAntes){
        vaciarCarritoStorage();
        actualizarContador(carrito);
        mostrarMensaje("Carrito vaciado")
        return;
    }
}

export const comprar = () => {
    //Este lo dejo
    const carrito = obtenerCarrito();
    const consultarAntes = confirm("Está seguro de concretar simulación de la compra. Al finalizar se vaciará el carrito de compras");
    if(consultarAntes){
        vaciarCarritoStorage();
        actualizarContador(carrito);
        mostrarMensaje("La simumlación de la compra fue concretada con éxito.\nSe simuló comprar:\n"+
        carrito.map((producto) => {return producto.nombre + ", "}))
        return;
    }
}