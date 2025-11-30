import pkg from "pg";
import dotenv from "dotenv";
import {env} from "../env.js";
dotenv.config();
const {Pool} = pkg;

const pool = new Pool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: String(process.env.DB_PASSWORD),
    database: process.env.DB_NAME,
    port: env.DB_PORT,
    idleTimeoutMillis: 30000,
});

pool.on("connect", ()=>{
    console.log("Connection pool established with Database");
});

export default pool;