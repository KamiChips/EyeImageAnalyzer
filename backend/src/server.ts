import express, {type Request, type Response} from "express";
import * as dotenv from 'dotenv';
import pool from "./Config/db.js";

import cors from 'cors';

import errorHandling from "./Middlewares/errorHnadler.js";

// routes
import roleRoutes from "./Routes/RoleRoute.js";
import userRoutes from "./Routes/UserRoutes.js";
import userRoleRoutes from "./Routes/UserRoleRoutes.js";
import PatientKeyRoutes from "./Routes/PatientKeyRoutes.js";
import ImageRoutes from "./Routes/ImageRoutes.js"
import MaskRoutes from "./Routes/MaskRoutes.js";
import PublicRoutes from "./Routes/PublicRoutes.js";

// tables
import { createUsersTable } from "./Models/User.js";
import { createRolesTable } from "./Models/Role.js";
import { createUserRoleTable } from "./Models/UserRole.js";
import { createPatientKeyTable } from "./Models/PatientKey.js";
import { createImagesTable } from "./Models/Image.js";
import { createMaskTable } from "./Models/Mask.js";

const app = express();
const PORT = 3000;

dotenv.config();

// test postgres connetion
app.get("/", async (req: Request, res: Response)=>{
    const result = await pool.query("SELECT current_database()");
    res.send('The database name is: ' + result.rows[0].current_database);
});

// ROUTES
app.use(cors());
const api = "/api";
app.use(express.json());

app.use(api, PublicRoutes);

app.use(api, roleRoutes);
app.use(api, userRoutes);
app.use(api, userRoleRoutes);
app.use(api, PatientKeyRoutes);
app.use(api, ImageRoutes);
app.use(api, MaskRoutes);


// ERROR HANDLING MIDDLEWARE
app.use(errorHandling);

// create tables if not exists before starting server
createRolesTable();
createUsersTable();
createUserRoleTable();
createPatientKeyTable();
createImagesTable();
createMaskTable();

// start server
app.listen(PORT, ()=>{
    console.log("Server running on http://localhost:"+PORT);
});