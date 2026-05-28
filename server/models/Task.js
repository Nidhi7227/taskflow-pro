const mongoose = require("mongoose");

const TaskSchema = new mongoose.Schema({

  title: String,

  description: String,

  priority: String,

  status: {
    type: String,
    default: "Pending"
  },

  dueDate: String,

  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  }

}, {
  timestamps: true
});

module.exports = mongoose.model("Task", TaskSchema);