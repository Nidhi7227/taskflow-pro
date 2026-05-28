const express = require("express");

const router = express.Router();

const Task = require("../models/Task");

const authMiddleware = require("../middleware/authMiddleware");

router.get("/", authMiddleware, async (req, res) => {

  const tasks = await Task.find({
    createdBy: req.user.id
  });

  res.json(tasks);

});

router.post("/", authMiddleware, async (req, res) => {

  const task = new Task({
    ...req.body,
    createdBy: req.user.id
  });

  await task.save();

  res.json(task);

});

router.put("/:id", authMiddleware, async (req, res) => {

  const updatedTask = await Task.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  res.json(updatedTask);

});

router.delete("/:id", authMiddleware, async (req, res) => {

  await Task.findByIdAndDelete(req.params.id);

  res.json({
    message: "Task Deleted"
  });

});

module.exports = router;