const express = require('express')
const router = express.Router()
const {
  getNotifications,
  markAsRead,
  markAllAsRead,
  deleteNotification,
  clearAllNotifications,
} = require('../controllers/notification.controller')
const { protect } = require('../middlewares/auth.middleware')

// All notification routes require authentication
router.use(protect)

router.route('/')
  .get(getNotifications)
  .delete(clearAllNotifications)

// Mark all as read — must be BEFORE /:id routes to avoid conflict
router.patch('/mark-all-read', markAllAsRead)

router.patch('/:id/read', markAsRead)
router.delete('/:id', deleteNotification)

module.exports = router
