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

export const listarProductos = async (req, res) => {
    try{
        const productos = await Producto.find()
        res.status(200).json(productos)
    }catch (error) {
        console.log(error)
        res.status(500).json({ message: "Ocurrió un error al intentar listar los productos" })
    }
}

export const buscarProductoPorID = async (req, res) => {
    try{
        console.log(req.params.id)
        const productoBuscado = await Producto.findById(req.params.id)
        if(!productoBuscado){
            return res.status(404).json({ message: "No se encontro el producto con el id enviado" })
        }
        res.status(200).json(productoBuscado)
    }catch (error) {
        console.log(error)
        res.status(500).json({ message: "Ocurrió un error al intentar buscar un producto por id" })
    }
}

export const borrarProductoPorID = async (req, res) => {
    try{
        const productoBuscado = await Producto.findByIdAndDelete(req.params.id)
        if(!productoBuscado){
            return res.status(404).json({ message: "No se encontro el producto con el id enviado" })
        }
        res.status(200).json({ message: "Producto eliminado exitosamente" })
    }catch (error) {
        console.log(error)
        res.status(500).json({ message: "Ocurrió un error al intentar borrar un producto por id" })
    }
}

export const editarProductoPorID = async (req, res) => {
    try{
        const productoEditado = await Producto.findByIdAndUpdate(req.params.id, req.body, { new: true })
        if(!productoEditado){
            return res.status(404).json({ message: "No se encontro el producto con el id enviado" })
        }
        res.status(200).json({ message: "El producto se actualizo correctamente", producto: productoEditado })
    }catch (error) {
        console.log(error)
        res.status(500).json({ message: "Ocurrió un error al intentar editar un producto por id" })
    }
}