const http = require("http");
const fs = require("fs");
const path = require("path");

const server = http.createServer((req, res) => {

  let filePath = "./index.html";

  if (req.url === "/about") filePath = "./about.html";
  else if (req.url === "/contact") filePath = "./contact.html";
  else if (req.url === "/gallery") filePath = "./gallery.html";
  else if (req.url.startsWith("/css")) filePath = "." + req.url;
  else if (req.url.startsWith("/images")) filePath = "." + req.url;

  const ext = path.extname(filePath);

  let contentType = "text/html";
  if (ext === ".css") contentType = "text/css";
  if (ext === ".jpg" || ext === ".jpeg") contentType = "image/jpeg";
  if (ext === ".png") contentType = "image/png";

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404);
      res.end("Page not found");
    } else {
      res.writeHead(200, { "Content-Type": contentType });
      res.end(data);
    }
  });
});

server.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
