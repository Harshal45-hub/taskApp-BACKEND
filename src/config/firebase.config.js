const {
  initializeApp,
  getApps,
  getApp,
  cert,
} = require('firebase-admin/app')
const { getAuth } = require('firebase-admin/auth')

/**
 * Firebase Admin SDK initialization (v13+ modular API).
 *
 * Required .env variables:
 *   FIREBASE_PROJECT_ID    — Your Firebase project ID
 *   FIREBASE_PRIVATE_KEY   — Private key from service account JSON (keep \n as-is in .env)
 *   FIREBASE_CLIENT_EMAIL  — Client email from service account JSON
 */

// Singleton — prevent re-initialization on hot reloads
const app =
  getApps().length === 0
    ? initializeApp({
        credential: cert({
          projectId: process.env.FIREBASE_PROJECT_ID,
          privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
          clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
        }),
      })
    : getApp()

const auth = getAuth(app)

module.exports = { app, auth }
