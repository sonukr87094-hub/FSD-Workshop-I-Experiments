
const http = require("http");

let students = [
    { id: 1, name: "Manish", course: "ECE" },
    { id: 2, name: "Rahul", course: "CSE" }
];

const server = http.createServer((req, res) => {
    res.setHeader("Content-Type", "application/json");

    // GET: Display all students
    if (req.method === "GET" && req.url === "/students") {
        res.writeHead(200);
        res.end(JSON.stringify(students));
    }

    // POST: Add a new student
    else if (req.method === "POST" && req.url === "/students") {
        let body = "";

        req.on("data", chunk => {
            body += chunk;
        });

        req.on("end", () => {
            try {
                const student = JSON.parse(body);

                if (!student.name || !student.course) {
                    res.writeHead(400);
                    return res.end(JSON.stringify({
                        message: "Name and course are required"
                    }));
                }

                const newStudent = {
                    id: students.length
                        ? Math.max(...students.map(s => s.id)) + 1
                        : 1,
                    name: student.name,
                    course: student.course
                };

                students.push(newStudent);

                res.writeHead(201);
                res.end(JSON.stringify({
                    message: "Student added successfully",
                    student: newStudent
                }));
            } catch (error) {
                res.writeHead(400);
                res.end(JSON.stringify({
                    message: "Invalid JSON"
                }));
            }
        });
    }

    // PUT: Update a student
    else if (req.method === "PUT" && req.url.startsWith("/students/")) {
        const id = Number(req.url.split("/")[2]);
        let body = "";

        req.on("data", chunk => {
            body += chunk;
        });

        req.on("end", () => {
            try {
                const data = JSON.parse(body);
                const student = students.find(s => s.id === id);

                if (!student) {
                    res.writeHead(404);
                    return res.end(JSON.stringify({
                        message: "Student not found"
                    }));
                }

                if (!data.name || !data.course) {
                    res.writeHead(400);
                    return res.end(JSON.stringify({
                        message: "Name and course are required"
                    }));
                }

                student.name = data.name;
                student.course = data.course;

                res.writeHead(200);
                res.end(JSON.stringify({
                    message: "Student updated successfully",
                    student
                }));
            } catch (error) {
                res.writeHead(400);
                res.end(JSON.stringify({
                    message: "Invalid JSON"
                }));
            }
        });
    }

    // DELETE: Remove a student
    else if (req.method === "DELETE" && req.url.startsWith("/students/")) {
        const id = Number(req.url.split("/")[2]);
        const index = students.findIndex(s => s.id === id);

        if (index === -1) {
            res.writeHead(404);
            return res.end(JSON.stringify({
                message: "Student not found"
            }));
        }

        students.splice(index, 1);

        res.writeHead(200);
        res.end(JSON.stringify({
            message: "Student deleted successfully"
        }));
    }

    // Unknown route
    else {
        res.writeHead(404);
        res.end(JSON.stringify({
            message: "Route not found"
        }));
    }
});

server.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});
