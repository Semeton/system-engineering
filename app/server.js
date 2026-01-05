const http = require("node:http");
const fs = require("node:fs");

const server = http.createServer((req, res) => {
  if (req.url === "/cpu") {
    let sum = 0;
    for (let i = 0; i < 1e9; i++) sum += i;
    return res.end(`CPU done: ${sum}`);
  }

  if (req.url === "/io") {
    fs.readFile("/etc/hosts", "utf8", (err, data) => {
      if (err) return res.writeHead(500).end("IO error");
      res.end(data);
    });
    return;
  }

  res.end("OK");
});

server.listen(8080, () => {
  console.log("Server listening on 8080, PID:", process.pid);
});

/* SIGNAL HANDLING */
process.on("SIGTERM", () => {
  console.log("SIGTERM received. Shutting down...");
  server.close(() => {
    console.log("HTTP server closed.");
    process.exit(0);
  });

  // Safety net
  setTimeout(() => {
    console.error("Forced shutdown");
    process.exit(1);
  }, 8000);
});
