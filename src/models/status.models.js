const mongoose = require('mongoose')

const statusSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Status name is required'],
      unique: true,
      trim: true,
    },
    type: {
      type: String,
      required: [true, 'Status type is required'],
      enum: {
        values: ['pending', 'in-progress', 'completed', 'cancelled'],
        message:
          'Type must be one of: pending, in-progress, completed, cancelled',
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

const Status = mongoose.model('Status', statusSchema)

module.exports = Status
