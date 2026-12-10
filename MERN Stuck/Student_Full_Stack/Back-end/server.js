import express from "express";
import pool from "./config/db.js";
import studentRoutes from "./Routes/studentRoutes.js";

const app = express();

app.use(express.json());
app.use("/api/project_students", studentRoutes);

app.get("/",(req,res)=>{
    res.send("Student management system")
});

app.get("/api/project_courses", async (req,res)=>{
    try{
        const result  = await pool.query("SELECT * FROM project_courses");
        res.status(200).json(result.rows);
    } 
    
    catch (error) {
        console.log(error.message);
        res.status(500).json({ error: "Internal server error" });
    }
});

app.get("/api/project_students", async (req,res)=>{
    try{
        const result  = await pool.query("SELECT * FROM project_students");
        res.status(200).json(result.rows);
    } 
    
    catch (error) {
        console.log(error.message);
        res.status(500).json({ error: "Internal server error" });
    }
});

const PORT = process.env.PORT || 3000;
app.use("/api/project_students", studentRoutes);
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

export default router;