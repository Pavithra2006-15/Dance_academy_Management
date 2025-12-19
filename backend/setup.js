const mongoose = require('mongoose')
const dotenv = require('dotenv')
const User = require('./models/User')
const Admin = require('./models/Admin')

dotenv.config()

const setup = async () => {
  try {
    console.log('🚀 Setting up Dance Academy Backend...')
    
    // Try to connect to MongoDB
    console.log('📡 Connecting to MongoDB...')
    await mongoose.connect(process.env.MONGODB_URI)
    console.log('✅ MongoDB Connected Successfully!')

    // Check if admin exists
    const existingAdmin = await Admin.findOne({ email: 'admin@nrityakala.com' })
    
    if (existingAdmin) {
      console.log('👤 Admin user already exists')
    } else {
      // Create admin user
      const admin = new Admin({
        email: 'admin@nrityakala.com',
        password: 'admin123'
      })
      await admin.save()
      console.log('✅ Admin user created successfully!')
    }

    console.log('\n🎭 Dance Academy Setup Complete!')
    console.log('📧 Admin Email: admin@nrityakala.com')
    console.log('🔑 Admin Password: admin123')
    console.log('\n🚀 You can now start the server with: npm run dev')
    
    process.exit(0)
  } catch (error) {
    console.error('❌ Setup failed:', error.message)
    console.log('\n💡 MongoDB Setup Options:')
    console.log('1. Install MongoDB locally: https://www.mongodb.com/try/download/community')
    console.log('2. Use MongoDB Atlas (cloud): https://www.mongodb.com/atlas')
    console.log('3. Update MONGODB_URI in .env file with your connection string')
    process.exit(1)
  }
}

setup()