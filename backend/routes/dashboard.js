const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const User = require('../models/User');
const Listing = require('../models/Listing');
const GarbageReport = require('../models/GarbageReport');

router.get('/stats', auth, async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);
    
    const listingsCount = await Listing.countDocuments({ seller: req.user.id });
    const reportsCount = await GarbageReport.countDocuments({ reportedBy: req.user.id });
    const cleanedReports = await GarbageReport.countDocuments({ 
      reportedBy: req.user.id, 
      status: 'cleaned' 
    });

    res.json({
      sustainabilityScore: user.sustainabilityScore,
      points: user.points,
      completedActions: listingsCount + cleanedReports,
      totalListings: listingsCount,
      totalReports: reportsCount,
      cleanedReports
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
