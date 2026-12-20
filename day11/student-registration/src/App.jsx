
import { useState, useEffect } from 'react';
import Header from './components/Header';
import StudentForm from './components/StudentForm';
import StudentList from './components/StudentList';
import {
    getAllStudents,
    addStudent as addStudentApi,
    updateStudent as updateStudentApi,
    deleteStudent as deleteStudentApi
} from './api/studentApi';
import './App.css';

function App() {

    const [students, setStudents] = useState([]);
    const [error, setError] = useState('');

    // Fetch students from Backend
    useEffect(() => {
        getAllStudents()
            .then((response) => {
                setStudents(response.data);
            })
            .catch((error) => {
                console.error(error);
                setError('Unable to load students. Check Backend server.');
            });
    }, []);

    // Add student
    async function addStudent(student) {
        try {
            const response = await addStudentApi(student);
            setStudents((prev) => [...prev, response.data]);
            setError('');
        } catch (error) {
            console.error(error);
            setError('Unable to add student.');
        }
    }

    // Delete student
    async function deleteStudent(id) {
        try {
            await deleteStudentApi(id);
            setStudents((prev) =>
                prev.filter((student) => student.id !== id)
            );
            setError('');
        } catch (error) {
            console.error(error);
            setError('Unable to delete student.');
        }
    }

    // Update student
    async function editStudent(updatedStudent) {
        try {
            const response = await updateStudentApi(
                updatedStudent.id,
                updatedStudent
            );

            setStudents((prev) =>
                prev.map((student) =>
                    student.id === updatedStudent.id
                        ? response.data
                        : student
                )
            );
            setError('');
        } catch (error) {
            console.error(error);
            setError('Unable to update student.');
        }
    }

    return (
        <>
            <Header />

            {error && <p>{error}</p>}

            <StudentForm onRegister={addStudent} />

            <StudentList
                students={students}
                onDelete={deleteStudent}
                onEdit={editStudent}
            />
        </>
    );
}

export default App;
