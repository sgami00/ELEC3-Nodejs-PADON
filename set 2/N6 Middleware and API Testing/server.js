
// Full Name: Martin Angel Padon
// Section: IV-BSIT B
// Activity: N6 - Middleware and API Testing
// Date: December 4, 2026

const http = require("http");

// ======================================
// STUDENT RECORDS
// ======================================

let students = [
    { id: 1, name: "Alex Santos", course: "BSIT" },
    { id: 2, name: "Jamie Cruz", course: "BSIT" },
    { id: 3, name: "Taylor Reyes", course: "BSIT" }
];

let nextId = 4;

// ======================================
// MIDDLEWARE 1: LOGGER
// ======================================

function loggerMiddleware(req, res, next) {
    const dateTime = new Date().toLocaleString();

    console.log("--------------------------------");
    console.log(`[${dateTime}] ${req.method} ${req.url}`);

    next();
}

// ======================================
// MIDDLEWARE 2: JSON HEADER
// ======================================

function jsonHeaderMiddleware(req, res, next) {
    res.setHeader(
        "Content-Type",
        "application/json; charset=utf-8"
    );

    next();
}

// ======================================
// RUN MIDDLEWARE
// ======================================

function runMiddleware(req, res, middleware, finalHandler) {
    let index = 0;

    function next() {
        if (index < middleware.length) {
            const currentMiddleware = middleware[index++];
            currentMiddleware(req, res, next);
        } else {
            finalHandler();
        }
    }

    next();
}

// ======================================
// SEND JSON RESPONSE
// ======================================

function sendJson(res, statusCode, data) {
    res.writeHead(statusCode);
    res.end(JSON.stringify(data, null, 2));
}

// ======================================
// READ REQUEST BODY
// ======================================

function readRequestBody(req) {
    return new Promise((resolve, reject) => {
        let body = "";

        req.on("data", chunk => {
            body += chunk.toString();
        });

        req.on("end", () => {
            console.log("RECEIVED BODY:", body);

            if (!body.trim()) {
                return reject(new Error("Request body is empty."));
            }

            try {
                const data = JSON.parse(body);
                resolve(data);
            } catch (error) {
                console.log("JSON PARSE ERROR:", error.message);
                reject(error);
            }
        });

        req.on("error", error => {
            reject(error);
        });
    });
}

// ======================================
// ROUTE HANDLER
// ======================================

async function routeHandler(req, res) {
    const url = new URL(req.url, `http://${req.headers.host}`);
    const pathname = url.pathname;
    const parts = pathname.split("/").filter(Boolean);

    // ==================================
    // GET ALL STUDENTS
    // ==================================

    if (req.method === "GET" && pathname === "/api/students") {
        return sendJson(res, 200, {
            success: true,
            message: "Students retrieved successfully!",
            total: students.length,
            students: students
        });
    }

    // ==================================
    // POST - ADD STUDENT
    // ==================================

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

            console.log("STUDENT ADDED:", newStudent);

            return sendJson(res, 201, {
                success: true,
                message: "Student added successfully!",
                student: newStudent,
                total: students.length
            });

        } catch (error) {
            return sendJson(res, 400, {
                success: false,
                message: "Invalid JSON format.",
                error: error.message
            });
        }
    }

    // ==================================
    // CHECK STUDENT ID
    // ==================================

    if (
        parts.length === 3 &&
        parts[0] === "api" &&
        parts[1] === "students"
    ) {
        const id = Number(parts[2]);

        if (!Number.isInteger(id) || id <= 0) {
            return sendJson(res, 400, {
                success: false,
                message: "Invalid student ID."
            });
        }

        const index = students.findIndex(
            student => student.id === id
        );

        // ==============================
        // GET STUDENT BY ID
        // ==============================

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

        // ==============================
        // PUT - UPDATE STUDENT
        // ==============================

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

                console.log("STUDENT UPDATED:", students[index]);

                return sendJson(res, 200, {
                    success: true,
                    message: "Student updated successfully!",
                    student: students[index]
                });

            } catch (error) {
                return sendJson(res, 400, {
                    success: false,
                    message: "Invalid JSON format.",
                    error: error.message
                });
            }
        }

        // ==============================
        // DELETE STUDENT
        // ==============================

        if (req.method === "DELETE") {
            if (index === -1) {
                return sendJson(res, 404, {
                    success: false,
                    message: "Student not found."
                });
            }

            const deletedStudent = students.splice(index, 1)[0];

            console.log("STUDENT DELETED:", deletedStudent);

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

    // ==================================
    // UNKNOWN ROUTE
    // ==================================

    return sendJson(res, 404, {
        success: false,
        message: "Route not found."
    });
}

// ======================================
// CREATE HTTP SERVER
// ======================================

const server = http.createServer((req, res) => {

    const middleware = [
        loggerMiddleware,
        jsonHeaderMiddleware
    ];

    runMiddleware(req, res, middleware, () => {

        routeHandler(req, res).catch(error => {
            console.error("SERVER ERROR:", error);

            if (!res.headersSent) {
                sendJson(res, 500, {
                    success: false,
                    message: "Internal server error."
                });
            } else if (!res.writableEnded) {
                res.end();
            }
        });

    });
});

// ======================================
// START SERVER
// ======================================

server.listen(8002, () => {
    console.log("--------------------------------");
    console.log("N6 API with Middleware is running!");
    console.log("http://localhost:8002");
    console.log("--------------------------------");
});
