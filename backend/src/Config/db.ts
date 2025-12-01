// Third-party library imports for PostgreSQL client and environment management.
import pkg from "pg";
import dotenv from "dotenv";

// Local import for custom environment configuration settings.
import {env} from "../env.js";

// Load environment variables from a .env file into process.env.
dotenv.config();

const {Pool} = pkg;

/**
 * @const {Pool} pool
 * @description Creates a new PostgreSQL connection pool instance.
 * The pool manages multiple, reusable connections to the database,
 * improving performance by avoiding the overhead of constantly
 * establishing new connections.
 */
const pool = new Pool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: String(process.env.DB_PASSWORD),
    database: process.env.DB_NAME,
    port: env.DB_PORT,
    // The maximum time (in milliseconds) a connection can be idle
    // in the pool before being closed. Set to 30 seconds.
    idleTimeoutMillis: 30000,
});

pool.on("connect", ()=>{
    console.log("Connection pool established with Database");
});

export default pool;