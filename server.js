const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = process.env.PORT || 3000;
const ROOT_DIR = __dirname;

const MIME_TYPES = {
    ".html": "text/html; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".js": "application/javascript; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".svg": "image/svg+xml",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".gif": "image/gif",
    ".ico": "image/x-icon",
    ".txt": "text/plain; charset=utf-8"
};

const server = http.createServer((req, res) => {
    // Add CORS headers for smooth local development
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");

    if (req.method === "OPTIONS") {
        res.writeHead(204);
        res.end();
        return;
    }

    // Sanitize URL path
    let reqUrl = decodeURI(req.url.split("?")[0]);
    if (reqUrl === "/") reqUrl = "/index.html";

    const safePath = path.normalize(reqUrl).replace(/^(\.\.[\/\\])+/, "");
    let filePath = path.join(ROOT_DIR, safePath);

    fs.stat(filePath, (err, stats) => {
        if (err) {
            res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
            res.end(`<h1>404 Not Found</h1><p>The file <code>${reqUrl}</code> was not found on this server.</p>`);
            return;
        }

        if (stats.isDirectory()) {
            filePath = path.join(filePath, "index.html");
        }

        fs.readFile(filePath, (readErr, content) => {
            if (readErr) {
                res.writeHead(500, { "Content-Type": "text/html; charset=utf-8" });
                res.end(`<h1>500 Internal Server Error</h1><p>${readErr.message}</p>`);
                return;
            }

            const ext = path.extname(filePath).toLowerCase();
            const contentType = MIME_TYPES[ext] || "application/octet-stream";

            res.writeHead(200, { "Content-Type": contentType });
            res.end(content);
        });
    });
});

server.listen(PORT, "0.0.0.0", () => {
    console.log(`=======================================================`);
    console.log(`🚀 Cognifyz Frontend Server is running!`);
    console.log(`🔗 Local URL:  http://localhost:${PORT}`);
    console.log(`📁 Directory:  ${ROOT_DIR}`);
    console.log(`=======================================================`);
});
