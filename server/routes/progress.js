const express = require('express');
const UserProgress = require('../models/UserProgress');
const User = require('../models/User');
const auth = require('../middleware/auth');

const router = express.Router();

router.get('/', auth, async (req, res) => {
  try {
    const progress = await UserProgress.find({ userId: req.user.id })
      .populate('problemId')
      .sort({ updatedAt: -1 });

    return res.status(200).json(progress);
  } catch (error) {
    return res.status(500).json({ message: 'Failed to fetch progress', error: error.message });
  }
});

router.post('/', auth, async (req, res) => {
  try {
    const { problemId, status = 'unsolved', notes = '' } = req.body;

    if (!problemId) {
      return res.status(400).json({ message: 'problemId is required' });
    }

    const solvedDate = status === 'solved' ? new Date() : null;

    const progress = await UserProgress.findOneAndUpdate(
      { userId: req.user.id, problemId },
      { status, notes, solvedDate },
      { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true }
    );

    if (status === 'solved') {
      await User.findByIdAndUpdate(req.user.id, { lastSolvedDate: solvedDate });
    }

    return res.status(201).json(progress);
  } catch (error) {
    return res.status(400).json({ message: 'Failed to save progress', error: error.message });
  }
});

router.put('/:id', auth, async (req, res) => {
  try {
    const updatePayload = {};

    if (req.body.status !== undefined) {
      updatePayload.status = req.body.status;
      updatePayload.solvedDate = req.body.status === 'solved' ? new Date() : null;
    }

    if (req.body.notes !== undefined) {
      updatePayload.notes = req.body.notes;
    }

    const progress = await UserProgress.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.id },
      updatePayload,
      { new: true, runValidators: true }
    );

    if (!progress) {
      return res.status(404).json({ message: 'Progress record not found' });
    }

    if (progress.status === 'solved' && progress.solvedDate) {
      await User.findByIdAndUpdate(req.user.id, { lastSolvedDate: progress.solvedDate });
    }

    return res.status(200).json(progress);
  } catch (error) {
    return res.status(400).json({ message: 'Failed to update progress', error: error.message });
  }
});

module.exports = router;
