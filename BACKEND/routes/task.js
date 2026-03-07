const express = require("express");
const Task = require("../models/Task");

const router = express.Router();

// CREATE TASK
router.post("/create", async (req, res) => {
  try {
    const {
      title,
      description,
      assignedTo,
      dueDate,
      leadId,
      leadName, // ✅ added
      priority,
      status
    } = req.body;

    const newTask = new Task({
      title,
      description,
      assignedTo,
      dueDate,
      leadId: leadId || null,
      leadName: leadName || "", // ✅ added
      priority: (priority || "medium").toLowerCase(),
      status: (status || "pending").toLowerCase()
    });

    await newTask.save();

    res.status(201).json({
      message: "Task created successfully",
      task: newTask
    });
  } catch (error) {
    console.error("CREATE TASK ERROR:", error);
    res.status(500).json({ message: "Failed to create task" });
  }
});

// GET TASKS
router.get("/", async (req, res) => {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 });
    res.status(200).json(tasks);
  } catch (error) {
    console.error("GET TASKS ERROR:", error);
    res.status(500).json({ message: "Failed to fetch tasks" });
  }
});

// COMPLETE TASK
router.put("/:id/complete", async (req, res) => {
  try {
    const updatedTask = await Task.findByIdAndUpdate(
      req.params.id,
      { status: "completed" },
      { new: true }
    );

    if (!updatedTask) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.status(200).json({
      message: "Task completed successfully",
      task: updatedTask
    });
  } catch (error) {
    console.error("COMPLETE TASK ERROR:", error);
    res.status(500).json({ message: "Failed to complete task" });
  }
});

module.exports = router;

