const express = require("express");
const app = express();

const PORT = 3000;

// Branch name (will be different per branch)
const BRANCH = "main"; // we will change this in staging branch later

app.get("/", (req, res) => {
  res.send(`Hello from ${BRANCH} branch`);
});

app.get("/health", (req, res) => {
  res.json({ status: "OK" });
});

app.get("/version", (req, res) => {
  res.json({ branch: BRANCH });
});

app.listen(PORT, () => {
  console.log(`App running on port ${PORT}`);
});
