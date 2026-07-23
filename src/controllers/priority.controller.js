const Priority = require('../models/priority.models')
const { sendSuccess, sendError } = require('../utils/apiResponse')

/**
 * POST /api/priorities
 * Create a new priority
 */
const createPriority = async (req, res, next) => {
  try {
    const { name, level, color } = req.body
    if (!name || !level) {
      return sendError(res, 400, 'Name and level are required.')
    }

    const priority = await Priority.create({ name, level, color })
    return sendSuccess(res, 201, 'Priority created successfully.', { priority })
  } catch (error) {
    next(error)
  }
}

/**
 * GET /api/priorities
 * Get all priorities sorted by level
 */
const getPriorities = async (req, res, next) => {
  try {
    let priorities = await Priority.find().sort({ level: 1 })

    // Auto-seed default priorities if database is empty
    if (priorities.length === 0) {
      priorities = await Priority.insertMany([
        { name: 'Low', level: 1, color: '#4CAF50' },
        { name: 'Medium', level: 2, color: '#FF9800' },
        { name: 'High', level: 3, color: '#F44336' },
      ])
    }

    return sendSuccess(res, 200, 'Priorities fetched successfully.', { priorities })
  } catch (error) {
    next(error)
  }
}

/**
 * GET /api/priorities/:id
 * Get a single priority by ID
 */
const getPriorityById = async (req, res, next) => {
  try {
    const priority = await Priority.findById(req.params.id)
    if (!priority) return sendError(res, 404, 'Priority not found.')
    return sendSuccess(res, 200, 'Priority fetched successfully.', { priority })
  } catch (error) {
    next(error)
  }
}

/**
 * PATCH /api/priorities/:id
 * Update a priority
 */
const updatePriority = async (req, res, next) => {
  try {
    const priority = await Priority.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    })
    if (!priority) return sendError(res, 404, 'Priority not found.')
    return sendSuccess(res, 200, 'Priority updated successfully.', { priority })
  } catch (error) {
    next(error)
  }
}

/**
 * DELETE /api/priorities/:id
 * Delete a priority
 */
const deletePriority = async (req, res, next) => {
  try {
    const priority = await Priority.findByIdAndDelete(req.params.id)
    if (!priority) return sendError(res, 404, 'Priority not found.')
    return sendSuccess(res, 200, 'Priority deleted successfully.')
  } catch (error) {
    next(error)
  }
}

module.exports = { createPriority, getPriorities, getPriorityById, updatePriority, deletePriority }
