
import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const API_URL = "http://localhost:8080/api/students";

  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [course, setCourse] = useState("");
  const [editId, setEditId] = useState(null);

  // Separate search and course filter states
  const [search, setSearch] = useState("");
  const [selectedCourse, setSelectedCourse] = useState("All");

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
    setName(student.name || "");
    setEmail(student.email || "");
    setCourse(student.course || "");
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

  // Get unique courses
  const uniqueCourses = [
    ...new Set(students.map((student) => student.course).filter(Boolean))
  ];

  // Search and filter students
  const filteredStudents = students.filter((student) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      (student.name || "").toLowerCase().includes(searchText) ||
      (student.email || "").toLowerCase().includes(searchText);

    const matchesCourse =
      selectedCourse === "All" ||
      student.course === selectedCourse;

    return matchesSearch && matchesCourse;
  });

  return (
    <div className="container">

      {/* Dashboard Header */}
      <div className="header">
        <div>
          <h1>Student Management System</h1>
          <p>Manage your students and academic records</p>
        </div>
      </div>

      {/* Dashboard Statistics */}
      <div className="stats">

        <div className="stat-card">
          <h3>Total Students</h3>
          <h2>{students.length}</h2>
        </div>

        <div className="stat-card">
          <h3>Total Courses</h3>
          <h2>{uniqueCourses.length}</h2>
        </div>

        <div className="stat-card">
          <h3>System Status</h3>
          <h2>Active</h2>
        </div>

      </div>

      {/* Add / Edit Student Form */}
      <div className="card">
        <h2>{editId ? "Edit Student" : "Add New Student"}</h2>

        <form
          className="student-form"
          onSubmit={editId ? updateStudent : addStudent}
        >
          <input
            type="text"
            placeholder="Enter Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="text"
            placeholder="Enter Course"
            value={course}
            onChange={(e) => setCourse(e.target.value)}
            required
          />

          <button type="submit" className="primary-btn">
            {editId ? "Update Student" : "Add Student"}
          </button>

          {editId && (
            <button type="button" onClick={clearForm}>
              Cancel
            </button>
          )}
        </form>
      </div>

      {/* Student Records */}
      <div className="card">
        <h2>Student Records</h2>

        {/* Search and Course Filter */}
        <div className="filter-section">

          <input
            type="text"
            className="search-input"
            placeholder="Search by student name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            className="course-filter"
            value={selectedCourse}
            onChange={(e) => setSelectedCourse(e.target.value)}
          >
            <option value="All">All Courses</option>

            {uniqueCourses.map((courseName) => (
              <option key={courseName} value={courseName}>
                {courseName}
              </option>
            ))}
          </select>

        </div>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Course</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredStudents.length === 0 ? (
                <tr>
                  <td colSpan="5">No students found.</td>
                </tr>
              ) : (
                filteredStudents.map((student) => (
                  <tr key={student.id}>
                    <td>{student.id}</td>
                    <td>{student.name}</td>
                    <td>{student.email}</td>
                    <td>{student.course}</td>

                    <td>
                      <button
                        className="edit-btn"
                        onClick={() => editStudent(student)}
                      >
                        Edit
                      </button>

                      <button
                        className="delete-btn"
                        onClick={() => deleteStudent(student.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}

export default App;
