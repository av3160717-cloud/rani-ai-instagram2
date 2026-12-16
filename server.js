const http = require("http");

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "application/json");

  if (req.url === "/health") {
    res.writeHead(200);
    res.end(JSON.stringify({
      status: "online",
      assistant: "Rani AI"
    }));
    return;
  }

  res.writeHead(200);
  res.end(JSON.stringify({
    message: "Rani AI Server is running!"
  }));
});

const PORT = process.env.PORT || 3000;

server.listen(PORT, "0.0.0.0", () => {
  console.log("Rani AI Server Started");
});
