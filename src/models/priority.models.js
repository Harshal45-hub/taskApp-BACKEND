const mongoose = require('mongoose')

const prioritySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Priority name is required'],
      unique: true,
      trim: true,
      // e.g., "Low", "Medium", "High"
    },
    level: {
      type: Number,
      required: [true, 'Priority level is required'],
      enum: {
        values: [1, 2, 3],
        message: 'Level must be 1 (Low), 2 (Medium), or 3 (High)',
      },
    },
    color: {
      type: String,
      trim: true,
      default: '#808080',
    },
  },
  { timestamps: { createdAt: true, updatedAt: false } }
)

const Priority = mongoose.model('Priority', prioritySchema)

module.exports = Priority
