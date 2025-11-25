import pool from "../Config/db.js";

const createRoleTable = async () => {
    const queryText = `
    CREATE TABLE IF NOT EXISTS roles (
        role_id UUID PRIMARY KEY,
        role_name TEXT NOT NULL
)`;

    try {
        pool.query(queryText);
        console.log("Role table created successfully");
    } catch (error) {
        console.log("Error creating roles table:", error);
    }

};

export default createRoleTable;