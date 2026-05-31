const express = require('express');

const {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
  getTaskHistory,
} = require('../controllers/taskController');

const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', authMiddleware, getTasks);

router.post('/', authMiddleware, createTask);

router.put('/:id', authMiddleware, updateTask);

router.delete('/:id', authMiddleware, deleteTask);

router.get('/history/:id', authMiddleware, getTaskHistory);

module.exports = router;
