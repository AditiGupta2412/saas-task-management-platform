const express = require('express');
const { getTasks, createTask, updateTask, deleteTask, getAnalytics } = require('../controllers/taskController');
const { protect, admin } = require('../middleware/authMiddleware');
const router = express.Router();

router.route('/').get(protect, getTasks).post(protect, admin, createTask);
router.route('/analytics').get(protect, getAnalytics);
router.route('/:id').put(protect, updateTask).delete(protect, admin, deleteTask);

module.exports = router;
