/*
import StudentCard from "./components/studentCard.jsx";

function App() {
  return (
    <>
      <StudentCard
        name="John Doe"
        age={20}
        course="Computer Science"
      />
      <StudentCard
        name="Jane Smith"
        age={22}
        course="Mathematics"
      />
    </>
  );
}

export default App;
*/

/*
import Navbar from "./components/navbar.jsx";

function App() {
  return (
    <>
      <Navbar />
    </>
  );
}

export default App;
*/

/*
import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          font-family: Arial, sans-serif;
          background: #080d1b;
        }

        .main {
          min-height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          background:
            radial-gradient(circle at top left, #312e81, transparent 40%),
            radial-gradient(circle at bottom right, #164e63, transparent 40%),
            #080d1b;
          padding: 20px;
        }

        .counter-card {
          width: 100%;
          max-width: 420px;
          padding: 40px 30px;
          text-align: center;
          color: white;
          background: rgba(255,255,255,0.07);
          border: 1px solid rgba(255,255,255,0.15);
          border-radius: 25px;
          box-shadow: 0 20px 60px rgba(0,0,0,0.4);
          backdrop-filter: blur(15px);
        }

        .icon {
          font-size: 45px;
          margin-bottom: 15px;
        }

        .counter-card h1 {
          font-size: 28px;
          margin-bottom: 10px;
        }

        .subtitle {
          color: #94a3b8;
          margin-bottom: 30px;
          font-size: 14px;
        }

        .count-box {
          background: rgba(0,0,0,0.25);
          border-radius: 18px;
          padding: 25px;
          margin-bottom: 30px;
        }

        .count-box span {
          display: block;
          color: #94a3b8;
          font-size: 13px;
          margin-bottom: 10px;
          letter-spacing: 2px;
        }

        .count-number {
          font-size: 65px;
          font-weight: bold;
          color: #38bdf8;
        }

        .buttons {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
        }

        .buttons button {
          flex: 1;
          padding: 14px 10px;
          border: none;
          border-radius: 12px;
          font-size: 14px;
          font-weight: bold;
          cursor: pointer;
          transition: 0.3s;
          color: white;
        }

        .increment {
          background: linear-gradient(135deg, #2563eb, #06b6d4);
        }

        .decrement {
          background: linear-gradient(135deg, #9333ea, #ec4899);
        }

        .reset {
          background: #334155;
        }

        .buttons button:hover {
          transform: translateY(-4px);
          filter: brightness(1.2);
        }

        .footer {
          margin-top: 30px;
          color: #64748b;
          font-size: 12px;
        }
      `}</style>

      <div className="main">
        <div className="counter-card">

          <div className="icon">⚡</div>

          <h1>Counter App</h1>

          <p className="subtitle">
            Manage your numbers easily
          </p>

          <div className="count-box">
            <span>CURRENT COUNT</span>

            <div className="count-number">
              {count}
            </div>
          </div>

          <div className="buttons">

            <button
              className="increment"
              onClick={() => setCount(count + 1)}
            >
              + Increment
            </button>

            <button
              className="decrement"
              onClick={() => setCount(count - 1)}
            >
              − Decrement
            </button>

            <button
              className="reset"
              onClick={() => setCount(0)}
            >
              ↻ Reset
            </button>

          </div>

          <p className="footer">
            Built with React JS ❤️
          </p>

        </div>
      </div>
    </>
  );
}

export default App;
*/

//Event Handling in React
/*import { useState } from "react";

function App() {
  function handleClick() {
    alert("Wellcome Students!");
    alert("Thanks for visiting!");
  }

  return (
    <>
      <style>{`
        body {
          font-family: Arial, sans-serif;
          background: #f0f0f0;
          display: flex;
          justify-content: center;
          align-items: center;
          height: 100vh;
        }

        .click-button {
          padding: 15px 30px;
          font-size: 16px;
          border: none;
          border-radius: 8px;
          background-color: #007bff;
          color: white;
          cursor: pointer;
          transition: background-color 0.3s ease;
        }

        .click-button:hover {
          background-color: #0056b3;
        }
      `}</style>

      
      <button className="click-button" onClick={() => alert("wellcome Students!")}>
        Wellcome
      </button>
      <button className="click-button" onClick={() => alert("Thanks for visiting!")}>
        Thanks
      </button>
    </>
  );
}*/

