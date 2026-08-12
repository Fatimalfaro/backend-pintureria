import {Router} from "express";
import { prueba, crearProducto, listarProductos, buscarProductoPorID, borrarProductoPorID, editarProductoPorID } from "../controllers/productos.controllers.js";
import { validacionProducto, validacionIDProducto } from "../middlewares/validacionProducto.js";

const router = Router()
router.route('/test').get(prueba)
router.route('/').post(validacionProducto, crearProducto).get(listarProductos)
router.route('/:id').get(validacionIDProducto, buscarProductoPorID).delete(validacionIDProducto, borrarProductoPorID).put(validacionIDProducto, editarProductoPorID).patch(validacionIDProducto, editarProductoPorID)

export default router
