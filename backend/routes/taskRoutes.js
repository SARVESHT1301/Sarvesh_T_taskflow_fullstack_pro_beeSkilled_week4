const express = require("express");
const router = express.Router();
const Task = require("../models/Task");
const authMiddleware = require("../middleware/authMiddleware");

// Create Task
router.post("/add", authMiddleware, async (req, res) => {
  try {
    const { title, description, priority, dueDate, category, image } = req.body;

    if (!title) {
      return res.status(400).json({ error: "Title is required" });
    }

    const task = await Task.create({
      title,
      description,
      priority,
      dueDate,
      category,
      image,
      createdBy: req.user.id,
    });

    res.status(201).json({ message: "Task created", task });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all tasks for user
router.get("/all", authMiddleware, async (req, res) => {
  try {
    let query = { createdBy: req.user.id };

    if (req.user.role === "admin") {
      query = {};
    }

    const tasks = await Task.find(query).populate("createdBy", "name email");
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update Task
router.put("/update/:id", authMiddleware, async (req, res) => {
  try {
    const { title, description, status, priority, dueDate, category, image } = req.body;

    const task = await Task.findById(req.params.id);
    if (!task) {
      return res.status(404).json({ error: "Task not found" });
    }

    if (req.user.role !== "admin" && task.createdBy.toString() !== req.user.id) {
      return res.status(403).json({ error: "Not authorized to update this task" });
    }

    task.title = title ?? task.title;
    task.description = description ?? task.description;
    task.status = status ?? task.status;
    task.priority = priority ?? task.priority;
    task.dueDate = dueDate ?? task.dueDate;
    task.category = category ?? task.category;
    task.image = image ?? task.image;

    await task.save();

    res.json({ message: "Task updated", task });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete Task
router.delete("/delete/:id", authMiddleware, async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ error: "Task not found" });
    }

    if (req.user.role !== "admin" && task.createdBy.toString() !== req.user.id) {
      return res.status(403).json({ error: "Not authorized to delete this task" });
    }

    await Task.findByIdAndDelete(req.params.id);
    res.json({ message: "Task deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
