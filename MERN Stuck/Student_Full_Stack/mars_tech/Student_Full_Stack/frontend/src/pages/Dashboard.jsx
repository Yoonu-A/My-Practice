import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { apiRequest } from '../services/api';

export default function Dashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const isAdmin = user.role === 'admin';

  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);
  const [form, setForm] = useState({ name: '', email: '', course_id: '' });
  const [courseForm, setCourseForm] = useState({ course_name: '', duration: '' });
  const [editingId, setEditingId] = useState(null);

  const [search, setSearch] = useState('');
  const [filterCourse, setFilterCourse] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const loadCourses = async () => {
    try {
      const data = await apiRequest('/courses');
      setCourses(data);
    } catch (err) {
      console.error(err);
    }
  };

  const loadStudents = async () => {
    try {
      const query = `?search=${search}&course_id=${filterCourse}&page=${page}&limit=5`;
      const data = await apiRequest(`/students${query}`);
      setStudents(data.students);
      setTotalPages(data.totalPages || 1);
    } catch (err) {
      if (err.message.includes('Token')) handleLogout();
    }
  };

  useEffect(() => {
    loadCourses();
  }, []);

  useEffect(() => {
    loadStudents();
  }, [search, filterCourse, page]);

  const handleLogout = () => {
    localStorage.clear();
    navigate('/');
  };

  const handleStudentSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await apiRequest(`/students/${editingId}`, 'PUT', form);
        setEditingId(null);
      } else {
        await apiRequest('/students', 'POST', form);
      }
      setForm({ name: '', email: '', course_id: '' });
      loadStudents();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleCourseSubmit = async (e) => {
    e.preventDefault();
    try {
      await apiRequest('/courses', 'POST', courseForm);
      setCourseForm({ course_name: '', duration: '' });
      loadCourses();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this student?')) {
      await apiRequest(`/students/${id}`, 'DELETE');
      loadStudents();
    }
  };

  return (
    <div className="dashboard">
      <header>
        <h1>🎓 MARS TECH CAMPUS - Student Management</h1>
        <div>
          <span>Welcome, <strong>{user.username}</strong> ({user.role?.toUpperCase()}) </span>
          <button onClick={handleLogout} className="btn-delete">Logout</button>
        </div>
      </header>

      {isAdmin && (
        <div className="admin-panels">
          <form onSubmit={handleCourseSubmit} className="card-form">
            <h3>➕ Add New Course</h3>
            <input type="text" placeholder="Course Name" value={courseForm.course_name} required onChange={(e) => setCourseForm({ ...courseForm, course_name: e.target.value })} />
            <input type="text" placeholder="Duration (e.g. 6 Months)" value={courseForm.duration} required onChange={(e) => setCourseForm({ ...courseForm, duration: e.target.value })} />
            <button type="submit" className="btn-primary">Add Course</button>
          </form>

          <form onSubmit={handleStudentSubmit} className="card-form">
            <h3>{editingId ? '✏️ Edit Student' : '👨‍🎓 Register Student'}</h3>
            <input type="text" placeholder="Student Name" value={form.name} required onChange={(e) => setForm({ ...form, name: e.target.value })} />
            <input type="email" placeholder="Student Email" value={form.email} required onChange={(e) => setForm({ ...form, email: e.target.value })} />
            <select value={form.course_id} required onChange={(e) => setForm({ ...form, course_id: e.target.value })}>
              <option value="">-- Select Course --</option>
              {courses.map((c) => <option key={c.id} value={c.id}>{c.course_name}</option>)}
            </select>
            <button type="submit" className="btn-primary">{editingId ? 'Update' : 'Add Student'}</button>
            {editingId && <button type="button" onClick={() => { setEditingId(null); setForm({ name: '', email: '', course_id: '' }); }}>Cancel</button>}
          </form>
        </div>
      )}

      <div className="filters">
        <input type="text" placeholder="🔍 Search by name or email..." value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} />
        <select value={filterCourse} onChange={(e) => { setFilterCourse(e.target.value); setPage(1); }}>
          <option value="">All Courses</option>
          {courses.map((c) => <option key={c.id} value={c.id}>{c.course_name}</option>)}
        </select>
      </div>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Course</th>
            {isAdmin && <th>Actions</th>}
          </tr>
        </thead>
        <tbody>
          {students.length > 0 ? students.map((s) => (
            <tr key={s.id}>
              <td>{s.id}</td>
              <td>{s.name}</td>
              <td>{s.email}</td>
              <td>{s.course_name || 'Unassigned'}</td>
              {isAdmin && (
                <td>
                  <button className="btn-edit" onClick={() => { setEditingId(s.id); setForm({ name: s.name, email: s.email, course_id: s.course_id || '' }); }}>Edit</button>
                  <button className="btn-delete" onClick={() => handleDelete(s.id)}>Delete</button>
                </td>
              )}
            </tr>
          )) : (
            <tr><td colSpan={isAdmin ? 5 : 4} style={{ textAlign: 'center' }}>No students found.</td></tr>
          )}
        </tbody>
      </table>

      <div className="pagination">
        <button disabled={page <= 1} onClick={() => setPage(page - 1)}>Previous</button>
        <span> Page {page} of {totalPages} </span>
        <button disabled={page >= totalPages} onClick={() => setPage(page + 1)}>Next</button>
      </div>
    </div>
  );
}
