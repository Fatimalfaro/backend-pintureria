import express from "express";
import cors from "cors";
import morgan from "morgan";
import { dirname } from "path";
import { fileURLToPath } from "url";
import '../database/db.js'

export default class Server{
    constructor(){
        this.app = express();
        this.PORT = process.env.PORT || 3000;
    }

    middlewares(){
        this.app.use(cors());
        this.app.use(morgan("dev"));
        this.app.use(express.json());
        const __dirname = dirname(fileURLToPath(import.meta.url));
        this.app.use(express.static(__dirname + "../../public"));
    }

    listen(){
        this.app.listen(this.PORT, () => {
            console.info(`Servidor activo en https://localhost:${this.PORT}`);
        });
}
}