require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const Task = require("./models/Task");

require("./scheduler"); // Start cron job

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

/* Add Task */
app.post("/add-task", async (req, res) => {
  try {
    const task = new Task(req.body);
    await task.save();
    res.json({ message: "Task added successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* Stop-on-reply webhook */
app.post("/webhook/reply", async (req, res) => {
  const { email, message } = req.body;

  if (message && message.toLowerCase().includes("done")) {
    await Task.updateMany({ email }, { replied: true });
  }

  res.sendStatus(200);
});

app.listen(5000, () =>
  console.log("Server running on http://localhost:5000")
);

module.exports = app;