const validatestudent = (req, res, next) => {
  if (
    !req.body ||
    typeof req.body !== "object" ||
    Array.isArray(req.body)
  ) {
    return res.status(400).json({ message: "Invalid request body" });
  }

  const { student_name, age, email, course_id } = req.body;
//validation for student_name
  if (typeof student_name !== "string" || student_name.trim() === "") {
    return res.status(400).json({ message: "Invalid student name" });
  }
//validation for age
  if (typeof age !== "number" || !Number.isInteger(age) || age < 0) {
    return res.status(400).json({ message: "Invalid age" });
  }
//validation for email
  if (
    typeof email !== "string" ||
    email.trim() === "" ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
  ) {
    return res.status(400).json({ message: "Invalid email" });
  }
//validation for course_id
  if (
    (typeof course_id !== "string" && typeof course_id !== "number") ||
    course_id === ""
  ) {
    return res.status(400).json({ message: "Invalid course_id" });
  }

  next();
};

module.exports = validatestudent;
 