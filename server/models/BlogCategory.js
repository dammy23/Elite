const mongoose = require('mongoose');

const blogCategorySchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true
  },
  slug: {
    type: String,
    required: true,
    unique: true
  },
  description: String
}, {
  timestamps: true
});

module.exports = mongoose.model('BlogCategory', blogCategorySchema);