/*import { useState } from "react";

function App() {
  const [isLoggedIn,setIsLoggedIn]=useState(false)

  return(
    <>
    {
      isLoggedIn? (
        <h1>Well Come To Dashboard</h1>
      ):
      (<h1>Please Login</h1>)
    }

    <button onClick={() => setIsLoggedIn((v) => !v)}>
      {isLoggedIn ? "Logout" : "Login"}
    </button>
    </>
  );
}*/

//list Rendering

/*function App(){
  const Students=[
    {id:1,name:"raja"},
    {id:2,name:"raj"},
    {id:3,name:"rajan"}
  ];

  return (
    <ul>
      {Students.map((student) => (
        <li key={student.id}>{student.name}</li>
      ))}
    </ul>
  );
}*/

//Controlled Component

/*import { useState } from "react";

function App() {
  const [name, setName] = useState("");
  const [result, setResult] = useState("");

  function handlesubmit(event) {
    event.preventDefault();

    if (name.trim() === "") {
      setResult("Please enter your name!");
      return;
    }
    alert 

    setResult(`Welcome, ${name.trim()}! 🎉`);
  }

  return (
    <>
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
          font-family: 'Segoe UI', sans-serif;
        }

        body {
          min-height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          background: linear-gradient(135deg, #080d1c, #172554, #312e81);
          color: white;
        }

        .container {
          width: 400px;
          padding: 40px 30px;
          background: rgba(255,255,255,0.08);
          border: 1px solid rgba(255,255,255,0.2);
          border-radius: 20px;
          box-shadow: 0 15px 40px rgba(0,0,0,0.3);
          backdrop-filter: blur(15px);
          text-align: center;
        }

        .icon {
          font-size: 45px;
          margin-bottom: 15px;
        }

        h2 {
          font-size: 27px;
          margin-bottom: 10px;
        }

        p {
          color: #b8c4df;
          font-size: 14px;
          margin-bottom: 30px;
        }

        label {
          display: block;
          text-align: left;
          margin-bottom: 10px;
          font-size: 14px;
        }

        input {
          width: 100%;
          padding: 14px;
          border: 1px solid #64748b;
          border-radius: 10px;
          outline: none;
          background: rgba(255,255,255,0.1);
          color: white;
          font-size: 15px;
          margin-bottom: 20px;
        }

        input::placeholder {
          color: #a5b4cc;
        }

        input:focus {
          border-color: #818cf8;
          box-shadow: 0 0 10px rgba(129,140,248,0.3);
        }

        button {
          width: 100%;
          padding: 14px;
          border: none;
          border-radius: 10px;
          background: linear-gradient(90deg, #6366f1, #8b5cf6);
          color: white;
          font-size: 16px;
          font-weight: bold;
          cursor: pointer;
          transition: 0.3s;
        }

        button:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 20px rgba(99,102,241,0.4);
        }

        #result {
          margin-top: 20px;
          color: #a5f3fc;
          font-size: 16px;
        }
      `}</style>

      <div className="container">
        <div className="icon">🎓</div>
        <h2>Student Portal</h2>
        <p>Welcome! Please enter your name below.</p>

        <form onSubmit={handlesubmit}>
          <label htmlFor="studentName">Student Name</label>
          <input
            type="text"
            id="studentName"
            placeholder="Enter your full name"
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
          <button type="submit">Submit →</button>
        </form>

        {result && <div id="result">{result}</div>}
      </div>
    </>
  );
}*/

//React Router

/*import { Routes, Route, Link } from "react-router";
import Students from "./Pages/Student.jsx";
const API_URL = import.meta.env.VITE_API_URL;

function Home() {
  return <h1>This Is Home Page</h1>;
}

function About() {
  return <h1>This Is About Page</h1>;
}

function App() {
  return (
    <>
      <nav>
        <Link to="/">Home</Link>
        {" | "}
        <Link to="/Students">Student</Link>
        {" | "}
        <Link to="/about">About</Link>
      </nav>
      <p>Backend API: {API_URL}</p>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Students" element={<Students />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </>
  );
}*/

import Students from "./Pages/Student.jsx";


function App() {
  return <Students />;
}

export default App;




