const express = require('express')
const router = express.Router({ mergeParams: true }) // access :taskId from parent router
const {
  createNote,
  getNotesByTask,
  updateNote,
  deleteNote,
} = require('../controllers/taskNote.controller')
const { protect } = require('../middlewares/auth.middleware')

router.use(protect)

// Nested under /api/tasks/:taskId/notes
router.route('/')
  .post(createNote)
  .get(getNotesByTask)

router.route('/:noteId')
  .patch(updateNote)
  .delete(deleteNote)

module.exports = router
