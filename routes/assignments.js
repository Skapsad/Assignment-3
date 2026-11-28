const express = require('express');
const mongoose = require('mongoose');
const Assignment = require('../models/assignment');

const router = express.Router();

// Load the selected assignment before editing or deleting it
router.param('id', async (req, res, next, id) => {
  try {
    if (!mongoose.isValidObjectId(id)) {
      return res.status(404).send('Assignment not found.');
    }

    req.assignment = await Assignment.findById(id);
    if (!req.assignment) {
      return res.status(404).send('Assignment not found.');
    }

    next();
  } catch (error) {
    next(error);
  }
});

// Show the table with either a blank form or the selected assignment
async function showAssignments(req, res, next) {
  try {
    const assignments = await Assignment.find().sort({ dueDate: 1 });
    res.render('assignments', { assignments, editing: req.assignment });
  } catch (error) {
    next(error);
  }
}

router.get('/', showAssignments);
router.get('/:id/edit', showAssignments);

// Create an assignment or save changes to the selected one.
async function saveAssignment(req, res, next) {
  try {
    const assignment = req.assignment || new Assignment();
    assignment.title = req.body.title;
    assignment.course = req.body.course;
    assignment.dueDate = req.body.dueDate;
    await assignment.save();
    res.redirect('/assignments');
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).send('Enter a title, course, and valid due date.');
    }
    next(error);
  }
}

router.post('/', saveAssignment);
router.post('/:id/edit', saveAssignment);

router.post('/:id/delete', async (req, res, next) => {
  try {
    await req.assignment.deleteOne();
    res.redirect('/assignments');
  } catch (error) {
    next(error);
  }
});

module.exports = router;