const express = require('express')
const { createContact, getContacts, replyContact, getUserMessages } = require('../controllers/contactController')

const router = express.Router()

// POST /api/contact
router.post('/', createContact)

// GET /api/contact (admin only)
router.get('/', getContacts)

// GET /api/contact/user/:email (get user messages)
router.get('/user/:email', getUserMessages)

// POST /api/contact/:id/reply (admin only)
router.post('/:id/reply', replyContact)

module.exports = router