const mongoose = require('mongoose')

const taskSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User ID is required'],
      index: true,
    },
    title: {
      type: String,
      required: [true, 'Task title is required'],
      trim: true,
      maxLength: [200, 'Title cannot exceed 200 characters'],
    },
    description: {
      type: String,
      trim: true,
      default: '',
    },
    dueDate: {
      type: Date,
      default: null,
      index: true,
    },
    priority: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Priority',
      default: null,
    },
    status: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Status',
      default: null,
    },
    isCompleted: {
      type: Boolean,
      default: false,
      index: true,
    },
    completedAt: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true }
)

// Auto-set completedAt when isCompleted flips to true
taskSchema.pre('save', function () {
  if (this.isModified('isCompleted')) {
    this.completedAt = this.isCompleted ? new Date() : null
  }
})

const Task = mongoose.model('Task', taskSchema)

module.exports = Task
