import Producto from "../models/producto.js";

export const prueba = (req, res) => {
    res.json({ message: "Bienvenido a mi backend" 

    })
}

export const crearProducto = async (req, res) => {
    try{
        const productoNuevo = new Producto(req.body)
        await productoNuevo.save()
        res.status(201).json({ message: "Producto creado exitosamente" })
    }catch (error) {
        console.log(error)
        res.status(500).json({ message: "Ocurrió un error al intentar crear un producto" })
    }

}