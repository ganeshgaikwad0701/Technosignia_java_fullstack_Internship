
import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [course, setCourse] = useState("");

  const fetchStudents = () => {
    axios.get("http://localhost:8080/api/students")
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

  const addStudent = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:8080/api/students",
        { name, email, course }
      );

      console.log("POST Success:", response.data);
      alert("Student added successfully!");

      setName("");
      setEmail("");
      setCourse("");

      fetchStudents();

    } catch (error) {
      console.error("POST Error:", error);
      console.error("Status:", error.response?.status);
      console.error("Response:", error.response?.data);

      alert(
        error.response
          ? `Backend Error: ${error.response.status}`
          : "Network or CORS Error. Check browser console."
      );
    }
  };

  return (
    <div>
      <h1>Student Management System</h1>

      <h2>Add Student</h2>

      <form onSubmit={addStudent}>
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

        <button type="submit">Add Student</button>
      </form>

      <h2>Student List</h2>

      {students.length === 0 ? (
        <p>No students found.</p>
      ) : (
        students.map((student) => (
          <div key={student.id}>
            <p>ID: {student.id}</p>
            <p>Name: {student.name}</p>
            <p>Email: {student.email}</p>
            <p>Course: {student.course}</p>
            <hr />
          </div>
        ))
      )}
    </div>
  );
}

export default App;
