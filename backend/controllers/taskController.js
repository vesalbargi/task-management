const Task = require('../models/Task');
const TaskHistory = require('../models/TaskHistory');

// allowed task status flow
const allowedTransitions = {
  ToDo: ['InProgress'],
  InProgress: ['InQA'],
  InQA: ['Done', 'ToDo'],
  Done: [],
};

// get all tasks
const getTasks = async (req, res) => {
  try {
    const tasks = await Task.find().populate('createdBy', 'name email');

    res.json(tasks);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// create task
const createTask = async (req, res) => {
  try {
    const { title, description } = req.body;

    const task = await Task.create({
      title,
      description,
      status: 'ToDo',
      createdBy: req.user.id,
    });

    res.status(201).json(task);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// update task
const updateTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({
        message: 'Task not found',
      });
    }

    const oldStatus = task.status;
    const newStatus = req.body.status;

    // validate status change
    if (
      newStatus &&
      oldStatus !== newStatus &&
      !allowedTransitions[oldStatus].includes(newStatus)
    ) {
      return res.status(400).json({
        message: 'Invalid status change',
      });
    }

    // save history for title
    if (req.body.title && req.body.title !== task.title) {
      await TaskHistory.create({
        taskId: task._id,
        field: 'title',
        oldValue: task.title,
        newValue: req.body.title,
      });
    }

    // save history for description
    if (req.body.description && req.body.description !== task.description) {
      await TaskHistory.create({
        taskId: task._id,
        field: 'description',
        oldValue: task.description,
        newValue: req.body.description,
      });
    }

    // save history for status
    if (req.body.status && req.body.status !== task.status) {
      await TaskHistory.create({
        taskId: task._id,
        field: 'status',
        oldValue: task.status,
        newValue: req.body.status,
      });
    }

    task.title = req.body.title || task.title;
    task.description = req.body.description || task.description;
    task.status = req.body.status || task.status;

    const updatedTask = await task.save();

    res.json(updatedTask);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// delete task
const deleteTask = async (req, res) => {
  try {
    // only admin can delete
    if (req.user.role !== 'admin') {
      return res.status(403).json({
        message: 'Only admin can delete tasks',
      });
    }

    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({
        message: 'Task not found',
      });
    }

    await task.deleteOne();

    res.json({
      message: 'Task deleted',
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// task history
const getTaskHistory = async (req, res) => {
  try {
    const history = await TaskHistory.find({
      taskId: req.params.id,
    });

    res.json(history);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
  getTaskHistory,
};
