import React, { useEffect, useState } from 'react';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

export default function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({ name: '', age: '', course: '' });

  const loadStudents = async () => {
    const res = await fetch(`${API_URL}/students`);
    setStudents(await res.json());
  };

  useEffect(() => {
    loadStudents();
  }, []);

  const addStudent = async (e) => {
    e.preventDefault();
    await fetch(`${API_URL}/students`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...form, age: Number(form.age) }),
    });
    setForm({ name: '', age: '', course: '' });
    loadStudents();
  };

  const deleteStudent = async (id) => {
    await fetch(`${API_URL}/students/${id}`, { method: 'DELETE' });
    loadStudents();
  };

  return (
    <div style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <h1>Student Management System</h1>
      <form onSubmit={addStudent}>
        <input
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />
        <input
          placeholder="Age"
          type="number"
          value={form.age}
          onChange={(e) => setForm({ ...form, age: e.target.value })}
          required
        />
        <input
          placeholder="Course"
          value={form.course}
          onChange={(e) => setForm({ ...form, course: e.target.value })}
          required
        />
        <button type="submit">Add Student</button>
      </form>
      <ul>
        {students.map((s) => (
          <li key={s._id}>
            {s.name} ({s.age}) - {s.course}{' '}
            <button onClick={() => deleteStudent(s._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}