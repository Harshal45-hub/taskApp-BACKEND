const multer = require('multer')
const { sendError } = require('../utils/apiResponse')

// Store file in memory so we can pass the buffer to ImageKit
const storage = multer.memoryStorage()

const fileFilter = (req, file, cb) => {
  const allowedMimeTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp']
  if (allowedMimeTypes.includes(file.mimetype)) {
    cb(null, true)
  } else {
    cb(new Error('Only JPEG, JPG, PNG, and WEBP images are allowed.'), false)
  }
}

const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5 MB max
  },
})

/**
 * Error handler specifically for multer errors — keeps multer errors in
 * the standard API response shape instead of the default Express error format.
 */
const handleMulterError = (err, req, res, next) => {
  if (!err) {
    return next()
  }
  if (err instanceof multer.MulterError) {
    if (err.code === 'LIMIT_FILE_SIZE') {
      return sendError(res, 400, 'File too large. Maximum size allowed is 5MB.')
    }
    return sendError(res, 400, `Upload error: ${err.message}`)
  }
  return sendError(res, 400, err.message)
}

module.exports = { upload, handleMulterError }
