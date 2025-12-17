const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  description: {
    type: String,
    trim: true,
  },
  status: {
    type: String,
    enum: ["active", "completed", "failed", ],
    default: "active",
  },
  assignTo: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User", // linking task to a user
    required: true,
  },
  dueDate: {
    type: Date,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  }
});

module.exports = mongoose.model("Task", taskSchema);
