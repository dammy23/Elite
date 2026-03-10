const mongoose = require('mongoose');

const bootcampSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  slug: {
    type: String,
    required: true,
    unique: true
  },
  description: {
    type: String,
    required: true
  },
  duration: {
    type: String,
    required: true
  },
  level: {
    type: String,
    enum: ['BEGINNER', 'INTERMEDIATE', 'ADVANCED'],
    required: true
  },
  price: {
    type: Number,
    required: true
  },
  curriculum: [String],
  prerequisites: [String],
  image: String,
  startDate: Date,
  endDate: Date,
  maxStudents: Number,
  enrolledStudents: {
    type: Number,
    default: 0
  },
  active: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Bootcamp', bootcampSchema);
