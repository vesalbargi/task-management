const express = require('express');

const {
  getUsers,
  createUser,
  deleteUser,
} = require('../controllers/userController');

const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// admin only middleware
const adminOnly = (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({
      message: 'Admin only',
    });
  }

  next();
};

router.get('/', authMiddleware, adminOnly, getUsers);

router.post('/', authMiddleware, adminOnly, createUser);

router.delete('/:id', authMiddleware, adminOnly, deleteUser);

module.exports = router;
