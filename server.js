// Import required modules
const http = require("http");
const url = require("url");
const fs = require("fs");
const path = require("path");

// Create server
const server = http.createServer((req, res) => {

    // Parse URL
    const parsedUrl = url.parse(req.url);
    let pathname = parsedUrl.pathname;

    console.log("Requested URL:", pathname);

    // If root, load index.html
    if (pathname === "/") {
        pathname = "/index.html";
    }

    // Create full file path
    const filePath = path.join(__dirname, "public", pathname);

    // Get file extension
    const ext = path.extname(filePath);

    // Set content type
    let contentType = "text/html";

    switch (ext) {
        case ".css":
            contentType = "text/css";
            break;
        case ".js":
            contentType = "text/javascript";
            break;
        case ".json":
            contentType = "application/json";
            break;
        case ".png":
            contentType = "image/png";
            break;
        case ".jpg":
            contentType = "image/jpg";
            break;
    }

    // Read file
    fs.readFile(filePath, (err, data) => {
        if (err) {
            // File not found
            res.writeHead(404, { "Content-Type": "text/html" });
            res.end("<h1>404 - Page Not Found</h1>");
        } else {
            // Success
            res.writeHead(200, { "Content-Type": contentType });
            res.end(data);
        }
    });

});

// Start server
const PORT = 3000;
server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
