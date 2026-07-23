const mongoose = require('mongoose')

const taskNoteSchema = new mongoose.Schema(
  {
    taskId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Task',
      required: [true, 'Task ID is required'],
      index: true,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User ID is required'],
      index: true,
    },
    note: {
      type: String,
      required: [true, 'Note content is required'],
      trim: true,
    },
  },
  { timestamps: true }
)

const TaskNote = mongoose.model('TaskNote', taskNoteSchema)

module.exports = TaskNote
