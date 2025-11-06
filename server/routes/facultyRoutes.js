const express = require('express');
const router = express.Router();
const Faculty = require('../models/Faculty');

// GET all faculty
router.get('/', async (req, res) => {
  try {
    const faculty = await Faculty.find().sort({ createdAt: -1 });
    res.json(faculty);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST create new faculty
router.post('/', async (req, res) => {
  try {
    const { name, department, workload } = req.body;
    
    if (!name || !department || !workload) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const faculty = new Faculty({
      name,
      department,
      workload: Number(workload)
    });

    const savedFaculty = await faculty.save();
    res.status(201).json(savedFaculty);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// DELETE faculty by ID
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const deletedFaculty = await Faculty.findByIdAndDelete(id);
    
    if (!deletedFaculty) {
      return res.status(404).json({ message: 'Faculty not found' });
    }

    res.json({ message: 'Faculty deleted successfully', faculty: deletedFaculty });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;

