
// Full Name: Martin Angel Padon
// Section: IV-BSIT B
// Activity: N4 - Basic HTTP Server
// Date: December 4, 2026

const http = require("http");

const server = http.createServer((req, res) => {

    // HOME PAGE
    if (req.url === "/" && req.method === "GET") {
        res.writeHead(200, {
            "Content-Type": "text/html; charset=utf-8"
        });

        res.end(`
            <h1>Welcome to My Home Page</h1>
            <h2>Martin Angel Padon</h2>
            <p>Section: IV-BSIT B</p>
            <p>ELEC 3 - Node.js Activity N4</p>
        `);
    }

    // ABOUT PAGE
    else if (req.url === "/about" && req.method === "GET") {
        res.writeHead(200, {
            "Content-Type": "text/html; charset=utf-8"
        });

        res.end(`
            <h1>About Me</h1>
            <p>I am an IT student learning programming and web development.</p>
            <p>This is my Basic HTTP Server activity.</p>
        `);
    }

    // CONTACT PAGE
    else if (req.url === "/contact" && req.method === "GET") {
        res.writeHead(200, {
            "Content-Type": "text/html; charset=utf-8"
        });

        res.end(`
            <h1>Contact Page</h1>
            <p>This is the contact page of my Node.js application.</p>
        `);
    }

    // PAGE NOT FOUND
    else {
        res.writeHead(404, {
            "Content-Type": "text/plain; charset=utf-8"
        });

        res.end("Page not found");
    }

});

// SERVER PORT
const PORT = 8000;

server.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
