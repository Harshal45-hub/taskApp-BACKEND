const { auth } = require('../config/firebase.config')
const User = require('../models/user.models')
const { sendError } = require('../utils/apiResponse')

/**
 * protect — Firebase token verification middleware.
 *
 * Flow:
 *  1. Extract Bearer token from Authorization header
 *  2. Verify token with Firebase Admin SDK
 *  3. Find or auto-create the MongoDB user using the Firebase UID
 *  4. Attach MongoDB user to req.user for downstream controllers
 */
const protect = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return sendError(res, 401, 'Not authorized. No token provided.')
    }

    const idToken = authHeader.split(' ')[1]

    // Verify the Firebase ID token
    const decodedToken = await auth.verifyIdToken(idToken)
    const { uid, email, name, picture } = decodedToken

    // Find existing user or auto-create on first request (upsert)
    let user = await User.findOneAndUpdate(
      { firebaseUid: uid },
      {
        $setOnInsert: {
          firebaseUid: uid,
          email: email || '',
          name: name || email?.split('@')[0] || 'User',
          profileImage: picture || '',
        },
      },
      { new: true, upsert: true, runValidators: false }
    )

    req.user = user
    next()
  } catch (error) {
    console.error('[auth.middleware] Token verification failed:', {
      code: error.code,
      message: error.message,
      error,
    })

    if (
      error.code === 'auth/id-token-expired' ||
      error.code === 'auth/argument-error'
    ) {
      return sendError(res, 401, 'Token expired. Please log in again.', error.message)
    }
    if (
      error.code === 'auth/id-token-revoked' ||
      error.code === 'auth/invalid-id-token'
    ) {
      return sendError(res, 401, 'Invalid token. Please log in again.', error.message)
    }
    return sendError(res, 500, 'Authentication error.', error.message)
  }
}

module.exports = { protect }
