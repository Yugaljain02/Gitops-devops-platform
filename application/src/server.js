const express = require("express");
const client = require("prom-client");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Prometheus default metrics
client.collectDefaultMetrics();

// Health check
app.get("/health", (req, res) => {
  res.status(200).json({
    status: "healthy",
    service: "devops-demo-app",
  });
});

// Users API
app.get("/users", (req, res) => {
  res.json([
    { id: 1, name: "Yugal" },
    { id: 2, name: "DevOps User" },
  ]);
});

// Orders API
app.get("/orders", (req, res) => {
  res.json([
    { id: 101, product: "Laptop", status: "completed" },
    { id: 102, product: "Keyboard", status: "processing" },
  ]);
});

// Prometheus metrics
app.get("/metrics", async (req, res) => {
  res.set("Content-Type", client.register.contentType);
  res.end(await client.register.metrics());
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});