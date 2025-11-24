import pool from "../Config/db.js";
import { randomUUID } from "crypto";

export interface Role {
    role_id: string;
    role_name: string;
}

// creates the `roles` table if it doesn't exist.
export async function createRolesTable(): Promise<void> {
    const sql = `
    CREATE TABLE IF NOT EXISTS roles (
        role_id UUID PRIMARY KEY,
        role_name TEXT NOT NULL
    );`;
    await pool.query(sql);
}

export const createRoleService = async (role_name: string) => {
    const id = randomUUID();
    const result = await pool.query(
        `INSERT INTO roles (role_id, role_name) VALUES ($1, $2) RETURNING * `,
        [id, role_name]
    );
    return result.rows[0] as Role;
}

export const getRoleByIdService = async (role_id: string) => {
    const result = await pool.query(`SELECT * FROM roles WHERE role_id = $1`, [role_id]);
    return result.rows[0] ?? null;
}

export const getAllRolesService = async () => {
    const result = await pool.query(`SELECT * FROM roles ORDER BY role_name`);
    return result.rows as Role[];
}

export const deleteRoleService = async (role_id: string) => {
    const result = await pool.query('DELETE FROM roles WHERE role_id = $1', [role_id]);
    return (result?.rowCount ?? 0) > 0;
}

export const updateRoleService = async (role_id: string, role_name: string) => {
    const result = await pool.query('UPDATE roles SET role_name = $1 WHERE role_id = $2 RETURNING *', [role_name, role_id]);
    return result.rows[0] as Role;
}

export default {
    createRolesTable,
    createRoleService,
    getRoleByIdService,
    getAllRolesService,
    deleteRoleService,
    updateRoleService,
};