import {body, param} from "express-validator";
import resultadoValidacion from "./resultadoValidacion.js";

const reglasProducto = [
    body("nombreProducto")
    .isString()
    .withMessage("El nombre del producto debe ser una cadena de texto")
    .isLength({min: 3, max: 100})
    .withMessage("El nombre del producto debe tener entre 3 y 100 caracteres")
    .custom(async(valor, {req}) => {
        const productoExistente = await Producto.findOne({nombreProducto: valor})
        if(!productoExistente){
           return true
        }
        if(req.params?.id && productoExistente._id.toString() === req.params.id){
            return true
        }
         throw new Error("El producto ya existe en la base de datos")
    }),

    body("precio")
    .isNumeric()
    .withMessage("El precio del producto debe ser en formato numérico")
    .isFloat({min: 100})
    .withMessage("El precio del producto debe ser mayor a 100"),

    body("descripcion")
    .isString()
    .withMessage("La descripción del producto debe ser una cadena de texto")
    .isLength({min: 10, max: 500})
    .withMessage("La descripción del producto debe tener entre 10 y 500 caracteres"),

    body("color")
    .isString()
    .withMessage("El color del producto debe ser una cadena de texto")
    .isLength({min: 3, max: 50})
    .withMessage("El color del producto debe tener entre 3 y 50 caracteres"),

    body("categoria")
    .isString()
    .withMessage("La categoría del producto debe ser una cadena de texto")
    .isIn(["Latex interior/exterior", "Barniz", "Esmalte sintetico/al agua", "Pintura para pisos", "Impermeabilizante"])
    .withMessage("La categoría del producto debe ser una de las siguientes: Latex interior/exterior, Barniz, Esmalte sintetico/al agua, Pintura para pisos, Impermeabilizante"),
   
];

export const validacionProducto = [
    ...reglasProducto.map((regla) => regla.notEmpty().withMessage("Este campo es obligatorio")), resultadoValidacion
];

export const validacionPatchProducto = [
    ...reglasProducto.map((regla) => regla.optional({values: 'falsy'})), resultadoValidacion
];

export const validacionIDProducto=[
    param('id').isMongoId().withMessage("El id enviado no tiene el formato de ID de MongoDB"), resultadoValidacion
]