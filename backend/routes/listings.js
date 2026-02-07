const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Listing = require('../models/Listing');

router.get('/', async (req, res, next) => {
  try {
    const listings = await Listing.find({ status: 'available' })
      .populate('seller', 'name sustainabilityScore')
      .sort({ createdAt: -1 });
    res.json(listings);
  } catch (err) {
    next(err);
  }
});

router.get('/my-listings', auth, async (req, res, next) => {
  try {
    const listings = await Listing.find({ seller: req.user.id });
    res.json(listings);
  } catch (err) {
    next(err);
  }
});

router.post('/', auth, async (req, res, next) => {
  try {
    if (req.user.role !== 'fisher') {
      return res.status(403).json({ message: 'Only fishers can create listings' });
    }

    const { species, quantity, price, description } = req.body;

    const listing = new Listing({
      seller: req.user.id,
      species,
      quantity,
      price,
      description
    });

    await listing.save();
    res.status(201).json(listing);
  } catch (err) {
    next(err);
  }
});

router.post('/:id/purchase', auth, async (req, res, next) => {
  try {
    const listing = await Listing.findById(req.params.id);
    
    if (!listing) {
      return res.status(404).json({ message: 'Listing not found' });
    }

    if (listing.status !== 'available') {
      return res.status(400).json({ message: 'Listing not available' });
    }

    listing.status = 'sold';
    listing.buyer = req.user.id;
    await listing.save();

    res.json({ message: 'Purchase successful', listing });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
