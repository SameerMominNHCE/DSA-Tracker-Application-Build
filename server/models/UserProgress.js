const mongoose = require('mongoose');

const userProgressSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  problemId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Problem',
    required: true,
    index: true
  },
  status: {
    type: String,
    enum: ['solved', 'unsolved', 'attempted'],
    default: 'unsolved'
  },
  solvedDate: {
    type: Date,
    default: null
  },
  notes: {
    type: String,
    trim: true,
    default: ''
  }
}, {
  timestamps: true
});

userProgressSchema.index({ userId: 1, problemId: 1 }, { unique: true });

module.exports = mongoose.model('UserProgress', userProgressSchema);