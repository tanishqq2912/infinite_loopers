const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const GarbageReport = require('../models/GarbageReport');
const User = require('../models/User');

router.get('/', async (req, res, next) => {
  try {
    const reports = await GarbageReport.find()
      .populate('reportedBy', 'name')
      .sort({ createdAt: -1 });
    res.json(reports);
  } catch (err) {
    next(err);
  }
});

router.get('/my-reports', auth, async (req, res, next) => {
  try {
    const reports = await GarbageReport.find({ reportedBy: req.user.id });
    res.json(reports);
  } catch (err) {
    next(err);
  }
});

router.post('/', auth, async (req, res, next) => {
  try {
    const { location, description, severity } = req.body;

    const report = new GarbageReport({
      reportedBy: req.user.id,
      location,
      description,
      severity
    });

    await report.save();
    res.status(201).json(report);
  } catch (err) {
    next(err);
  }
});

router.patch('/:id/clean', auth, async (req, res, next) => {
  try {
    if (req.user.role !== 'official') {
      return res.status(403).json({ message: 'Only officials can mark reports as cleaned' });
    }

    const report = await GarbageReport.findById(req.params.id);
    
    if (!report) {
      return res.status(404).json({ message: 'Report not found' });
    }

    report.status = 'cleaned';
    report.cleanedBy = req.user.id;
    report.cleanedAt = Date.now();
    await report.save();

    const reporter = await User.findById(report.reportedBy);
    if (reporter) {
      reporter.points += 50;
      reporter.sustainabilityScore += 5;
      await reporter.save();
    }

    res.json({ message: 'Report marked as cleaned', report });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
