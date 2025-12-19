const express = require('express')
const { createEnrollment, getEnrollments, updateEnrollmentStatus } = require('../controllers/enrollmentController')

const router = express.Router()

// POST /api/enroll
router.post('/', createEnrollment)

// GET /api/enroll (admin only)
router.get('/', getEnrollments)

// PATCH /api/enroll/:id (admin only)
router.patch('/:id', updateEnrollmentStatus)

module.exports = router