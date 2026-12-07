import pool from "./Config/DB.js";

try {
    const result = await pool.query("SELECT * FROM Project_students");
    console.log("Database connected successfully");
    console.table(result.rows);
} 
catch (error) {
    console.log("Error connecting to the database:", error);
}

finally {
    await pool.end();
}