
const http = require("http");

// Create an HTTP server
const server = http.createServer((req, res) => {

    // Set response header
    res.writeHead(200, { "Content-Type": "text/html" });

    // Send response according to the URL
    if (req.url === "/") {
        res.end("<h1>Welcome to Node.js HTTP Server! Manish this side </h1>");
    }
    else if (req.url === "/about") {
        res.end("<h1>This is the About Page.</h1>");
    }
    else {
        res.writeHead(404, { "Content-Type": "text/html" });
        res.end("<h1>404 - Page Not Found</h1>");
    }
});

// Start server on port 3000
server.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});
