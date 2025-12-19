const Contact = require('../models/Contact')

// Create new contact message
const createContact = async (req, res) => {
  try {
    const { name, email, message } = req.body

    // Create new contact message
    const contact = new Contact({
      name,
      email,
      message
    })

    const savedContact = await contact.save()

    res.status(201).json({
      message: 'Message sent successfully',
      contact: savedContact
    })
  } catch (error) {
    console.error('Contact error:', error)
    res.status(500).json({ message: 'Server error' })
  }
}

// Get all contacts (admin only)
const getContacts = async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 })
    res.json(contacts)
  } catch (error) {
    console.error('Get contacts error:', error)
    res.status(500).json({ message: 'Server error' })
  }
}

// Get user messages by email
const getUserMessages = async (req, res) => {
  try {
    const { email } = req.params
    const messages = await Contact.find({ email }).sort({ createdAt: -1 })
    res.json(messages)
  } catch (error) {
    console.error('Get user messages error:', error)
    res.status(500).json({ message: 'Server error' })
  }
}

// Reply to contact
const replyContact = async (req, res) => {
  try {
    const { id } = req.params
    const { reply } = req.body
    
    const contact = await Contact.findByIdAndUpdate(
      id,
      { reply },
      { new: true }
    )
    
    if (!contact) {
      return res.status(404).json({ message: 'Contact not found' })
    }
    
    res.json({ message: 'Reply sent successfully', contact })
  } catch (error) {
    console.error('Reply error:', error)
    res.status(500).json({ message: 'Server error' })
  }
}

module.exports = {
  createContact,
  getContacts,
  replyContact,
  getUserMessages
}