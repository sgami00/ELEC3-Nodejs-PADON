
// Full Name: Martin Angel Padon
// Section: IV-BSIT B
// Activity: N5 - REST-style API
// Date: December 4, 2026

const http = require("http");

// SAMPLE STUDENT DATA
let students = [
    { id: 1, name: "Alex Santos", course: "BSIT" },
    { id: 2, name: "Jamie Cruz", course: "BSIT" },
    { id: 3, name: "Taylor Reyes", course: "BSIT" }
];

// SEND JSON RESPONSE
function sendJson(res, statusCode, data) {
    res.writeHead(statusCode, {
        "Content-Type": "application/json; charset=utf-8"
    });

    res.end(JSON.stringify(data, null, 2));
}

// READ REQUEST BODY
function readRequestBody(req) {
    return new Promise((resolve, reject) => {
        let body = "";

        req.on("data", chunk => {
            body += chunk;

            if (body.length > 1000000) {
                reject(new Error("Request body is too large."));
                req.destroy();
            }
        });

        req.on("end", () => {
            if (!body) {
                return resolve({});
            }

            try {
                resolve(JSON.parse(body));
            } catch {
                reject(new Error("Invalid JSON body."));
            }
        });

        req.on("error", reject);
    });
}

// CREATE HTTP SERVER
const server = http.createServer(async (req, res) => {

    const url = new URL(
        req.url,
        `http://${req.headers.host || "localhost"}`
    );

    const parts = url.pathname.split("/").filter(Boolean);

    // CHECK API ROUTE
    if (parts[0] !== "api" || parts[1] !== "students") {
        return sendJson(res, 404, {
            success: false,
            message: "Route not found"
        });
    }

    // GET ALL STUDENTS
    if (req.method === "GET" && parts.length === 2) {
        return sendJson(res, 200, {
            success: true,
            message: "Students retrieved successfully",
            total: students.length,
            students: students
        });
    }

    // POST - ADD NEW STUDENT
    if (req.method === "POST" && parts.length === 2) {
        try {
            const body = await readRequestBody(req);

            if (
                typeof body.name !== "string" ||
                !body.name.trim() ||
                typeof body.course !== "string" ||
                !body.course.trim()
            ) {
                return sendJson(res, 400, {
                    success: false,
                    message: "Name and course are required."
                });
            }

            const nextId = students.length
                ? Math.max(...students.map(student => student.id)) + 1
                : 1;

            const newStudent = {
                id: nextId,
                name: body.name.trim(),
                course: body.course.trim()
            };

            students.push(newStudent);

            console.log("STUDENT ADDED:", newStudent);

            return sendJson(res, 201, {
                success: true,
                message: "Student added successfully!",
                student: newStudent
            });

        } catch (error) {
            return sendJson(res, 400, {
                success: false,
                message: error.message
            });
        }
    }

    // ROUTES WITH STUDENT ID
    if (parts.length === 3) {

        const id = Number(parts[2]);

        const index = students.findIndex(
            student => student.id === id
        );

        // STUDENT NOT FOUND
        if (index === -1) {
            return sendJson(res, 404, {
                success: false,
                message: "Student not found"
            });
        }

        // GET ONE STUDENT
        if (req.method === "GET") {
            return sendJson(res, 200, {
                success: true,
                message: "Student retrieved successfully",
                student: students[index]
            });
        }

        // PUT - UPDATE STUDENT
        if (req.method === "PUT") {
            try {
                const body = await readRequestBody(req);

                if (
                    typeof body.name !== "string" ||
                    !body.name.trim() ||
                    typeof body.course !== "string" ||
                    !body.course.trim()
                ) {
                    return sendJson(res, 400, {
                        success: false,
                        message: "Name and course are required."
                    });
                }

                students[index] = {
                    ...students[index],
                    name: body.name.trim(),
                    course: body.course.trim()
                };

                console.log("STUDENT UPDATED:", students[index]);

                return sendJson(res, 200, {
                    success: true,
                    message: "Student updated successfully!",
                    student: students[index]
                });

            } catch (error) {
                return sendJson(res, 400, {
                    success: false,
                    message: error.message
                });
            }
        }

        // DELETE - REMOVE STUDENT
        if (req.method === "DELETE") {

            const deletedStudent = students.splice(index, 1)[0];

            console.log("STUDENT DELETED:", deletedStudent);

            return sendJson(res, 200, {
                success: true,
                message: "Student deleted successfully!",
                deletedStudent: deletedStudent
            });
        }
    }

    // METHOD NOT ALLOWED
    return sendJson(res, 405, {
        success: false,
        message: "Method not allowed"
    });

});

// START SERVER
const PORT = 8001;

server.listen(PORT, () => {
    console.log(`N5 API is running at http://localhost:${PORT}`);
});
