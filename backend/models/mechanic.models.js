const mongoose = require('mongoose');

const mechanicSchema = new mongoose.Schema({
  name: String,
  phone: String,
  experience: Number,
  email: String,
  password: String,
  location: {
    lat: Number,
    lng: Number,
  },
});

module.exports = mongoose.model('Mechanic', mechanicSchema);
