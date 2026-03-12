const express = require('express');
const Problem = require('../models/Problem');
const auth = require('../middleware/auth');

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const { topic, difficulty, search } = req.query;
    const query = {};

    if (topic) {
      query.topic = topic;
    }

    if (difficulty) {
      query.difficulty = difficulty;
    }

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { topic: { $regex: search, $options: 'i' } }
      ];
    }

    const problems = await Problem.find(query).sort({ createdAt: -1 });
    return res.status(200).json(problems);
  } catch (error) {
    return res.status(500).json({ message: 'Failed to fetch problems', error: error.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const problem = await Problem.findById(req.params.id);

    if (!problem) {
      return res.status(404).json({ message: 'Problem not found' });
    }

    return res.status(200).json(problem);
  } catch (error) {
    return res.status(400).json({ message: 'Invalid problem id', error: error.message });
  }
});

router.post('/', auth, async (req, res) => {
  try {
    const problem = await Problem.create(req.body);
    return res.status(201).json(problem);
  } catch (error) {
    return res.status(400).json({ message: 'Failed to create problem', error: error.message });
  }
});

router.put('/:id', auth, async (req, res) => {
  try {
    const problem = await Problem.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!problem) {
      return res.status(404).json({ message: 'Problem not found' });
    }

    return res.status(200).json(problem);
  } catch (error) {
    return res.status(400).json({ message: 'Failed to update problem', error: error.message });
  }
});

router.delete('/:id', auth, async (req, res) => {
  try {
    const deletedProblem = await Problem.findByIdAndDelete(req.params.id);

    if (!deletedProblem) {
      return res.status(404).json({ message: 'Problem not found' });
    }

    return res.status(200).json({ message: 'Problem deleted successfully' });
  } catch (error) {
    return res.status(400).json({ message: 'Failed to delete problem', error: error.message });
  }
});

module.exports = router;
