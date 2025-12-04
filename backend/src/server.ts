// 1. IMPORTANTE: Cargar variables antes que nada
import 'dotenv/config'; 

// 2. Importar librerías
import express, {type Request, type Response} from "express";
import cors from 'cors';

// 3. Importar base de datos (Ahora sí leerá las variables)
import pool from "./Config/db.js";
import errorHandling from "./Middlewares/errorHnadler.js";

// --- Route Imports ---
import roleRoutes from "./Routes/RoleRoute.js";
import userRoutes from "./Routes/UserRoutes.js";
import userRoleRoutes from "./Routes/UserRoleRoutes.js";
import PatientKeyRoutes from "./Routes/PatientKeyRoutes.js";
import ImageRoutes from "./Routes/ImageRoutes.js"
import MaskRoutes from "./Routes/MaskRoutes.js";
import PublicRoutes from "./Routes/PublicRoutes.js";

// --- Table Creation Imports ---
import { createUsersTable } from "./Models/User.js";
import { createRolesTable } from "./Models/Role.js";
import { createUserRoleTable } from "./Models/UserRole.js";
import { createPatientKeyTable } from "./Models/PatientKey.js";
import { uploadImagesTable } from "./Models/Image.js";
import { createMaskTable } from "./Models/Mask.js";

// Initialize App
const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(cors()); // CORS activo

const api = "/api";

// --- Database Connection Test Endpoint ---
app.get("/", async (req: Request, res: Response)=>{
    try {
        const result = await pool.query("SELECT current_database()");
        res.send('Conectado exitosamente a la BD: ' + result.rows[0].current_database);
    } catch (error) {
        console.error(error);
        res.status(500).send("Error conectando a la BD. Revisa la consola.");
    }
});

// --- Routes ---
app.use(api, PublicRoutes);
app.use(api, roleRoutes);
app.use(api, userRoutes);
app.use(api, userRoleRoutes);
app.use(api, PatientKeyRoutes);
app.use(api, ImageRoutes);
app.use(api, MaskRoutes);

// --- Database Initialization ---
// (Estas funciones crean las tablas si no existen)
createRolesTable();
createUsersTable();
createUserRoleTable();
createPatientKeyTable();
uploadImagesTable();
createMaskTable();

// --- Error Handling ---
app.use(errorHandling);

// --- Start Server ---
app.listen(PORT, ()=>{
    console.log("Server running on http://localhost:"+PORT);
});