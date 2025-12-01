import pool from "../Config/db.js";
import { randomUUID } from "crypto";

export interface UserRole {
    user_role_id: string;
    user_id: string;
    role_id: string;
}

// creates the `user_role` table if it doesn't exist.
export async function createUserRoleTable(): Promise<void> {
    const sql = `
    CREATE TABLE IF NOT EXISTS user_role (
        user_role_id UUID PRIMARY KEY,
        user_id UUID NOT NULL,
        role_id UUID NOT NULL,

        UNIQUE (user_id, role_id),

        FOREIGN KEY (user_id)
            REFERENCES users (user_id)
            ON DELETE CASCADE,

        FOREIGN KEY (role_id)
            REFERENCES roles (role_id)
            ON DELETE CASCADE
    );`;
    await pool.query(sql);
}

export const assignRoleToUserService = async (role_id: string, user_id: string) => {
    const id = randomUUID();
    const result = await pool.query(
        `INSERT INTO user_role (user_role_id, user_id, role_id) VALUES ($1, $2, $3) RETURNING * `,
        [id, user_id, role_id]
    );
    return result.rows[0] as UserRole;
}

export const getRolesByUserService = async (user_id: string) => {
    const result = await pool.query(
        `SELECT role_id FROM user_role WHERE user_id = $1`, [user_id]);
    return result.rows[0] ?? null;
}

export const getUsersByRoleService = async (role_id: string) => {
    const result = await pool.query(
        `SELECT user_id FROM user_role WHERE role_id = $1`, [role_id]
    );
    return result.rows as UserRole[];
}

export const revokeRoleFromUserService = async (user_id: string, role_id:string) => {
    const result = await pool.query(
        'DELETE FROM user_role WHERE user_id = $1 AND role_id = $2', [user_id, role_id]
    );
    return (result?.rowCount ?? 0) > 0;
}

// Function to fetch all role names for a given user ID
export const getUserRoleNamesService = async (userId: string): Promise<string[]> => {
    const result = await pool.query(
        `
        SELECT r.role_name
        FROM user_role ur
        JOIN roles r ON ur.role_id = r.role_id
        WHERE ur.user_id = $1
        `,
        [userId]
    );
    
    // Map the query result rows to an array of role names (strings)
    return result.rows.map(row => row.role_name);
};

export default {
    createUserRoleTable,
    assignRoleToUserService,
    getRolesByUserService,
    getUsersByRoleService,
    revokeRoleFromUserService,
};