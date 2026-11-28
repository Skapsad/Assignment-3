const mongoose = require('mongoose');

// Each assignment stores a title, course, and due date
const assignmentSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  course: { type: String, required: true, trim: true },
  dueDate: { type: String, required: true, match: /^\d{4}-\d{2}-\d{2}$/ }
});

module.exports = mongoose.model('Assignment', assignmentSchema);