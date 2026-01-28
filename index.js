const express = require("express");
const app = express();

const PORT = 3000;

// Branch name (will be different per branch)
const BRANCH = "staging";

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
