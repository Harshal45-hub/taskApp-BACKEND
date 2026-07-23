const Status = require('../models/status.models')
const { sendSuccess, sendError } = require('../utils/apiResponse')

/**
 * POST /api/statuses
 * Create a new status
 */
const createStatus = async (req, res, next) => {
  try {
    const { name, type, color } = req.body
    if (!name || !type) {
      return sendError(res, 400, 'Name and type are required.')
    }

    const status = await Status.create({ name, type, color })
    return sendSuccess(res, 201, 'Status created successfully.', { status })
  } catch (error) {
    next(error)
  }
}

/**
 * GET /api/statuses
 * Get all statuses
 */
const getStatuses = async (req, res, next) => {
  try {
    const statuses = await Status.find().sort({ createdAt: 1 })
    return sendSuccess(res, 200, 'Statuses fetched successfully.', { statuses })
  } catch (error) {
    next(error)
  }
}

/**
 * GET /api/statuses/:id
 * Get a single status by ID
 */
const getStatusById = async (req, res, next) => {
  try {
    const status = await Status.findById(req.params.id)
    if (!status) return sendError(res, 404, 'Status not found.')
    return sendSuccess(res, 200, 'Status fetched successfully.', { status })
  } catch (error) {
    next(error)
  }
}

/**
 * PATCH /api/statuses/:id
 * Update a status
 */
const updateStatus = async (req, res, next) => {
  try {
    const status = await Status.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    })
    if (!status) return sendError(res, 404, 'Status not found.')
    return sendSuccess(res, 200, 'Status updated successfully.', { status })
  } catch (error) {
    next(error)
  }
}

/**
 * DELETE /api/statuses/:id
 * Delete a status
 */
const deleteStatus = async (req, res, next) => {
  try {
    const status = await Status.findByIdAndDelete(req.params.id)
    if (!status) return sendError(res, 404, 'Status not found.')
    return sendSuccess(res, 200, 'Status deleted successfully.')
  } catch (error) {
    next(error)
  }
}

module.exports = { createStatus, getStatuses, getStatusById, updateStatus, deleteStatus }
