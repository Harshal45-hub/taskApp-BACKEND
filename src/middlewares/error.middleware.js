const { sendError } = require('../utils/apiResponse')

/**
 * Global error handler middleware — must be registered LAST in app.js
 * Catches any error passed via next(err).
 */
const errorHandler = (err, req, res, next) => {
  console.error(`[ERROR] ${err.stack || err.message}`)

  // Mongoose validation error
  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors).map((e) => e.message)
    return sendError(res, 422, 'Validation failed.', messages)
  }

  // Mongoose duplicate key error
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue)[0]
    return sendError(res, 409, `${field} already exists.`)
  }

  // Mongoose bad ObjectId
  if (err.name === 'CastError') {
    return sendError(res, 400, `Invalid value for field: ${err.path}`)
  }

  // JWT errors (caught here if not handled in auth middleware)
  if (err.name === 'JsonWebTokenError') {
    return sendError(res, 401, 'Invalid token.')
  }
  if (err.name === 'TokenExpiredError') {
    return sendError(res, 401, 'Token expired.')
  }

  // Default fallback
  const statusCode = err.statusCode || 500
  const message = err.message || 'Internal Server Error'
  return sendError(res, statusCode, message)
}

/**
 * 404 handler for unmatched routes — register BEFORE errorHandler in app.js
 */
const notFound = (req, res, next) => {
  return sendError(res, 404, `Route not found: ${req.originalUrl}`)
}

module.exports = { errorHandler, notFound }
