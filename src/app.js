const express = require('express')
const cors = require('cors')

const authRoutes         = require('./routes/auth.routes')
const taskRoutes         = require('./routes/task.routes')
const priorityRoutes     = require('./routes/priority.routes')
const statusRoutes       = require('./routes/status.routes')
const notificationRoutes = require('./routes/notification.routes')
const taskReminderRoutes = require('./routes/taskReminder.routes')
const taskNoteRoutes     = require('./routes/taskNote.routes')
const { errorHandler, notFound } = require('./middlewares/error.middleware')

const app = express()

// ─── Global Middleware ─────────────────────────────────────────────────────────
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(cors())

// ─── Health & Root ──────────────────────────────────────────────────────────────
app.get('/', (req, res) => {
  res.send('Welcome to TaskApp Backend API 🚀')
})

app.get('/health', (req, res) => {
  res.json({ success: true, message: 'Server is running 🚀', timestamp: new Date() })
})

// ─── API Routes ────────────────────────────────────────────────────────────────
app.use('/api/auth',          authRoutes)
app.use('/api/tasks',         taskRoutes)
app.use('/api/priorities',    priorityRoutes)
app.use('/api/statuses',      statusRoutes)
app.use('/api/notifications', notificationRoutes)
app.use('/api/reminders',     taskReminderRoutes)  // top-level reminders (e.g. /api/reminders/all)

// Nested routes (task-scoped) — mergeParams propagates :taskId
app.use('/api/tasks/:taskId/reminders', taskReminderRoutes)
app.use('/api/tasks/:taskId/notes',     taskNoteRoutes)

// ─── Error Handling ────────────────────────────────────────────────────────────
app.use(notFound)
app.use(errorHandler)

module.exports = app