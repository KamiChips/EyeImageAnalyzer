import express, {type Request, type Response} from "express";
import * as dotenv from 'dotenv';
import pool from "./Config/db.js";

import errorHandling from "./Middlewares/errorHnadler.js";

// routes
import roleRoutes from "./Routes/RoleRoute.js";
import userRoutes from "./Routes/UserRoutes.js";

// tables
import { createUsersTable } from "./Models/User.js";
import { createRolesTable } from "./Models/Role.js";


const app = express();
const PORT = 3000;

dotenv.config();

// test postgres connetion
app.get("/", async (req: Request, res: Response)=>{
    const result = await pool.query("SELECT current_database()");
    res.send('The database name is: ' + result.rows[0].current_database);
});

// ROUTES
app.use("/api", roleRoutes);
app.use("/api", userRoutes);

// ERROR HANDLING MIDDLEWARE
app.use(errorHandling);

// create tables if not exists before starting server
createRolesTable();
createUsersTable();

app.listen(PORT, ()=>{
    console.log("Server running on http://localhost:"+PORT);
});