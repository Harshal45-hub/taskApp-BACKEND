const express = require('express')
const router = express.Router()
const {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
  toggleComplete,
} = require('../controllers/task.controller')
const { protect } = require('../middlewares/auth.middleware')

// All task routes are protected
router.use(protect)

router.route('/')
  .post(createTask)
  .get(getTasks)

router.route('/:id')
  .get(getTaskById)
  .patch(updateTask)
  .delete(deleteTask)

router.patch('/:id/toggle-complete', toggleComplete)

module.exports = router
