// Import the core Express framework and associated types.
import express, {type Request, type Response} from "express";
// Import dotenv for environment variable configuration.
import * as dotenv from 'dotenv';
// Import the PostgreSQL database connection pool.
import pool from "./Config/db.js";

// Import the centralized error handling middleware.
import errorHandling from "./Middlewares/errorHnadler.js";

// --- Route Imports ---
// Import route handlers for different resource endpoints.
import roleRoutes from "./Routes/RoleRoute.js";
import userRoutes from "./Routes/UserRoutes.js";
import userRoleRoutes from "./Routes/UserRoleRoutes.js";
import PatientKeyRoutes from "./Routes/PatientKeyRoutes.js";
import ImageRoutes from "./Routes/ImageRoutes.js"
import MaskRoutes from "./Routes/MaskRoutes.js";
// Public routes, include login/signup endpoints that don't require authentication yet.
import PublicRoutes from "./Routes/PublicRoutes.js";

// --- Table Creation Imports ---
// Import functions responsible for ensuring database tables exist (Idempotent table creation).
import { createUsersTable } from "./Models/User.js";
import { createRolesTable } from "./Models/Role.js";
import { createUserRoleTable } from "./Models/UserRole.js";
import { createPatientKeyTable } from "./Models/PatientKey.js";
import { createImagesTable } from "./Models/Image.js";
import { createMaskTable } from "./Models/Mask.js";

// Initialize the Express application instance.
const app = express();
// Define the port for the server to listen on.
const PORT = 3000;

// Load environment variables from a .env file into process.env.
dotenv.config();

// Middleware to parse incoming JSON payloads from the request body.
app.use(express.json());

// --- Database Connection Test Endpoint ---
// Simple route to verify the server is running and can connect to the database.
app.get("/", async (req: Request, res: Response)=>{
    // Execute a simple query to retrieve the currently connected database name.
    const result = await pool.query("SELECT current_database()");
    res.send('The database name is: ' + result.rows[0].current_database);
});

// --- Route Mounting ---
const api = "/api"; // Define the base path for all API routes.

// Mount public routes (e.g., /api/signup, /api/login) first, as they require no authentication.
app.use(api, PublicRoutes);

// Mount all protected/authenticated routes under the common API prefix.
app.use(api, roleRoutes);
app.use(api, userRoutes);
app.use(api, userRoleRoutes);
app.use(api, PatientKeyRoutes);
app.use(api, ImageRoutes);
app.use(api, MaskRoutes);

// --- Database Initialization ---
// Execute table creation functions synchronously. This ensures the database schema
// is ready before the application starts processing requests that rely on it.
createRolesTable();
createUsersTable();
createUserRoleTable();
createPatientKeyTable();
createImagesTable();
createMaskTable();

// --- Error Handling Middleware ---
app.use(errorHandling);

// --- Server Startup ---
// Start the Express server and listen for connections on the defined port.
app.listen(PORT, ()=>{
    console.log("Server running on http://localhost:"+PORT);
});