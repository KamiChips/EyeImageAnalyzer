import pool from "../Config/db.js";
import { randomUUID } from "crypto";

export interface Image {
    image_id: string;
    taken_date: Date;
    upload_date: Date;
    taken_eye: string;
    diagnosis: string;
    url_s3: string;
    file_format: string;
    user_id: string;
    key_id: string;
}

// creates the `images` table if it doesn't exist.
export async function createImagesTable(): Promise<void> {
    const sql = `
    CREATE TABLE IF NOT EXISTS images (
        image_id UUID PRIMARY KEY,
        taken_date TIMESTAMP,
        upload_date TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        taken_eye TEXT,
        diagnosis TEXT NOT NULL,
        url_s3 TEXT,
        file_format TEXT,
        user_id UUID NOT NULL,
        key_id UUID NOT NULL,

        FOREIGN KEY (user_id)
            REFERENCES users (user_id)
            ON DELETE CASCADE,

        FOREIGN KEY (key_id)
            REFERENCES patients_keys (key_id)
            ON DELETE CASCADE
    );`;
    await pool.query(sql);
}

export const createImageService = async (taken_date: any, taken_eye:any, diagnosis: any, url_s3:any, file_format: string, user_id: string, key_id: string) => {
    const id = randomUUID();
    const result = await pool.query(
        `INSERT INTO images (image_id, taken_date, taken_eye, diagnosis, url_s3, file_format, user_id, key_id) VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING * `,
        [id, taken_date, taken_eye, diagnosis, url_s3, file_format, user_id, key_id]
    );
    return result.rows[0] as Image;
}

export const getImageByIdService = async (image_id: string) => {
    const result = await pool.query(`SELECT * FROM images WHERE image_id = $1`, [image_id]);
    return result.rows[0] ?? null;
}

export const getImagesByUserIdService = async (user_id: string) => {
    const result = await pool.query(`
        SELECT * FROM images WHERE user_id = $1 ORDER BY upload_date DESC`, [user_id]);
        return result.rows as Image[];
}

export const getImagesByKeyIdService = async (key_id: string) => {
    const result = await pool.query(`
        SELECT * FROM images WHERE key_id = $1 ORDER BY upload_date DESC`, [key_id]);
        return result.rows as Image[];
}

export const getAllImagesService = async () => {
    const result = await pool.query(`SELECT * FROM images ORDER BY upload_date DESC`);
    return result.rows as Image[];
}

export const deleteImageService = async (image_id: string) => {
    const result = await pool.query('DELETE FROM images WHERE image_id = $1', [image_id]);
    return (result?.rowCount ?? 0) > 0;
}

export const updateImageService = async (image_id: string, taken_date: any, taken_eye:any, diagnosis: any, url_s3:any, file_format: string, user_id: string, key_id: string) => {
    const result = await pool.query(
        'UPDATE images SET taken_date = $1, taken_eye = $2, diagnosis = $3, url_s3 = $4, file_format = $5, user_id = $6, key_id = $7 WHERE image_id = $8 RETURNING * ',
        [taken_date, taken_eye, diagnosis, url_s3, file_format, user_id, key_id, image_id]
);
    return result.rows[0] as Image;
}

export default {
    createImagesTable,
    createImageService,
    getImageByIdService,
    getImagesByUserIdService,
    getImagesByKeyIdService,
    getAllImagesService,
    deleteImageService,
    updateImageService,
};