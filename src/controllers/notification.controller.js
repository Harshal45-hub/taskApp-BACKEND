const Notification = require('../models/notification.models')
const { sendSuccess, sendError } = require('../utils/apiResponse')

/**
 * GET /api/notifications
 * Get all notifications for the authenticated user
 * Query params: isRead, page, limit
 */
const getNotifications = async (req, res, next) => {
  try {
    const { isRead, page = 1, limit = 20 } = req.query
    const filter = { userId: req.user._id }

    if (isRead !== undefined) filter.isRead = isRead === 'true'

    const skip = (Number(page) - 1) * Number(limit)
    const total = await Notification.countDocuments(filter)

    const notifications = await Notification.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit))

    return sendSuccess(res, 200, 'Notifications fetched successfully.', {
      notifications,
      pagination: {
        total,
        page: Number(page),
        limit: Number(limit),
        pages: Math.ceil(total / Number(limit)),
      },
    })
  } catch (error) {
    next(error)
  }
}

/**
 * PATCH /api/notifications/:id/read
 * Mark a single notification as read
 */
const markAsRead = async (req, res, next) => {
  try {
    const notification = await Notification.findOne({
      _id: req.params.id,
      userId: req.user._id,
    })
    if (!notification) return sendError(res, 404, 'Notification not found.')

    notification.isRead = true
    await notification.save()

    return sendSuccess(res, 200, 'Notification marked as read.', { notification })
  } catch (error) {
    next(error)
  }
}

/**
 * PATCH /api/notifications/mark-all-read
 * Mark ALL unread notifications as read for the authenticated user
 */
const markAllAsRead = async (req, res, next) => {
  try {
    const now = new Date()
    await Notification.updateMany(
      { userId: req.user._id, isRead: false },
      { isRead: true, readAt: now }
    )

    return sendSuccess(res, 200, 'All notifications marked as read.')
  } catch (error) {
    next(error)
  }
}

/**
 * DELETE /api/notifications/:id
 * Delete a single notification
 */
const deleteNotification = async (req, res, next) => {
  try {
    const notification = await Notification.findOneAndDelete({
      _id: req.params.id,
      userId: req.user._id,
    })
    if (!notification) return sendError(res, 404, 'Notification not found.')

    return sendSuccess(res, 200, 'Notification deleted successfully.')
  } catch (error) {
    next(error)
  }
}

/**
 * DELETE /api/notifications
 * Delete all notifications for the authenticated user
 */
const clearAllNotifications = async (req, res, next) => {
  try {
    await Notification.deleteMany({ userId: req.user._id })
    return sendSuccess(res, 200, 'All notifications cleared.')
  } catch (error) {
    next(error)
  }
}

module.exports = {
  getNotifications,
  markAsRead,
  markAllAsRead,
  deleteNotification,
  clearAllNotifications,
}
