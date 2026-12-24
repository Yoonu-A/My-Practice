import { useState } from "react";

function Students() {
  const [students, setStudents] = useState([
    { id: 1, name: "raja", age: 22 },
    { id: 2, name: "raj", age: 23 },
    { id: 3, name: "rajan", age: 24 },
  ]);

  const [name, setName] = useState("");
  const [age, setAge] = useState("");

  function addStudent(event) {
    event.preventDefault();
    if (!name || !age) return;

    const newStudent = {
      id: Date.now(), 
      name: name,
      age: Number(age),
    };

    setStudents([...students, newStudent]);
    setName("");
    setAge("");
  }

  function deleteStudent(id) {
    const updatedStudents = students.filter((student) => student.id !== id);
    setStudents(updatedStudents);
  }

  return (
    <div>
      <h1>Student Management System</h1>

      <form onSubmit={addStudent}>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="number"
          placeholder="Age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />
        <button type="submit">Add Student</button>
      </form>

      <ul>
        {students.map((student) => (
          <li key={student.id}>
            {student.name} - Age: {student.age}{" "}
            <button onClick={() => deleteStudent(student.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Students;

