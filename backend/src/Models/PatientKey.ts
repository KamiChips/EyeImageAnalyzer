import pool from "../Config/db.js";
import { randomUUID } from "crypto";

export interface PatientKey {
    key_id: string;
    secure_key: string;
    creation_date: Date;
}

// creates the `patients_keys` table if it doesn't exist.
export async function createPatientKeyTable(): Promise<void> {
    const sql = `
    CREATE TABLE IF NOT EXISTS patients_keys (
        key_id UUID PRIMARY KEY,
        secure_key TEXT NOT NULL,
        creation_date TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
    );`;
    await pool.query(sql);
}

export const createPatientKeyService = async (secure_key: string) => {
    const id = randomUUID();
    const result = await pool.query(
        `INSERT INTO patients_keys (key_id, secure_key) VALUES ($1, $2) RETURNING * `,
        [id, secure_key]
    );
    return result.rows[0] as PatientKey;
}

export const getPatientKeyByIdService = async (key_id: string) => {
    const result = await pool.query(`SELECT * FROM patients_keys WHERE key_id = $1`, [key_id]);
    return result.rows[0] ?? null;
}

export const getAllPatientsKeysService = async () => {
    const result = await pool.query(`SELECT * FROM patients_keys ORDER BY key_id`);
    return result.rows as PatientKey[];
}

export const deletePatientKeyService = async (key_id: string) => {
    const result = await pool.query('DELETE FROM patients_keys WHERE key_id = $1', [key_id]);
    return (result?.rowCount ?? 0) > 0;
}

export const updatePatientKeyService = async (key_id:string, secure_key: string) => {
    const result = await pool.query('UPDATE patients_keys SET secure_key = $1 WHERE key_id = $2 RETURNING *', [secure_key, key_id]);
    return result.rows[0] as PatientKey;
}

export const getPatientKeyBySecureKeyService = async (secure_key: string) => {
    const result = await pool.query('SELECT * FROM patients_keys WHERE secure_key = $1', [secure_key]);
    return result.rows[0] ?? null;
}

export default {
    createPatientKeyTable,
    createPatientKeyService,
    getPatientKeyByIdService,
    getAllPatientsKeysService,
    deletePatientKeyService,
    updatePatientKeyService,
    getPatientKeyBySecureKeyService,
};