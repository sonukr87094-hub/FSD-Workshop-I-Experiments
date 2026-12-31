
const API_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

export const getStudents = async () => {
    const response = await fetch(`${API_URL}/api/students`);
    if (!response.ok) throw new Error("Failed to fetch students");
    return response.json();
};

export const addStudent = async (student) => {
    const response = await fetch(`${API_URL}/api/students`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(student)
    });

    if (!response.ok) throw new Error("Failed to add student");
    return response.json();
};

export const deleteStudent = async (id) => {
    const response = await fetch(`${API_URL}/api/students/${id}`, {
        method: "DELETE"
    });

    if (!response.ok) throw new Error("Failed to delete student");
    return response.json();
};
