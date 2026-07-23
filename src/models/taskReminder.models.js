const mongoose = require('mongoose')

const taskReminderSchema = new mongoose.Schema(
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
    reminderAt: {
      type: Date,
      required: [true, 'Reminder date/time is required'],
      index: true,
    },
    isSent: {
      type: Boolean,
      default: false,
    },
    sentAt: {
      type: Date,
      default: null,
    },
  },
  { timestamps: { createdAt: true, updatedAt: false } }
)

const TaskReminder = mongoose.model('TaskReminder', taskReminderSchema)

module.exports = TaskReminder
