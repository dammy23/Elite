const mongoose = require('mongoose');

const contactSubmissionSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true
  },
  phone: String,
  subject: String,
  message: {
    type: String,
    required: true
  },
  status: {
    type: String,
    enum: ['NEW', 'READ', 'RESPONDED', 'ARCHIVED'],
    default: 'NEW'
  },
  ipAddress: String
}, {
  timestamps: true
});

module.exports = mongoose.model('ContactSubmission', contactSubmissionSchema);
