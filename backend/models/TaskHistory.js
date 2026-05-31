const mongoose = require('mongoose');

const taskHistorySchema = new mongoose.Schema(
  {
    taskId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Task',
    },

    field: String,

    oldValue: String,

    newValue: String,
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('TaskHistory', taskHistorySchema);
