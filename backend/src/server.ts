import express, {type Request, type Response} from "express";
import * as dotenv from 'dotenv';
import pool from "./Config/db.js";

const app = express();
const PORT = 3000;

dotenv.config();

// test postgres connetion
app.get("/", async (req: Request, res: Response)=>{
    const result = await pool.query("SELECT current_database()");
    res.send('The database name is: ' + result.rows[0].current_database);
});

// ROUTES
import roleRoutes from "./Routes/RoleRoute.js";
app.use("/api", roleRoutes);

// ERROR HANDLING MIDDLEWARE
import errorHandling from "./Middlewares/errorHnadler.js";
app.use(errorHandling);


app.listen(PORT, ()=>{
    console.log("Server running on http://localhost:"+PORT);
});