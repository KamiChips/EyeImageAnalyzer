import pool from "../Config/db.js";
import { randomUUID } from "crypto";
import handleResponse from "../Middlewares/responseHandler.js";

export interface User {
    user_id: string;
    name: string;
    lastname: string;
    email: string;
    passwordHash: string;
    active: boolean;

}

// creates the `users` table if it doesn't exist.
export async function createUsersTable(): Promise<void> {
    const sql = `
    CREATE TABLE IF NOT EXISTS users (
        user_id UUID PRIMARY KEY,
        name TEXT NOT NULL,
        lastname TEXT NOT NULL,
        email TEXT NOT NULL,
        passwordHash TEXT NOT NULL,
        active BOOLEAN NOT NULL DEFAULT FALSE
    );`;
    await pool.query(sql);
}

export const createUserService = async (name: string, lastname: string, email:string, passwordHash: string) => {
    const id = randomUUID();
    const result = await pool.query(
        `INSERT INTO users (user_id, name, lastname, email, passwordHash) VALUES ($1, $2, $3, $4, $5) RETURNING * `,
        [id, name, lastname, email, passwordHash]
    );
    return result.rows[0] as User;
}

export const getUserByIdService = async (user_id: string) => {
    const result = await pool.query(`SELECT * FROM users WHERE user_id = $1`, [user_id]);
    return result.rows[0] ?? null;
}

export const getUserByEmailService = async (email:string) => {
    const result = await pool.query(
        `SELECT * FROM users WHERE email = $1`, [email]
    );
    return result.rows[0] ?? null;
}

export const getAllUsersService = async () => {
    const result = await pool.query(`SELECT * FROM users ORDER BY lastname`);
    return result.rows as User[];
}

export const deleteUserService = async (user_id: string) => {
    const result = await pool.query('DELETE FROM users WHERE user_id = $1', [user_id]);
    return (result?.rowCount ?? 0) > 0;
}

export const updateUserService = async (user_id: string , name: string, lastname: string, email:string, passwordHash: string) => {
    const result = await pool.query('UPDATE users SET name = $1, lastname = $2, email = $3, passwordHash = $4 WHERE user_id = $5 RETURNING *', [name, lastname, email, passwordHash, user_id]);
    return result.rows[0] as User;
}

export const getAllActiveUsersService = async () => {
    const result = await pool.query(
        "SELECT * FROM users WHERE active = TRUE"
    );
    return result.rows as User[];
}

export const getAllUnactiveUsersService = async () => {
    const result = await pool.query(
        "SELECT * FROM users WHERE active = FALSE"
    );
    return result.rows as User[];
}

export const activateUserService = async (user_id: string) => {
    const result = await pool.query(
        "UPDATE users SET active = TRUE WHERE user_id = $1 RETURNING *", [user_id]
    );
    return result.rows[0] as User;
}

export const deactivateUserService = async (user_id: string) => {
    const result = await pool.query(
        "UPDATE users SET active = FALSE WHERE user_id = $1 RETURNING *", [user_id]
    );
    return result.rows[0] as User;
}

export const checkUserExists = async (email: string, res:any) => {
        const existingUser =await getUserByEmailService(email);
        if (existingUser){
            return handleResponse(res, 409, "User with this email already exists");
        }
}

export default {
    createUsersTable,
    createUserService,
    getUserByIdService,
    getUserByEmailService,
    getAllUsersService,
    deleteUserService,
    updateUserService,
    activateUserService,
    deactivateUserService,
    getAllActiveUsersService,
    getAllUnactiveUsersService
};