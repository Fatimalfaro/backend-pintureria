import {body, param} from "express-validator";
import resultadoValidacion from "./resultadoValidacion.js";

export const validacionProducto = [
    body("nombreProducto")
    .notEmpty()
    .withMessage("El nombre del producto es obligatorio")
    .isString()
    .withMessage("El nombre del producto debe ser una cadena de texto")
    .isLength({min: 3, max: 100})
    .withMessage("El nombre del producto debe tener entre 3 y 100 caracteres"),

    body("precio")
    .notEmpty()
    .withMessage("El precio del producto es obligatorio")
    .isNumeric()
    .withMessage("El precio del producto debe ser en formato numérico")
    .isFloat({min: 100})
    .withMessage("El precio del producto debe ser mayor a 100"),

    body("descripcion")
    .notEmpty()
    .withMessage("La descripción del producto es obligatoria")
    .isString()
    .withMessage("La descripción del producto debe ser una cadena de texto")
    .isLength({min: 10, max: 500})
    .withMessage("La descripción del producto debe tener entre 10 y 500 caracteres"),

    body("color")
    .notEmpty()
    .withMessage("El color del producto es obligatorio")
    .isString()
    .withMessage("El color del producto debe ser una cadena de texto")
    .isLength({min: 3, max: 50})
    .withMessage("El color del producto debe tener entre 3 y 50 caracteres"),

    body("categoria")
    .notEmpty()
    .withMessage("La categoría del producto es obligatoria")
    .isString()
    .withMessage("La categoría del producto debe ser una cadena de texto")
    .isIn(["Latex interior/exterior", "Barniz", "Esmalte sintetico/al agua", "Pintura para pisos", "Impermeabilizante"])
    .withMessage("La categoría del producto debe ser una de las siguientes: Latex interior/exterior, Barniz, Esmalte sintetico/al agua, Pintura para pisos, Impermeabilizante"),

    resultadoValidacion
   
];

export const validacionIDProducto=[
    param('id').isMongoId().withMessage("El id enviado no tiene el formato de ID de MongoDB"), resultadoValidacion
]