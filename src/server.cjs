const express = require("express");
const path = require("path");
const https = require("https");
const http = require("http");
const fs = require("fs");

const app = express();
const port = process.env.PORT || 4039;

// Serve static files from dist directory
app.use(express.static(path.join(__dirname, "../dist")));

// Catch all handler - send back index.html
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "../dist", "index.html"));
});

// Try HTTPS first, fallback to HTTP
try {
  const httpsOptions = {
    key: fs.readFileSync("/home/jenkins/SSL/ss.key"),
    cert: fs.readFileSync("/home/jenkins/SSL/ss.crt"),
  };

  https
    .createServer(httpsOptions, app)
    .listen(port, () =>
      console.info(`Frontend Server Is Listening On HTTPS port ${port}`)
    );
} catch (err) {
  console.error("Failed to start HTTPS server: ", err.message);
  console.warn("Falling back to HTTP server");
  http
    .createServer(app)
    .listen(port, () =>
      console.info(`Frontend Server Is Listening On HTTP port ${port}`)
    );
  console.info("Frontend Is Running On HTTP");
}