const express = require('express')
const router = express.Router({ mergeParams: true }) // mergeParams to access :taskId from parent router
const {
  createReminder,
  getRemindersByTask,
  getAllReminders,
  updateReminder,
  deleteReminder,
} = require('../controllers/taskReminder.controller')
const { protect } = require('../middlewares/auth.middleware')

router.use(protect)

// Nested under /api/tasks/:taskId/reminders
router.route('/')
  .post(createReminder)
  .get(getRemindersByTask)

// Top-level /api/reminders (standalone — mounted separately in app.js)
router.get('/all', getAllReminders)

// /api/reminders/:id or /api/tasks/:taskId/reminders/:id
router.route('/:id')
  .patch(updateReminder)
  .delete(deleteReminder)

module.exports = router
