const mongoose = require('mongoose')
const dotenv = require('dotenv')
const Admin = require('./models/Admin')

// Load environment variables
dotenv.config()

const seedAdmin = async () => {
  try {
    // Connect to database
    await mongoose.connect(process.env.MONGODB_URI)
    console.log('Connected to MongoDB')

    // Check if admin already exists
    const existingAdmin = await Admin.findOne({ email: 'admin@nrityakala.com' })
    
    if (existingAdmin) {
      console.log('Admin user already exists')
      process.exit(0)
    }

    // Create admin user
    const admin = new Admin({
      email: 'admin@nrityakala.com',
      password: 'admin123'
    })

    await admin.save()
    console.log('Admin user created successfully')
    console.log('Email: admin@nrityakala.com')
    console.log('Password: admin123')
    
    process.exit(0)
  } catch (error) {
    console.error('Error seeding admin:', error)
    process.exit(1)
  }
}

seedAdmin()