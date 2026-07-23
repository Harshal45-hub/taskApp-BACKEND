const Task = require('../models/task.models')
const { sendSuccess, sendError } = require('../utils/apiResponse')

/**
 * POST /api/tasks
 * Create a new task for the authenticated user
 */
const createTask = async (req, res, next) => {
  try {
    const { title, description, dueDate, priority, status } = req.body

    if (!title) {
      return sendError(res, 400, 'Task title is required.')
    }

    const task = await Task.create({
      userId: req.user._id,
      title,
      description,
      dueDate: dueDate || null,
      priority: priority || null,
      status: status || null,
    })

    const populated = await task.populate(['priority', 'status'])
    return sendSuccess(res, 201, 'Task created successfully.', { task: populated })
  } catch (error) {
    next(error)
  }
}

/**
 * GET /api/tasks
 * Get all tasks for the authenticated user with optional filters
 * Query params: isCompleted, priority, status, dueDateFrom, dueDateTo, page, limit
 */
const getTasks = async (req, res, next) => {
  try {
    const { isCompleted, priority, status, dueDateFrom, dueDateTo, page = 1, limit = 20 } = req.query

    const filter = { userId: req.user._id }

    if (isCompleted !== undefined) filter.isCompleted = isCompleted === 'true'
    if (priority) filter.priority = priority
    if (status) filter.status = status
    if (dueDateFrom || dueDateTo) {
      filter.dueDate = {}
      if (dueDateFrom) filter.dueDate.$gte = new Date(dueDateFrom)
      if (dueDateTo) filter.dueDate.$lte = new Date(dueDateTo)
    }

    const skip = (Number(page) - 1) * Number(limit)
    const total = await Task.countDocuments(filter)

    const tasks = await Task.find(filter)
      .populate('priority')
      .populate('status')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit))

    return sendSuccess(res, 200, 'Tasks fetched successfully.', {
      tasks,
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
 * GET /api/tasks/:id
 * Get a single task by ID (must belong to authenticated user)
 */
const getTaskById = async (req, res, next) => {
  try {
    const task = await Task.findOne({ _id: req.params.id, userId: req.user._id })
      .populate('priority')
      .populate('status')

    if (!task) return sendError(res, 404, 'Task not found.')

    return sendSuccess(res, 200, 'Task fetched successfully.', { task })
  } catch (error) {
    next(error)
  }
}

/**
 * PATCH /api/tasks/:id
 * Update a task (partial update)
 */
const updateTask = async (req, res, next) => {
  try {
    const { title, description, dueDate, priority, status, isCompleted } = req.body

    const task = await Task.findOne({ _id: req.params.id, userId: req.user._id })
    if (!task) return sendError(res, 404, 'Task not found.')

    if (title !== undefined) task.title = title
    if (description !== undefined) task.description = description
    if (dueDate !== undefined) task.dueDate = dueDate
    if (priority !== undefined) task.priority = priority
    if (status !== undefined) task.status = status
    if (isCompleted !== undefined) task.isCompleted = isCompleted

    await task.save()
    const populated = await task.populate(['priority', 'status'])

    return sendSuccess(res, 200, 'Task updated successfully.', { task: populated })
  } catch (error) {
    next(error)
  }
}

/**
 * DELETE /api/tasks/:id
 * Delete a task
 */
const deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findOneAndDelete({ _id: req.params.id, userId: req.user._id })
    if (!task) return sendError(res, 404, 'Task not found.')

    return sendSuccess(res, 200, 'Task deleted successfully.')
  } catch (error) {
    next(error)
  }
}

/**
 * PATCH /api/tasks/:id/toggle-complete
 * Toggle the isCompleted status of a task
 */
const toggleComplete = async (req, res, next) => {
  try {
    const task = await Task.findOne({ _id: req.params.id, userId: req.user._id })
    if (!task) return sendError(res, 404, 'Task not found.')

    task.isCompleted = !task.isCompleted
    await task.save()

    return sendSuccess(res, 200, `Task marked as ${task.isCompleted ? 'completed' : 'incomplete'}.`, { task })
  } catch (error) {
    next(error)
  }
}

module.exports = { createTask, getTasks, getTaskById, updateTask, deleteTask, toggleComplete }
