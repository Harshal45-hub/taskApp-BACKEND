const TaskReminder = require('../models/taskReminder.models')
const Task = require('../models/task.models')
const { sendSuccess, sendError } = require('../utils/apiResponse')

/**
 * POST /api/tasks/:taskId/reminders
 * Create a reminder for a specific task
 */
const createReminder = async (req, res, next) => {
  try {
    const { reminderAt } = req.body

    if (!reminderAt) {
      return sendError(res, 400, 'reminderAt date/time is required.')
    }

    // Verify the task belongs to the authenticated user
    const task = await Task.findOne({ _id: req.params.taskId, userId: req.user._id })
    if (!task) return sendError(res, 404, 'Task not found.')

    const reminder = await TaskReminder.create({
      taskId: req.params.taskId,
      userId: req.user._id,
      reminderAt: new Date(reminderAt),
    })

    return sendSuccess(res, 201, 'Reminder created successfully.', { reminder })
  } catch (error) {
    next(error)
  }
}

/**
 * GET /api/tasks/:taskId/reminders
 * Get all reminders for a specific task
 */
const getRemindersByTask = async (req, res, next) => {
  try {
    const task = await Task.findOne({ _id: req.params.taskId, userId: req.user._id })
    if (!task) return sendError(res, 404, 'Task not found.')

    const reminders = await TaskReminder.find({ taskId: req.params.taskId, userId: req.user._id })
      .sort({ reminderAt: 1 })

    return sendSuccess(res, 200, 'Reminders fetched successfully.', { reminders })
  } catch (error) {
    next(error)
  }
}

/**
 * GET /api/reminders
 * Get all reminders for the authenticated user
 */
const getAllReminders = async (req, res, next) => {
  try {
    const { isSent, page = 1, limit = 20 } = req.query
    const filter = { userId: req.user._id }

    if (isSent !== undefined) filter.isSent = isSent === 'true'

    const skip = (Number(page) - 1) * Number(limit)
    const total = await TaskReminder.countDocuments(filter)

    const reminders = await TaskReminder.find(filter)
      .populate('taskId', 'title dueDate isCompleted')
      .sort({ reminderAt: 1 })
      .skip(skip)
      .limit(Number(limit))

    return sendSuccess(res, 200, 'Reminders fetched successfully.', {
      reminders,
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
 * PATCH /api/reminders/:id
 * Update a reminder's reminderAt time
 */
const updateReminder = async (req, res, next) => {
  try {
    const { reminderAt } = req.body
    const reminder = await TaskReminder.findOne({ _id: req.params.id, userId: req.user._id })
    if (!reminder) return sendError(res, 404, 'Reminder not found.')

    if (reminderAt) reminder.reminderAt = new Date(reminderAt)
    await reminder.save()

    return sendSuccess(res, 200, 'Reminder updated successfully.', { reminder })
  } catch (error) {
    next(error)
  }
}

/**
 * DELETE /api/reminders/:id
 * Delete a reminder
 */
const deleteReminder = async (req, res, next) => {
  try {
    const reminder = await TaskReminder.findOneAndDelete({
      _id: req.params.id,
      userId: req.user._id,
    })
    if (!reminder) return sendError(res, 404, 'Reminder not found.')

    return sendSuccess(res, 200, 'Reminder deleted successfully.')
  } catch (error) {
    next(error)
  }
}

module.exports = { createReminder, getRemindersByTask, getAllReminders, updateReminder, deleteReminder }
