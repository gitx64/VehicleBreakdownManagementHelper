const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  userName: String,
  userPhone: String,
  userLocation: Object,

  mechanicId: { type: mongoose.Schema.Types.ObjectId, ref: 'Mechanic' },
  mechanicName: String,
  mechanicPhone: String,

  status: { type: String, default: 'pending' },
  arrivalTime: String,
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Booking', bookingSchema);
