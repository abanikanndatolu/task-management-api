const express = require('express');
const {
  getAllTasks,
  getTask,
  createTask,
  updateTask,
  deleteTask,
  getTaskStats
} = require('../controllers/taskController');
const { protect } = require('../middleware/auth');
const {
  validateCreateTask,
  validateUpdateTask
} = require('../middleware/validation');

const router = express.Router();

// All routes are protected
router.use(protect);

// Task statistics route
router.get('/stats', getTaskStats);

// CRUD routes
router
  .route('/')
  .get(getAllTasks)
  .post(validateCreateTask, createTask);

router
  .route('/:id')
  .get(getTask)
  .patch(validateUpdateTask, updateTask)
  .delete(deleteTask);

module.exports = router;

