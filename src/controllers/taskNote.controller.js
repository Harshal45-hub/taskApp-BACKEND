const TaskNote = require('../models/taskNote.models')
const Task = require('../models/task.models')
const { sendSuccess, sendError } = require('../utils/apiResponse')

/**
 * POST /api/tasks/:taskId/notes
 * Add a note to a task
 */
const createNote = async (req, res, next) => {
  try {
    const { note } = req.body
    if (!note) return sendError(res, 400, 'Note content is required.')

    // Verify task ownership
    const task = await Task.findOne({ _id: req.params.taskId, userId: req.user._id })
    if (!task) return sendError(res, 404, 'Task not found.')

    const taskNote = await TaskNote.create({
      taskId: req.params.taskId,
      userId: req.user._id,
      note,
    })

    return sendSuccess(res, 201, 'Note added successfully.', { note: taskNote })
  } catch (error) {
    next(error)
  }
}

/**
 * GET /api/tasks/:taskId/notes
 * Get all notes for a specific task
 */
const getNotesByTask = async (req, res, next) => {
  try {
    const task = await Task.findOne({ _id: req.params.taskId, userId: req.user._id })
    if (!task) return sendError(res, 404, 'Task not found.')

    const notes = await TaskNote.find({ taskId: req.params.taskId, userId: req.user._id })
      .sort({ createdAt: -1 })

    return sendSuccess(res, 200, 'Notes fetched successfully.', { notes })
  } catch (error) {
    next(error)
  }
}

/**
 * PATCH /api/tasks/:taskId/notes/:noteId
 * Update a specific note
 */
const updateNote = async (req, res, next) => {
  try {
    const { note } = req.body
    if (!note) return sendError(res, 400, 'Note content is required.')

    const taskNote = await TaskNote.findOne({
      _id: req.params.noteId,
      taskId: req.params.taskId,
      userId: req.user._id,
    })
    if (!taskNote) return sendError(res, 404, 'Note not found.')

    taskNote.note = note
    await taskNote.save()

    return sendSuccess(res, 200, 'Note updated successfully.', { note: taskNote })
  } catch (error) {
    next(error)
  }
}

/**
 * DELETE /api/tasks/:taskId/notes/:noteId
 * Delete a specific note
 */
const deleteNote = async (req, res, next) => {
  try {
    const taskNote = await TaskNote.findOneAndDelete({
      _id: req.params.noteId,
      taskId: req.params.taskId,
      userId: req.user._id,
    })
    if (!taskNote) return sendError(res, 404, 'Note not found.')

    return sendSuccess(res, 200, 'Note deleted successfully.')
  } catch (error) {
    next(error)
  }
}

module.exports = { createNote, getNotesByTask, updateNote, deleteNote }
