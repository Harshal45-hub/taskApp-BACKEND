const express = require('express')
const router = express.Router()
const { getMe, updateProfile, updateLastLogin } = require('../controllers/auth.controller')
const { protect } = require('../middlewares/auth.middleware')
const { upload, handleMulterError } = require('../middlewares/upload.middleware')

// All auth routes require a valid Firebase ID token
router.use(protect)

// GET  /api/auth/me              — fetch the current user's MongoDB profile
router.get('/me', getMe)

// PATCH /api/auth/update-profile — update name / profile image
router.patch(
  '/update-profile',
  upload.single('profileImage'),
  handleMulterError,
  updateProfile
)

// PATCH /api/auth/last-login     — record the lastLoginAt timestamp
router.patch('/last-login', updateLastLogin)

module.exports = router
