// Import required modules
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 1800;

// MIME Types
const mimeType = {
  '.ico': 'image/x-icon',
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.json': 'application/json',
  '.css': 'text/css',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.wav': 'audio/wav',
  '.mp3': 'audio/mpeg',
  '.svg': 'image/svg+xml',
  '.pdf': 'application/pdf',
  '.doc': 'application/msword',
  '.eot': 'application/vnd.ms-fontobject',
  '.ttf': 'application/font-sfnt'
};

http.createServer((req, res) => {

  // Modern URL parsing
  const parsedUrl = new URL(req.url, `http://${req.headers.host}`);

  // If root URL → show file list from public folder
  if (parsedUrl.pathname === "/") {

    let filesLink = "<ul>";
    res.setHeader('Content-Type', 'text/html');

    const filesList = fs.readdirSync("./public");

    filesList.forEach(file => {
      if (fs.statSync("./public/" + file).isFile()) {
        filesLink += `<li><a href="/${file}">${file}</a></li>`;
      }
    });

    filesLink += "</ul>";
    res.end("<h1>List of Files:</h1>" + filesLink);
  }

  else {

    // Prevent directory traversal
    const sanitizePath = path
      .normalize(parsedUrl.pathname)
      .replace(/^(\.\.[\/\\])+/, '');

    // Restrict access to public folder only
    const pathname = path.join(__dirname, "public", sanitizePath);

    if (!fs.existsSync(pathname)) {
      res.statusCode = 404;
      res.end("File not found!");
    }
    else {

      fs.readFile(pathname, (err, data) => {

        if (err) {
          res.statusCode = 500;
          res.end("Error reading file.");
        }
        else {

          const ext = path.parse(pathname).ext;

          res.setHeader(
            'Content-Type',
            mimeType[ext] || 'text/plain'
          );

          res.end(data);
        }
      });
    }
  }

}).listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
