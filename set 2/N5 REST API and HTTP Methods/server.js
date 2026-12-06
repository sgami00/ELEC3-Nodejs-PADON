
// Full Name: Martin Angel Padon
// Section: IV-BSIT B
// Activity: N5 - REST-style API
// Date: December 4, 2026

const http = require("http");

// Sample student records
let students = [
    { id: 1, name: "Alex Santos", course: "BSIT" },
    { id: 2, name: "Jamie Cruz", course: "BSIT" },
    { id: 3, name: "Taylor Reyes", course: "BSIT" }
];

let nextId = 4;

// Send JSON response
function sendJson(res, statusCode, data) {
    res.writeHead(statusCode, {
        "Content-Type": "application/json; charset=utf-8"
    });

    res.end(JSON.stringify(data, null, 2));
}

// Read JSON request body
function readRequestBody(req) {
    return new Promise((resolve, reject) => {
        let body = "";

        req.on("data", chunk => {
            body += chunk;
        });

        req.on("end", () => {
            try {
                resolve(body ? JSON.parse(body) : {});
            } catch (error) {
                reject(error);
            }
        });

        req.on("error", reject);
    });
}

// Create HTTP server
const server = http.createServer(async (req, res) => {
    const url = new URL(req.url, `http://${req.headers.host}`);
    const pathname = url.pathname;
    const parts = pathname.split("/").filter(Boolean);

    // GET ALL STUDENTS
    if (req.method === "GET" && pathname === "/api/students") {
        return sendJson(res, 200, {
            success: true,
            message: "Students retrieved successfully!",
            total: students.length,
            students: students
        });
    }

    // Check student ID routes
    if (parts.length === 3 && parts[0] === "api" && parts[1] === "students") {
        const id = Number(parts[2]);

        if (!Number.isInteger(id) || id <= 0) {
            return sendJson(res, 400, {
                success: false,
                message: "Invalid student ID."
            });
        }

        const index = students.findIndex(student => student.id === id);

        // GET STUDENT BY ID
        if (req.method === "GET") {
            if (index === -1) {
                return sendJson(res, 404, {
                    success: false,
                    message: "Student not found."
                });
            }

            return sendJson(res, 200, {
                success: true,
                message: "Student retrieved successfully!",
                student: students[index]
            });
        }

        // PUT - UPDATE STUDENT
        if (req.method === "PUT") {
            if (index === -1) {
                return sendJson(res, 404, {
                    success: false,
                    message: "Student not found."
                });
            }

            try {
                const body = await readRequestBody(req);

                if (
                    typeof body.name !== "string" ||
                    typeof body.course !== "string" ||
                    !body.name.trim() ||
                    !body.course.trim()
                ) {
                    return sendJson(res, 400, {
                        success: false,
                        message: "Name and course are required."
                    });
                }

                students[index].name = body.name.trim();
                students[index].course = body.course.trim();

                return sendJson(res, 200, {
                    success: true,
                    message: "Student updated successfully!",
                    student: students[index]
                });

            } catch (error) {
                return sendJson(res, 400, {
                    success: false,
                    message: "Invalid JSON format."
                });
            }
        }

        // DELETE STUDENT
        if (req.method === "DELETE") {
            if (index === -1) {
                return sendJson(res, 404, {
                    success: false,
                    message: "Student not found."
                });
            }

            const deletedStudent = students.splice(index, 1)[0];

            return sendJson(res, 200, {
                success: true,
                message: "Student deleted successfully!",
                deletedStudent: deletedStudent,
                total: students.length
            });
        }

        return sendJson(res, 405, {
            success: false,
            message: "Method not allowed."
        });
    }

    // POST - ADD STUDENT
    if (req.method === "POST" && pathname === "/api/students") {
        try {
            const body = await readRequestBody(req);

            if (
                typeof body.name !== "string" ||
                typeof body.course !== "string" ||
                !body.name.trim() ||
                !body.course.trim()
            ) {
                return sendJson(res, 400, {
                    success: false,
                    message: "Name and course are required."
                });
            }

            const newStudent = {
                id: nextId++,
                name: body.name.trim(),
                course: body.course.trim()
            };

            students.push(newStudent);

            return sendJson(res, 201, {
                success: true,
                message: "Student added successfully!",
                student: newStudent,
                total: students.length
            });

        } catch (error) {
            return sendJson(res, 400, {
                success: false,
                message: "Invalid JSON format."
            });
        }
    }

    // UNKNOWN ROUTE
    return sendJson(res, 404, {
        success: false,
        message: "Route not found."
    });
});

// Start server
server.listen(8001, () => {
    console.log("N5 REST-style API is running at http://localhost:8001");
});
