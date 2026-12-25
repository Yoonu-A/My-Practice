import express from "express"; 
import cors from "cors";
import pool from "./config/db.js";
import studentRoutes from "./Routes/studentRoutes.js";
import courseRoutes from "./routes/courseRoutes.js";
import errorHandler from "./middleware/errorhandler.js";

const app = express();
app.use(cors(
    {
        origin:process.env.FRONTEND_URL||
        "http://localhost:5173"
    }
));

app.use(express.json());
app.use(errorHandler);

app.use("/api/project_students", studentRoutes);
app.use("/api/courses", courseRoutes)


app.get("/",(req,res)=>{
    res.send("students Mnagement API");
});

app.post("/api/project_students", (req, res) => {
    res.send("Student Added");
});

//students table
app.post("/api/project_students",async(req,res)=>{
    
    try{
        const result= await pool.query
        ("SELECT * FROM project_students");

        res.status(200).json(result.rows);
    }


    catch (error){
        console.log(error.message);

        res.status(500).json({message:"Database error"});
    }
});

// courses table
app.get("/api/courses",async(req,res)=>{
    
    try{
        const result= await pool.query
        ("SELECT * FROM project_courses");

        res.status(200).json(result.rows);
    }


    catch (error){
        console.log(error.message);

        res.status(500).json({message:"Database error"});
    }
});

app.use((req, res, next) => {
    res.status(404).json({ message: 'Route not found' });
  });

const PORT=process.env.PORT || 3000;
app.listen(PORT,()=>{
    console.log(`server running on port ${PORT}`);

});

