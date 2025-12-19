const express = require('express')
const { registerUser, loginUser, loginAdmin } = require('../controllers/authController')

const router = express.Router()

// POST /api/auth/register
router.post('/register', registerUser)

// POST /api/auth/login
router.post('/login', loginUser)

// POST /api/auth/admin-login
router.post('/admin-login', loginAdmin)

module.exports = router