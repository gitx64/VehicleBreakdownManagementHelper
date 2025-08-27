const express = require('express');
const Mechanic = require('../models/mechanic.model.js');
const Booking = require('../models/booking.model.js');
const router = express.Router();

// GET /api/mechanic/all - Get all mechanics
router.get('/all', async (req, res) => {
  try {
    const mechanics = await Mechanic.find({});
    res.json(mechanics);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch mechanics' });
  }
});

//GET /api/mechanic/:email - Get mechanic by email
router.get('/:email', async (req,res) => {
  try {
    const mechanic = await Mechanic.findOne({ email: req.params.email });
    if (!mechanic) {
      return res.status(404).json({ message: 'Mechanic not found' });
    }
    res.status(302).json(mechanic);
  } catch (error) {
    console.error(error);
    res.status(500).json({mechanic: 'Failed to fetch mechanic right now'})
  }
})
// GET /api/mechanic/bookings/:id - Get bookings for a mechanic
router.get('/bookings/:id', async (req, res) => {
  try {
    const bookings = await Booking.findById({ mechanicId: req.params.id });
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch bookings' });
  }
});

// PUT /api/mechanic/confirm/:id - Confirm booking
router.put('/confirm/:id', async (req, res) => {
  const { arrivalTime } = req.body;

  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ message: 'Booking not found' });

    booking.status = 'confirmed';
    booking.arrivalTime = arrivalTime;
    await booking.save();

    res.json({ message: 'Booking confirmed' });
  } catch (err) {
    res.status(500).json({ message: 'Confirmation failed' });
  }
});

module.exports = router;
