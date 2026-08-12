import {Router} from "express";
import { prueba, crearProducto, listarProductos, buscarProductoPorID, borrarProductoPorID, editarProductoPorID } from "../controllers/productos.controllers.js";

const router = Router()
router.route('/test').get(prueba)
router.route('/').post(crearProducto).get(listarProductos)
router.route('/:id').get(buscarProductoPorID).delete(borrarProductoPorID).put(editarProductoPorID).patch(editarProductoPorID)

export default router
