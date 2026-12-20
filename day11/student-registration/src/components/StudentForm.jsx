
import { useState } from 'react';

function StudentForm({ onRegister }) {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [course, setCourse] = useState("");
    const [message, setMessage] = useState("");

    async function handleSubmit(e) {
        e.preventDefault();

        if (name.trim() === "") {
            setMessage("Please enter student name!");
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
            setMessage("Please enter a valid email!");
            return;
        }

        if (course === "") {
            setMessage("Please select a course!");
            return;
        }

        const student = {
            name: name.trim(),
            email: email.trim(),
            course: course
        };

        const success = await onRegister(student);

        if (success) {
            setMessage("Student Registered Successfully!");
            setName("");
            setEmail("");
            setCourse("");
        } else {
            setMessage("Unable to register student!");
        }
    }

    return (
        <div className="form-container">
            <h2>Student Registration</h2>

            <form onSubmit={handleSubmit}>

                <div className="form-group">
                    <label>Student Name</label>
                    <input
                        type="text"
                        placeholder="Enter your name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />
                </div>

                <div className="form-group">
                    <label>Email Address</label>
                    <input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </div>

                <div className="form-group">
                    <label>Select Course</label>
                    <select
                        value={course}
                        onChange={(e) => setCourse(e.target.value)}
                    >
                        <option value="">Select Course</option>
                        <option value="Java Full Stack">Java Full Stack</option>
                        <option value="Python Full Stack">Python Full Stack</option>
                        <option value="React JS">React JS</option>
                    </select>
                </div>

                <button type="submit">Register Student</button>
            </form>

            {message && <p className="message">{message}</p>}
        </div>
    );
}

export default StudentForm;
