const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let answers = [];

app.post("/answer", (req, res) => {
  answers.push({ answer: req.body.answer, time: new Date() });
  console.log("💖 Proposal Response:", answers);
  res.send({ success: true });
});

app.get("/answers", (req, res) => {
  res.json(answers);
});

app.listen(3000, () => {
  console.log("🚀 Backend running on http://localhost:3000");
});
