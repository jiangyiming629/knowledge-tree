const http = require("http");
const fs = require("fs");
const path = require("path");

const host = process.env.HOST || "0.0.0.0";
const port = Number(process.env.PORT || 8788);
const rootDir = __dirname;

const mimeByExt = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
};

function safePathFromUrl(urlPath) {
  const cleanPath = decodeURIComponent((urlPath || "/").split("?")[0]);
  if (cleanPath === "/" || cleanPath === "/index.html") {
    return path.join(rootDir, "knowledge-tree.html");
  }
  const localPath = path.normalize(path.join(rootDir, cleanPath));
  if (!localPath.startsWith(rootDir)) {
    return null;
  }
  return localPath;
}

const server = http.createServer((req, res) => {
  const targetPath = safePathFromUrl(req.url);
  if (!targetPath) {
    res.writeHead(403, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Forbidden");
    return;
  }

  fs.readFile(targetPath, (err, data) => {
    if (err) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Not Found");
      return;
    }
    const ext = path.extname(targetPath).toLowerCase();
    res.writeHead(200, { "Content-Type": mimeByExt[ext] || "application/octet-stream" });
    res.end(data);
  });
});

server.listen(port, host, () => {
  console.log(`knowledge-tree running at http://${host}:${port}`);
});
