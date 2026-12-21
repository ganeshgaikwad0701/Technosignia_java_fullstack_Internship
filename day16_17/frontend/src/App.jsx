
import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const API_URL = "http://localhost:8080/api/students";

  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [course, setCourse] = useState("");
  const [editId, setEditId] = useState(null);

  // Fetch all students
  const fetchStudents = () => {
    axios.get(API_URL)
      .then((response) => {
        setStudents(response.data);
      })
      .catch((error) => {
        console.error("GET Error:", error);
      });
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // Add student
  const addStudent = async (e) => {
    e.preventDefault();

    try {
      await axios.post(API_URL, { name, email, course });

      alert("Student added successfully!");

      clearForm();
      fetchStudents();

    } catch (error) {
      console.error("POST Error:", error);
      alert("Failed to add student.");
    }
  };

  // Select student for editing
  const editStudent = (student) => {
    setEditId(student.id);
    setName(student.name);
    setEmail(student.email);
    setCourse(student.course);
  };

  // Update student
  const updateStudent = async (e) => {
    e.preventDefault();

    try {
      await axios.put(`${API_URL}/${editId}`, {
        name,
        email,
        course
      });

      alert("Student updated successfully!");

      clearForm();
      fetchStudents();

    } catch (error) {
      console.error("PUT Error:", error);
      alert("Failed to update student.");
    }
  };

  // Delete student
  const deleteStudent = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(`${API_URL}/${id}`);

      alert("Student deleted successfully!");
      fetchStudents();

    } catch (error) {
      console.error("DELETE Error:", error);
      alert("Failed to delete student.");
    }
  };

  // Clear form
  const clearForm = () => {
    setName("");
    setEmail("");
    setCourse("");
    setEditId(null);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Student Management System</h1>

      <h2>{editId ? "Edit Student" : "Add Student"}</h2>

      <form onSubmit={editId ? updateStudent : addStudent}>
        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <br /><br />

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <br /><br />

        <input
          type="text"
          placeholder="Enter Course"
          value={course}
          onChange={(e) => setCourse(e.target.value)}
          required
        />

        <br /><br />

        <button type="submit">
          {editId ? "Update Student" : "Add Student"}
        </button>

        {editId && (
          <button type="button" onClick={clearForm}>
            Cancel
          </button>
        )}
      </form>

      <h2>Student List</h2>

      {students.length === 0 ? (
        <p>No students found.</p>
      ) : (
       students
  .filter((student) =>
    student.name.toLowerCase().includes(search.toLowerCase()) ||
    student.email.toLowerCase().includes(search.toLowerCase())
  )
  .map((student) => (
          <div key={student.id}>
            <p>ID: {student.id}</p>
            <p>Name: {student.name}</p>
            <p>Email: {student.email}</p>
            <p>Course: {student.course}</p>

            <button onClick={() => editStudent(student)}>
              Edit
            </button>

            <button onClick={() => deleteStudent(student.id)}>
              Delete
            </button>

            <hr />
          </div>
        ))
      )}
    </div>
  );
}

export default App;
