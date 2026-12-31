
import { useEffect, useState } from "react";
import {
    getStudents,
    addStudent,
    deleteStudent
} from "./services/studentService";
import "./App.css";

function App() {
    const [students, setStudents] = useState([]);
    const [form, setForm] = useState({
        rollNo: "",
        name: "",
        age: "",
        branch: ""
    });
    const [message, setMessage] = useState("");

    const loadStudents = async () => {
        try {
            const data = await getStudents();
            setStudents(data);
        } catch (error) {
            setMessage(error.message);
        }
    };

    useEffect(() => {
        loadStudents();
    }, []);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await addStudent({
                ...form,
                age: Number(form.age)
            });

            setForm({
                rollNo: "",
                name: "",
                age: "",
                branch: ""
            });

            setMessage("Student added successfully!");
            loadStudents();
        } catch (error) {
            setMessage(error.message);
        }
    };

    const handleDelete = async (id) => {
        try {
            await deleteStudent(id);
            setMessage("Student deleted successfully!");
            loadStudents();
        } catch (error) {
            setMessage(error.message);
        }
    };

    return (
        <div className="container">
            <h1>Student Management System</h1>
            <p>Manage your college student records</p>

            <form onSubmit={handleSubmit}>
                <input
                    name="rollNo"
                    placeholder="Roll Number"
                    value={form.rollNo}
                    onChange={handleChange}
                    required
                />

                <input
                    name="name"
                    placeholder="Student Name"
                    value={form.name}
                    onChange={handleChange}
                    required
                />

                <input
                    name="age"
                    type="number"
                    placeholder="Age"
                    value={form.age}
                    onChange={handleChange}
                    required
                />

                <input
                    name="branch"
                    placeholder="Branch"
                    value={form.branch}
                    onChange={handleChange}
                    required
                />

                <button type="submit">Add Student</button>
            </form>

            {message && <p>{message}</p>}

            <h2>Student Records</h2>

            {students.length === 0 ? (
                <p>No students found.</p>
            ) : (
                students.map((student) => (
                    <div className="student" key={student._id}>
                        <span>
                            {student.rollNo} — {student.name} —{" "}
                            {student.age} — {student.branch}
                        </span>

                        <button
                            onClick={() => handleDelete(student._id)}
                        >
                            Delete
                        </button>
                    </div>
                ))
            )}
        </div>
    );
}

export default App;
