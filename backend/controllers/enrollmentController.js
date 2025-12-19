const Enrollment = require('../models/Enrollment')

// Create new enrollment
const createEnrollment = async (req, res) => {
  try {
    const {
      studentName,
      age,
      phone,
      email,
      level,
      batch,
      mode,
      feePlan,
      paymentMethod
    } = req.body

    // Create new enrollment
    const enrollment = new Enrollment({
      studentName,
      age,
      phone,
      email,
      level,
      batch,
      mode,
      feePlan,
      paymentMethod
    })

    const savedEnrollment = await enrollment.save()

    res.status(201).json({
      message: 'Enrollment created successfully',
      enrollment: savedEnrollment
    })
  } catch (error) {
    console.error('Enrollment error:', error)
    res.status(500).json({ message: 'Server error' })
  }
}

// Get all enrollments (admin only)
const getEnrollments = async (req, res) => {
  try {
    const enrollments = await Enrollment.find().sort({ createdAt: -1 })
    
    // Calculate revenue by course level
    const feeStructure = {
      monthly: { Beginner: 2000, Intermediate: 2500, Advanced: 3000 },
      quarterly: { Beginner: 5500, Intermediate: 7000, Advanced: 8500 }
    }
    
    const revenue = {
      Beginner: 0,
      Intermediate: 0,
      Advanced: 0,
      total: 0
    }
    
    enrollments.forEach(enrollment => {
      if (enrollment.status === 'approved') {
        const fee = feeStructure[enrollment.feePlan][enrollment.level] || 0
        revenue[enrollment.level] += fee
        revenue.total += fee
      }
    })
    
    res.json({ enrollments, revenue })
  } catch (error) {
    console.error('Get enrollments error:', error)
    res.status(500).json({ message: 'Server error' })
  }
}

// Update enrollment status
const updateEnrollmentStatus = async (req, res) => {
  try {
    const { id } = req.params
    const { status } = req.body
    
    const enrollment = await Enrollment.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    )
    
    if (!enrollment) {
      return res.status(404).json({ message: 'Enrollment not found' })
    }
    
    res.json({ message: 'Status updated successfully', enrollment })
  } catch (error) {
    console.error('Update enrollment error:', error)
    res.status(500).json({ message: 'Server error' })
  }
}

module.exports = {
  createEnrollment,
  getEnrollments,
  updateEnrollmentStatus
}