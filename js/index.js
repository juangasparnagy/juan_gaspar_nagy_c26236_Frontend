import {agregarAlCarrito} from "./funcionesCarrito.js"
import { obtenerCarrito } from "./storage.js";
import { actualizarContador } from "./ui.js";

const renderizarProductos = () => {
    //uso card-container que va adentro de contenedor-tarjetas, quedó así por propia falta de creatividad
    // al inventar nombres para los elementos
    const contenedor = document.getElementById("card-container");
    console.log("renderizarProductos")
    fetch("./data/productos.json")
    .then((response) => {return response.json();})
    .then((data) => {
        data.forEach( (producto) => {
            const tarjeta = document.createElement("article");
            const img = document.createElement("img");
            const titulo = document.createElement("h3")
            const descripcion = document.createElement("p")
            const precio = document.createElement("p")
            const boton = document.createElement("button");

            tarjeta.classList.add("card","text-dark")
            //recordar modificar  la ruta para imagen en el JS cuando se use desde otra página en otra ruta
            img.src= `./${producto.img}`;
            img.alt = producto.nombre;
            titulo.textContent = producto.nombre;
            descripcion.textContent = producto.descripcion;
            precio.innerHTML = `$${producto.precio}`;
            boton.classList.add("btn", "text-dark");
            boton.textContent = "Comprar";
            boton.addEventListener("click", () => {
                agregarAlCarrito(producto);          
            })
            tarjeta.appendChild(img);
            console.log(producto.nombre)
            tarjeta.appendChild(titulo);
            tarjeta.appendChild(descripcion);
            tarjeta.appendChild(precio);
            console.log(producto.precio)
            tarjeta.appendChild(boton);
            console.log(producto.nombre)
            contenedor.appendChild(tarjeta);
            //console.log(producto.nombre)
        });
    })
    .catch((error) => {console.log(error)});
}

document.addEventListener("DOMContentLoaded", () => {
    const carrito = obtenerCarrito();
    actualizarContador(carrito);
    renderizarProductos();
})