const mongoose = require('mongoose');

const problemSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  difficulty: {
    type: String,
    required: true,
    enum: ['Easy', 'Medium', 'Hard']
  },
  topic: {
    type: String,
    required: true,
    trim: true
  },
  problemLink: {
    type: String,
    required: true,
    trim: true
  },
  solutionLink: {
    type: String,
    trim: true
  },
  companies: [{
    type: String,
    trim: true
  }]
}, {
  timestamps: true
});

module.exports = mongoose.model('Problem', problemSchema);