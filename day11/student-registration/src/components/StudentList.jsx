
function StudentList({ students, onDelete, onEdit }) {

    function handleEdit(student) {

        const newName = prompt("Enter new name:", student.name);

        if (newName === null || newName.trim() === "") {
            return;
        }

        const newEmail = prompt("Enter new email:", student.email);

        if (newEmail === null || newEmail.trim() === "") {
            return;
        }

        const newCourse = prompt(
            "Enter new course:",
            student.course
        );

        if (
            newCourse === null ||
            !["Java Full Stack", "Python Full Stack", "React JS"].includes(newCourse)
        ) {
            alert("Please enter a valid course!");
            return;
        }

        const updatedStudent = {
            ...student,
            name: newName.trim(),
            email: newEmail.trim(),
            course: newCourse
        };

        onEdit(updatedStudent);
    }

    return (
        <div className="student-list">

            <h2>Registered Students</h2>

            {students.length === 0 ? (
                <p>No students registered yet.</p>
            ) : (
                students.map((student) => (
                    <div className="student-card" key={student.id}>

                        <h3>{student.name}</h3>

                        <p>Email: {student.email}</p>

                        <p>Course: {student.course}</p>

                        <button
                            className="edit-btn"
                            onClick={() => handleEdit(student)}
                        >
                            Edit
                        </button>

                        <button
                            className="delete-btn"
                            onClick={() => onDelete(student.id)}
                        >
                            Delete
                        </button>

                    </div>
                ))
            )}

        </div>
    );
}

export default StudentList;
