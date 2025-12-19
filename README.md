# Semiclassical Dance Academy Website

A complete MERN stack website for a semiclassical dance academy featuring elegant design with traditional Indian aesthetics and modern functionality.

## 🎭 Project Overview

This website showcases a semiclassical dance academy with a graceful, culturally rich design using warm traditional colors (maroon, gold, ivory, earthy tones). The platform provides information about the academy, courses, instructors, and allows students to enroll and contact the academy.

## ✨ Features

### Frontend Features
- **Responsive Design**: Mobile-friendly and fully responsive layout
- **Traditional Aesthetics**: Indian classical design with modern simplicity
- **Interactive Navigation**: Smooth transitions and elegant animations
- **Course Information**: Detailed course descriptions and schedules
- **Enrollment System**: Complete enrollment form with fee calculation
- **Contact System**: Contact form with academy information
- **Authentication**: Simple admin login system

### Backend Features
- **RESTful API**: Clean API endpoints for all functionality
- **Database Integration**: MongoDB with Mongoose ODM
- **Authentication**: JWT-based admin authentication
- **Data Validation**: Comprehensive input validation
- **Error Handling**: Proper error handling and responses

## 📁 Project Structure

```
dance-academy/
│
├── frontend/                     (React Application)
│   ├── src/
│   │   ├── components/          (Reusable components)
│   │   │   ├── Navbar.jsx
│   │   │   └── Footer.jsx
│   │   ├── pages/               (Page components)
│   │   │   ├── Home.jsx
│   │   │   ├── About.jsx
│   │   │   ├── Instructor.jsx
│   │   │   ├── Courses.jsx
│   │   │   ├── Schedule.jsx
│   │   │   ├── Enrollment.jsx
│   │   │   ├── Login.jsx
│   │   │   └── Contact.jsx
│   │   ├── styles/              (CSS files)
│   │   │   └── global.css
│   │   ├── App.jsx              (Main app component)
│   │   └── main.jsx             (Entry point)
│   ├── package.json
│   ├── vite.config.js
│   └── index.html
│
├── backend/                      (Node.js + Express + MongoDB)
│   ├── models/                  (Database models)
│   │   ├── User.js
│   │   ├── Enrollment.js
│   │   └── Contact.js
│   ├── controllers/             (Route controllers)
│   │   ├── authController.js
│   │   ├── enrollmentController.js
│   │   └── contactController.js
│   ├── routes/                  (API routes)
│   │   ├── auth.js
│   │   ├── enrollment.js
│   │   └── contact.js
│   ├── config/                  (Configuration files)
│   │   └── database.js
│   ├── server.js                (Main server file)
│   ├── package.json
│   └── .env                     (Environment variables)
│
└── README.md
```

## 🚀 Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn package manager

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Environment Setup:**
   - Copy `.env` file and update MongoDB URI if needed
   - Default MongoDB URI: `mongodb://localhost:27017/dance-academy`
   - Update JWT_SECRET for production

4. **Create Admin User (Optional):**
   ```javascript
   // You can create an admin user manually in MongoDB or through a script
   // Default demo credentials: admin@nrityakala.com / admin123
   ```

5. **Start the backend server:**
   ```bash
   npm run dev
   # or
   npm start
   ```
   Server will run on `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```
   Application will run on `http://localhost:3000`

### Database Setup

1. **Install MongoDB locally** or use MongoDB Atlas
2. **Create database:** `dance-academy`
3. **Collections will be created automatically** when you first submit forms

## 🎨 Design Features

### Color Palette
- **Primary Maroon**: #8B0000
- **Gold**: #DAA520  
- **Ivory**: #FFFFF0
- **Earthy Brown**: #8B4513
- **Warm Beige**: #F5F5DC

### Typography
- **Headers**: Playfair Display (serif)
- **Body**: Lora (serif)
- **Elegant and readable** fonts suitable for cultural content

### UI Elements
- **Traditional motifs** and cultural aesthetics
- **Smooth animations** and transitions
- **Responsive grid layouts**
- **Elegant form designs**
- **Professional color scheme**

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/login` - Admin login

### Enrollment
- `POST /api/enroll` - Create new enrollment
- `GET /api/enroll` - Get all enrollments (admin)

### Contact
- `POST /api/contact` - Submit contact form

## 📱 Pages & Features

### 1. Home Page
- Academy introduction and hero section
- Call-to-action buttons
- Feature highlights
- Elegant design with cultural elements

### 2. About Page
- Academy history and mission
- Vision and philosophy
- Achievements and recognition

### 3. Instructor Page
- Guru profile and background
- Training and qualifications
- Teaching approach and philosophy
- Awards and performances

### 4. Courses Page
- Course levels (Beginner, Intermediate, Advanced)
- Age-wise batches
- Learning modes (Online, Offline, Hybrid)
- Detailed course information

### 5. Schedule Page
- Weekly timetable
- Batch timings and details
- Booking guidelines

### 6. Enrollment Page
- Comprehensive enrollment form
- Fee calculation based on selection
- Payment method options
- Form validation and submission

### 7. Login Page
- Simple admin authentication
- Demo credentials provided
- JWT token-based authentication

### 8. Contact Page
- Contact information and location
- Contact form with backend integration
- Academy details and office hours

## 🛠️ Technologies Used

### Frontend
- **React 18** - Modern React with hooks
- **React Router DOM** - Client-side routing
- **Styled Components** - CSS-in-JS styling
- **Axios** - HTTP client for API calls
- **Vite** - Fast build tool and dev server

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **JWT** - JSON Web Tokens for authentication
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin resource sharing

## 🔐 Authentication

- **Simple admin login** system
- **Demo credentials**: 
  - Email: `admin@nrityakala.com`
  - Password: `admin123`
- **JWT token-based** authentication
- **Password hashing** with bcrypt

## 📊 Database Models

### User Model
- Email (unique)
- Password (hashed)
- Timestamps

### Enrollment Model
- Student information
- Course preferences
- Fee and payment details
- Timestamps

### Contact Model
- Contact form submissions
- Name, email, message
- Timestamps

## 🚀 Deployment Notes

### Environment Variables
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/dance-academy
JWT_SECRET=your-secret-key-here-change-in-production
```

### Production Considerations
- Update JWT_SECRET for production
- Use MongoDB Atlas for cloud database
- Configure CORS for production domains
- Add rate limiting and security middleware
- Implement proper logging

## 🎯 Future Enhancements

- **Payment Gateway Integration**
- **Student Dashboard**
- **Class Booking System**
- **Video Lessons Platform**
- **Performance Gallery**
- **Email Notifications**
- **Advanced Admin Panel**

## 📞 Support

For any questions or issues, please contact:
- **Email**: info@nrityakala.com
- **Phone**: +91 98765 43210

## 📄 License

This project is created for educational and demonstration purposes.

---

**Nritya Kala Academy** - *Blending Tradition with Expression*