/*import pool from "../Config/db.js";
import { randomUUID } from "crypto";

export interface Mask {
    mask_id: string;
    segmented_part: string;
    analisis_date: Date;
    user_id: string;
    image_id: string;
}

// creates the `masks` table if it doesn't exist.
export async function createMaskTable(): Promise<void> {
    const sql = `
    CREATE TABLE IF NOT EXISTS masks (
        mask_id UUID PRIMARY KEY,
        segmented_part TEXT NOT NULL,
        analisis_date TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        user_id UUID NOT NULL,
        image_id UUID NOT NULL,

        FOREIGN KEY (user_id)
            REFERENCES users (user_id)
            ON DELETE CASCADE,

        FOREIGN KEY (image_id)
            REFERENCES images (image_id)
            ON DELETE CASCADE
    );`;
    await pool.query(sql);
}

export const createMaskService = async (segmented_part: string, user_id: string, image_id: string) => {
    const id = randomUUID();
    const result = await pool.query(
        `INSERT INTO masks (mask_id, segmented_part, user_id, image_id) VALUES ($1, $2, $3, $4) RETURNING * `,
        [id, segmented_part, user_id, image_id]
    );
    return result.rows[0] as Mask;
}

export const getMaskByIdService = async (mask_id: string) => {
    const result = await pool.query(`SELECT * FROM masks WHERE mask_id = $1`, [mask_id]);
    return result.rows[0] ?? null;
}

export const getAllMasksByImageIdService = async (image_id: string) => {
    const result = await pool.query(`SELECT * FROM masks WHERE image_id = $1 ORDER BY analisis_date DESC`, [image_id]);
    return result.rows as Mask[];
}

export const deleteMaskService = async (mask_id: string) => {
    const result = await pool.query('DELETE FROM masks WHERE mask_id = $1', [mask_id]);
    return (result?.rowCount ?? 0) > 0;
}

export const updateMaskService = async (segmented_part: string, mask_id: string) => {
    const result = await pool.query('UPDATE masks SET segmented_part = $1 WHERE mask_id = $2 RETURNING *', [segmented_part, mask_id]);
    return result.rows[0] as Mask;
}

export default {
    createMaskTable,
    createMaskService,
    getMaskByIdService,
    getAllMasksByImageIdService,
    deleteMaskService,
    updateMaskService,
};*/