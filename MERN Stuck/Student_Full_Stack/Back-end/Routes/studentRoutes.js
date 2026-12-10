import express from "express";
import pool from "../config/db.js";
import studentRoutes from "./Routes/studentRoutes.js";


const router = express.Router();
app.use(express.json());

app.use("/api/project_students", studentRoutes);

router.get("/", async (req,res)=>{

    const result  = await pool.query
    ("SELECT * FROM project_students ORDER BY student_id ASC");
    res.json(result.rows);
});

router.post("/", async (req,res)=>
{
        const { student_name, student_age, student_email, Course_id } = req.body;
        const result  = await pool.query
        ("INSERT INTO project_students (student_name, email,age,Course_id) VALUES ($1, $2, $3, $4) RETURNING *",
    [student_name, student_email, student_age, Course_id]);
    res.json({ message: "Student added successfully", student: result.rows[0] });


 });

 //update student
router.put("/:id", async (req,res)=>
{
        const { student_name, student_age, student_email, Course_id } = req.body;
        const { id } = req.params;
        const result = await pool.query
        ("UPDATE project_students SET student_name = $1, student_age = $2, student_email = $3, Course_id = $4 WHERE student_id = $5 RETURNING *",
    [student_name, student_age, student_email, Course_id, id]);
    res.json({ message: "Student updated successfully", student: result.rows[0] });

});

export default router;