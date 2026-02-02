const http = require("http");

const port = process.env.PORT || 3000;

http.createServer((req, res) => {
  res.end("Hello from Azure DevOps CI/CD Node App");
}).listen(port);

console.log("App running on port", port);
