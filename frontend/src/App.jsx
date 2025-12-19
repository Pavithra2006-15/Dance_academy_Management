import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Instructor from './pages/Instructor'
import Courses from './pages/Courses'
import Schedule from './pages/Schedule'
import Enrollment from './pages/Enrollment'
import Login from './pages/Login'
import Contact from './pages/Contact'
import AdminDashboard from './pages/AdminDashboard'
import AdminStudents from './pages/AdminStudents'
import AdminRevenue from './pages/AdminRevenue'
import AdminContacts from './pages/AdminContacts'
import Register from './pages/Register'

function App() {
  return (
    <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <div className="App">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/instructor" element={<Instructor />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/schedule" element={<Schedule />} />
          <Route path="/enrollment" element={<Enrollment />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/students" element={<AdminStudents />} />
          <Route path="/admin/revenue" element={<AdminRevenue />} />
          <Route path="/admin/contacts" element={<AdminContacts />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  )
}

export default App