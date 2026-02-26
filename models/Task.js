const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
  name: String,
  email: String,
  taskTitle: String,
  dueDate: Date,
  timezone: String,
  leadTimes: [Number], // e.g. [7,3,1]
  remindersSent: { type: [Number], default: [] },
  completed: { type: Boolean, default: false },
  replied: { type: Boolean, default: false }
});

module.exports = mongoose.model("Task", taskSchema);