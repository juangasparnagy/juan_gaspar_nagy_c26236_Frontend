
//Porque cada página necesita manejar el contador del carrito cuando se carga
//Sino, se borra al acceder a la página porque se carga
//Todo el contenido html de nuevo, es como refrescar.
//Se está navegando por una estructura de páginas y no una "single page application"
//Esto se resuelve con react.
import {obtenerCarrito} from "./storage.js";
import {eliminarProducto, vaciarCarrito, comprar } from "./funcionesCarrito.js";
import {actualizarContador} from "./ui.js";

const renderizarCarrito = () => {
    const carrito = obtenerCarrito();
    
    actualizarContador(carrito);
    const contenedor = document.getElementById("contenedor-carrito")
    const divAcciones = document.getElementById("acciones-carrito")
    const divResumen = document.getElementById("resumen-carrito")

    //porque necesito empezar de cero cada vez que renderizo. Boora el html antes de reescribirlo
    contenedor.innerHTML = "";
    divAcciones.innerHTML = "";

    //para que no halla botones si está vacío
    if(!carrito.length){
        //console.log("carrito length" + carrito.length)
        const mensaje = document.createElement("p");
        mensaje.classList.add("mensaje-carrito-vacío");
        mensaje.textContent = "Carrito vacío";
        contenedor.appendChild(mensaje)
        //Usamos early return para que no siga con resto de la función, para no usar else tampoco
        return;
    }
    carrito.forEach((producto, index) => {
        //console.log(producto.nombre);
        const tarjeta = document.createElement("article");
        const img = document.createElement("img");
        const titulo = document.createElement("h3")
        const descripcion = document.createElement("p")
        const precio = document.createElement("p")
        const botonEliminar = document.createElement("button");
        


        tarjeta.classList.add("card","text-dark")
        //recordar modificar  la ruta para imagen cuando se use 
        img.src= `../${producto.img}`;
        img.alt = producto.nombre;
        titulo.textContent = producto.nombre;
        descripcion.textContent = producto.descripcion;
        precio.innerHTML= `$${producto.precio}`;
        botonEliminar.classList.add("btn", "text-dark", "btn-eliminar-carrito");
        botonEliminar.textContent = "Eliminar producto";
        botonEliminar.addEventListener("click", () => {
            eliminarProducto(index);
            //porque se necesita refrescar todo el contenido html
            renderizarCarrito();          
        })
        tarjeta.appendChild(img);
        tarjeta.appendChild(titulo);
        tarjeta.appendChild(descripcion);
        tarjeta.appendChild(precio);
        tarjeta.appendChild(botonEliminar);
        contenedor.appendChild(tarjeta);
        //console.log(producto.nombre)
    });

    console.log("btns no tendría que llegar acá si está vacío")
    const btnVaciar = document.createElement("button");
    btnVaciar.classList.add("btn", "btn-vaciar-carrito")
    btnVaciar.textContent = "Vaciar Carrito";
    btnVaciar.addEventListener("click", () => {
        vaciarCarrito();
        renderizarCarrito()
        })
    const btnComprar = document.createElement("button");
    btnComprar.classList.add("btn", "btn-comprar")
    btnComprar.textContent = "Comprar";
    btnComprar.addEventListener("click", () => {
        comprar();
        renderizarCarrito()
    })

    const totalAPagar = document.createElement("h2");
    let total = 0;
    carrito.map((producto) => {
        total = total + producto.precio;
    })
    totalAPagar.innerHTML = "Total a pagar: $ "+ total;
    divAcciones.appendChild(btnVaciar)
    divAcciones.appendChild(btnComprar)
    divResumen.appendChild(totalAPagar)
}
   
    document.addEventListener("DOMContentLoaded", () => {
        renderizarCarrito();
});