const mongoose = require('mongoose')

const enrollmentSchema = new mongoose.Schema({
  studentName: {
    type: String,
    required: true,
    trim: true
  },
  age: {
    type: Number,
    required: true,
    min: 4,
    max: 80
  },
  phone: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    lowercase: true,
    trim: true
  },
  level: {
    type: String,
    required: true,
    enum: ['Beginner', 'Intermediate', 'Advanced']
  },
  batch: {
    type: String,
    required: true
  },
  mode: {
    type: String,
    required: true,
    enum: ['Online', 'Offline', 'Hybrid']
  },
  feePlan: {
    type: String,
    required: true,
    enum: ['monthly', 'quarterly']
  },
  paymentMethod: {
    type: String,
    required: true,
    enum: ['Cash', 'UPI', 'Card']
  },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected'],
    default: 'pending'
  }
}, {
  timestamps: true
})

module.exports = mongoose.model('Enrollment', enrollmentSchema)