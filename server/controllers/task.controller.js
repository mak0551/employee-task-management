import * as taskService from "../services/task.service.js";

export const createTask = async (req, res) => {
  try {
    const data = {
      ...req.body,
      attachment: req.file ? req.file.filename : null,
    };

    const task = await taskService.createTask(data, req.user.id);

    res.status(201).json({
      success: true,
      task,
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      message: err.message,
    });
  }
};

export const getTasks = async (req, res) => {
  try {
    const tasks = await taskService.getTasks(req.user);

    res.json({
      success: true,
      tasks,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

export const getTaskById = async (req, res) => {
  try {
    const task = await taskService.getTaskById(req.params.id, req.user);

    res.json({
      success: true,
      task,
    });
  } catch (err) {
    res.status(404).json({
      success: false,
      message: err.message,
    });
  }
};

export const updateTask = async (req, res) => {
  try {
    const data = {
      ...req.body,
    };

    if (req.file) {
      data.attachment = req.file.filename;
    }

    const task = await taskService.updateTask(req.params.id, data, req.user);

    res.json({
      success: true,
      task,
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      message: err.message,
    });
  }
};

export const updateTaskStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const task = await taskService.updateTaskStatusService(req.params.id, status);

    return res.status(200).json({
      success: true,
      message: "Task status updated successfully.",
      task,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to update task status.",
    });
  }
};

export const deleteTask = async (req, res) => {
  try {
    await taskService.deleteTask(req.params.id);

    res.json({
      success: true,
      message: "Task deleted successfully.",
    });
  } catch (err) {
    res.status(404).json({
      success: false,
      message: err.message,
    });
  }
};
