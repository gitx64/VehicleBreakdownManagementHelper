const express = require('express');
const bcrypt = require('bcryptjs');
const Mechanic = require('../models/mechanic.models.js');
const router = express.Router();

// POST /api/auth/register - Mechanic Registration
router.post('/register', async (req, res) => {
  const { name, phone, experience, email, password, location } = req.body;

  try {
    const existing = await Mechanic.findOne({ email });
    if (existing) return res.status(400).json({ message: 'Email already in use' });

    const hashed = await bcrypt.hash(password, 10);
    const newMech = new Mechanic({
      name,
      phone,
      experience,
      email,
      password: hashed,
      location,
    });

    await newMech.save();
    res.json({ message: 'Mechanic registered successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Registration failed' });
  }
});

// POST /api/auth/login - Mechanic Login
router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  try {
    const mechanic = await Mechanic.findOne({ email });
    if (!mechanic) return res.status(404).json({ message: 'Mechanic not found' });

    const isMatch = bcrypt.compare(password, mechanic.password);
    if (!isMatch) return res.status(401).json({ message: 'Invalid password' });
    
    
    
    // Return mechanic data
    res.json({
      _id: mechanic._id,
      name: mechanic.name,
      email: mechanic.email,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Login failed' });
  }
});

module.exports = router;
