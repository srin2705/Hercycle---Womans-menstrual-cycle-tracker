// models/bookingModel.js
const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  doctor: {
    name: { type: String, required: true },
    specialization: { type: String }
  },
  patient: {
    name: { type: String, required: true },
    contact: { type: String, required: true },
    email: { type: String, required: true }
  },
  consultation: {
    type: { type: String, required: true },
    problem: { type: String, required: true },
    date: { type: String, required: true },
    time: { type: String, required: true }
  },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Booking', bookingSchema);
