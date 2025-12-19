# 🚀 Quick Setup Guide

## Prerequisites
- **Node.js** (v14 or higher) - [Download here](https://nodejs.org/)
- **MongoDB** - Choose one option:
  - **Option 1**: [MongoDB Community Server](https://www.mongodb.com/try/download/community) (Local)
  - **Option 2**: [MongoDB Atlas](https://www.mongodb.com/atlas) (Cloud - Free tier available)

## 🎯 Quick Start (5 minutes)

### Step 1: Backend Setup
```bash
cd backend
npm install
```

### Step 2: Database Setup
**Option A - Local MongoDB:**
1. Install and start MongoDB locally
2. Run: `npm run setup`

**Option B - MongoDB Atlas (Cloud):**
1. Create free account at [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create cluster and get connection string
3. Update `MONGODB_URI` in `.env` file
4. Run: `npm run setup`

### Step 3: Start Backend
```bash
npm run dev
```
✅ Backend running on http://localhost:5000

### Step 4: Frontend Setup
```bash
cd ../frontend
npm install
npm run dev
```
✅ Frontend running on http://localhost:3000

## 🎭 Demo Login
- **Email**: admin@nrityakala.com
- **Password**: admin123

## 🔧 Troubleshooting

### MongoDB Connection Issues
If you see "ECONNREFUSED" error:
1. **Local MongoDB**: Make sure MongoDB service is running
2. **Atlas**: Check your connection string in `.env`
3. **Firewall**: Ensure port 27017 is not blocked

### Port Issues
- Backend uses port 5000
- Frontend uses port 3000
- Change ports in respective config files if needed

## 📱 Test the Application
1. Visit http://localhost:3000
2. Navigate through all pages
3. Test enrollment form
4. Test contact form  
5. Test admin login

## 🎉 You're Ready!
The complete MERN stack application is now running with:
- ✅ Elegant UI with traditional Indian design
- ✅ Responsive layout for all devices
- ✅ Working enrollment system
- ✅ Admin authentication
- ✅ Contact form functionality
- ✅ MongoDB database integration