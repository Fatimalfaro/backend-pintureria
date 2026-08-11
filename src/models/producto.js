import mongoose, { Schema } from "mongoose";

const productoSchema = new Schema({
    nombreProducto: {
        type: String,
        unique: true,
        required: true,
        minlength: 3,
        maxlength: 100,
        trim: true,
    },
    precio:{
        type: Number,
        required: true,
        min: 100,
    },
    descripcion:{
        type: String,
        required: true,
        minlength: 10,
        maxlength: 500,
        trim: true,
    },
    color:{
        type: String,
        required: true,
        minlength: 3,
        maxlength: 50,
        trim: true,
    },
    categoria:{
        type: String,
        required: true,
        enum: ["Latex interior/exterior", "Barniz", "Esmalte sintetico/al agua", "Pintura para pisos", "Impermeabilizante"],
    },

},
{
    timestamps: true,
});

const Producto = mongoose.model("producto", productoSchema);
export default Producto;