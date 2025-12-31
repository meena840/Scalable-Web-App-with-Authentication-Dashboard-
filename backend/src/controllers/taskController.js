import { validationResult } from "express-validator";
import Task from "../models/Task.js";

export const createTask = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const task = await Task.create({ ...req.body, user: req.user.id });
    return res.status(201).json({ task });
  } catch (err) {
    console.error("Create task error", err);
    return res.status(500).json({ message: "Server error" });
  }
};

export const getTasks = async (req, res) => {
  const { search, status } = req.query;
  const filter = { user: req.user.id };

  if (status) {
    filter.status = status;
  }

  if (search) {
    filter.$or = [
      { title: { $regex: search, $options: "i" } },
      { description: { $regex: search, $options: "i" } },
    ];
  }

  try {
    const tasks = await Task.find(filter).sort({ createdAt: -1 });
    return res.json({ tasks });
  } catch (err) {
    console.error("Get tasks error", err);
    return res.status(500).json({ message: "Server error" });
  }
};

export const getTask = async (req, res) => {
  try {
    const task = await Task.findOne({ _id: req.params.id, user: req.user.id });
    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }
    return res.json({ task });
  } catch (err) {
    console.error("Get task error", err);
    return res.status(500).json({ message: "Server error" });
  }
};

export const updateTask = async (req, res) => {
  try {
    const updated = await Task.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id },
      req.body,
      { new: true, runValidators: true }
    );
    if (!updated) {
      return res.status(404).json({ message: "Task not found" });
    }
    return res.json({ task: updated });
  } catch (err) {
    console.error("Update task error", err);
    return res.status(500).json({ message: "Server error" });
  }
};

export const deleteTask = async (req, res) => {
  try {
    const deleted = await Task.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id,
    });
    if (!deleted) {
      return res.status(404).json({ message: "Task not found" });
    }
    return res.json({ message: "Task deleted" });
  } catch (err) {
    console.error("Delete task error", err);
    return res.status(500).json({ message: "Server error" });
  }
};
