--Insert courses
INSERT INTO project_courses (COURSE_NAME, COURSE_DURATION) VALUES
('Software Engineering', 24),
('Information Technology', 24),
('Computer Science', 36),
('Cybersecurity', 18)
on conflict (COURSE_NAME) do nothing;

--Insert students
INSERT INTO project_students (STUDENT_NAME, STUDENT_AGE, STUDENT_EMAIL, COURSE_ID) VALUES
('John Doe', 20, 'john.doe@example.com',(select COURSE_ID from project_courses where COURSE_NAME = 'Software Engineering')),
('Jane Smith', 22, 'jane.smith@example.com',(select COURSE_ID from project_courses where COURSE_NAME = 'Information Technology')),
('Michael Johnson', 19, 'michael.johnson@example.com',(select COURSE_ID from project_courses where COURSE_NAME = 'Computer Science'))
on conflict (STUDENT_EMAIL) do nothing;
'),

