const User = require('../models/user.models')
const { sendSuccess, sendError } = require('../utils/apiResponse')
const { uploadToImageKit } = require('../services/imagekit.service')

/**
 * GET /api/auth/me
 * Returns the currently authenticated user's MongoDB profile.
 * The user is already attached to req.user by the protect middleware.
 */
const getMe = async (req, res, next) => {
  try {
    return sendSuccess(res, 200, 'User profile fetched.', { user: req.user })
  } catch (error) {
    next(error)
  }
}

/**
 * PATCH /api/auth/update-profile
 * Update the authenticated user's name and/or profile image.
 * Password changes are handled by Firebase on the client side.
 */
const updateProfile = async (req, res, next) => {
  try {
    const { name } = req.body
    const user = req.user

    if (name) user.name = name

    // Handle profile image upload via ImageKit (file comes from multer memoryStorage)
    if (req.file) {
      const uploadResult = await uploadToImageKit(
        req.file.buffer,
        `profile_${user._id}_${Date.now()}`,
        '/taskapp/profiles'
      )
      user.profileImage = uploadResult.url
    }

    await user.save()
    return sendSuccess(res, 200, 'Profile updated successfully.', { user })
  } catch (error) {
    next(error)
  }
}

/**
 * PATCH /api/auth/last-login
 * Update the lastLoginAt timestamp — called from the client after a successful Firebase sign-in.
 */
const updateLastLogin = async (req, res, next) => {
  try {
    req.user.lastLoginAt = new Date()
    await req.user.save({ validateBeforeSave: false })
    return sendSuccess(res, 200, 'Last login updated.', { lastLoginAt: req.user.lastLoginAt })
  } catch (error) {
    next(error)
  }
}

module.exports = { getMe, updateProfile, updateLastLogin }
