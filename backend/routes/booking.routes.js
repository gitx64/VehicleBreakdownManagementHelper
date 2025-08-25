const express = require('express');
const Booking = require("../models/booking.model.js");
const jwt = require('jsonwebtoken');
const router = express.Router();

const verify = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(403).json({ msg: 'Token missing' });
  try {
    const data = jwt.verify(token, process.env.JWT_SECRET);
    req.user = data;
    next();
  } catch {
    res.status(403).json({ msg: 'Invalid token' });
  }
};

router.post('/create', async (req, res) => {
  const { mechanicId, userId, userName, userPhone, userLocation, mechanicName, mechanicPhone } = req.body;

  const booking = new Booking({
    userId,
    userName,
    userPhone,
    userLocation,
    mechanicId,
    mechanicName,
    mechanicPhone,
    status: 'pending',
  });

  await booking.save();
  res.json({ message: 'Booking successful', booking });
});


router.get('/my', verify, async (req, res) => {
  const bookings = await Booking.find({ mechanicId: req.user.id });
  res.json(bookings);
});

// GET /api/booking/mechanic/:id
router.get('/mechanic/:id', async (req, res) => {
  const bookings = await Booking.find({ mechanicId: req.params.id });
  res.json(bookings);
});

// GET /api/booking/user/:id
router.get('/user/:id', async (req, res) => {
  const bookings = await Booking.find({ userId: req.params.id });
  res.json(bookings);
});


// PUT /api/booking/confirm/:id
router.put('/confirm/:id', async (req, res) => {
  const { arrivalTime } = req.body;
  const updated = await Booking.findByIdAndUpdate(
    req.params.id,
    { status: 'confirmed', arrivalTime },
    { new: true }
  );
  res.json(updated);
});


module.exports = router;
