import express from "express";
import pool from "../config/db.js";

const router=express.Router();

//Get All Courses 

router.get("/",async(req,res)=>{

    const result= await pool.query
    ("SELECT * FROM project_courses ORDER BY course_id");

    res.status(200).json(result.rows);
});

//Post a Course
router.post("/", async (req, res) => {
    const { course_name, duration } = req.body;

    const result = await pool.query(
        `INSERT INTO project_courses
        ( course_name, duration)
        VALUES ($1, $2)
        RETURNING *`,
        [ course_name, duration]
    );

    res.status(201).json(result.rows[0]);
});

export default router;