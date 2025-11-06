const express = require('express');
const router = express.Router();
const Timetable = require('../models/Timetable');

// GET all timetable entries
router.get('/', async (req, res) => {
  try {
    const timetable = await Timetable.find().sort({ createdAt: -1 });
    res.json(timetable);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST create new timetable entry
router.post('/', async (req, res) => {
  try {
    const { faculty, subject, day, time } = req.body;
    
    if (!faculty || !subject || !day || !time) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const timetableEntry = new Timetable({
      faculty,
      subject,
      day,
      time
    });

    const savedEntry = await timetableEntry.save();
    res.status(201).json(savedEntry);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// DELETE timetable entry by ID
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const deletedEntry = await Timetable.findByIdAndDelete(id);
    
    if (!deletedEntry) {
      return res.status(404).json({ message: 'Timetable entry not found' });
    }

    res.json({ message: 'Timetable entry deleted successfully', entry: deletedEntry });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;

