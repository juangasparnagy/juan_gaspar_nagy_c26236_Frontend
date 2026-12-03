//para que sea más fácil al usarlo con las funciones del storage
const KEY = "carrito";

export const guardarCarrito = (carrito) => {
    //Antes de guardar se convierte a json con JSON.stringify()
    localStorage.setItem(KEY, JSON.stringify(carrito))
}

export const obtenerCarrito = () => {
    //Recordar quee es totalmente necesario convertir los datos json
    // a objeto utilizanso JSON.parse()
    return JSON.parse(localStorage.getItem(KEY)) || []
}

export const vaciarCarritoStorage = () => {
    localStorage.removeItem(KEY)
}