const mongoose = require('mongoose');

const bootcampApplicationSchema = new mongoose.Schema({
  bootcamp: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Bootcamp',
    required: true
  },
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true
  },
  phone: {
    type: String,
    required: true
  },
  education: String,
  experience: String,
  motivation: String,
  status: {
    type: String,
    enum: ['PENDING', 'APPROVED', 'REJECTED', 'WAITLISTED'],
    default: 'PENDING'
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('BootcampApplication', bootcampApplicationSchema);
