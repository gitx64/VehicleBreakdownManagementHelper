import express from 'express';
const router = express.Router();
import Message from '../models/message.model.js';

// POST /api/contact
router.post('/contact', async (req,res) => {
  const { name, email, message } = req.body;
  const newMessage = new Message({ name, email, message });
  await newMessage.save();
  res.status(200).json({message: 'Contact form submitted successfully'});
})