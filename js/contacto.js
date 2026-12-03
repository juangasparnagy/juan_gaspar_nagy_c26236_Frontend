//Porque cada página necesita manejar el contador del carrito cuando se carga
//Sino, se borra al acceder a la página porque se carga
//Todo el contenido html de nuevo, es como refrescar.
//Se está navegando por una estructura de páginas y no una "single page application"
//Esto se resuelve con react.
import {obternerCarrito} from "./storage.js";
import {acutalizarContador} from "./ui.js";

document.addEventListener("DOMContentLoaded", () => {
    const carrito = obternerCarrito();
    acutalizarContador(carrito);
});