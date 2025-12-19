import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate, Link } from 'react-router-dom'
import styled from 'styled-components'

const LoginContainer = styled.div`
  padding: 4rem 0;
  min-height: 80vh;
  display: flex;
  align-items: center;
  justify-content: center;
`

const LoginCard = styled.div`
  background: var(--warm-cream);
  border-radius: 15px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.1);
  overflow: hidden;
  width: 100%;
  max-width: 400px;
`

const LoginHeader = styled.div`
  background: linear-gradient(135deg, var(--primary-navy), var(--deep-burgundy));
  color: var(--warm-cream);
  padding: 2rem;
  text-align: center;
  
  h2 {
    margin-bottom: 0.5rem;
    font-size: 2rem;
  }
  
  p {
    color: var(--elegant-gold);
  }
`

const LoginForm = styled.form`
  padding: 2rem;
`

const FormGroup = styled.div`
  margin-bottom: 1.5rem;
  
  label {
    display: block;
    margin-bottom: 0.5rem;
    font-weight: 600;
    color: var(--dark-text);
  }
  
  input {
    width: 100%;
    padding: 0.8rem;
    border: 2px solid var(--warm-beige);
    border-radius: 5px;
    font-family: 'Lora', serif;
    transition: border-color 0.3s ease;
    
    &:focus {
      outline: none;
      border-color: var(--elegant-gold);
    }
  }
`

const LoginButton = styled.button`
  width: 100%;
  padding: 1rem;
  background: var(--primary-navy);
  color: var(--warm-cream);
  border: none;
  border-radius: 8px;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    background: var(--deep-burgundy);
    transform: translateY(-2px);
  }
  
  &:disabled {
    background: #ccc;
    cursor: not-allowed;
    transform: none;
  }
`

const Message = styled.div`
  padding: 1rem;
  border-radius: 5px;
  margin-bottom: 1rem;
  text-align: center;
  
  &.success {
    background: #d4edda;
    color: #155724;
    border: 1px solid #c3e6cb;
  }
  
  &.error {
    background: #f8d7da;
    color: #721c24;
    border: 1px solid #f5c6cb;
  }
`

const AdminInfo = styled.div`
  background: var(--warm-beige);
  padding: 1.5rem;
  border-radius: 8px;
  margin-bottom: 1.5rem;
  
  h4 {
    color: var(--primary-navy);
    margin-bottom: 0.5rem;
    text-align: center;
  }
  
  p {
    color: var(--light-text);
    font-size: 0.9rem;
    text-align: center;
    margin-bottom: 0.5rem;
  }
  
  .demo-credentials {
    background: var(--ivory);
    padding: 1rem;
    border-radius: 5px;
    font-family: monospace;
    font-size: 0.9rem;
    
    div {
      margin-bottom: 0.3rem;
    }
  }
`

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    userType: 'user'
  })
  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const navigate = useNavigate()

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setMessage('')

    try {
      const endpoint = formData.userType === 'admin' 
        ? 'http://localhost:5000/api/auth/admin-login'
        : 'http://localhost:5000/api/auth/login'
        
      const response = await axios.post(endpoint, {
        email: formData.email,
        password: formData.password
      })
      
      setMessage('Login successful! Redirecting...')
      setMessageType('success')
      
      localStorage.setItem('token', response.data.token)
      localStorage.setItem('userRole', response.data.user.role)
      
      setTimeout(() => {
        if (response.data.user.role === 'admin') {
          navigate('/admin')
        } else {
          navigate('/')
        }
        window.location.reload() // Refresh to update navbar
      }, 1500)
      
    } catch (error) {
      setMessage(error.response?.data?.message || 'Login failed. Please check your credentials.')
      setMessageType('error')
    }
    
    setIsSubmitting(false)
  }



  return (
    <LoginContainer>
      <div className="container">
        <LoginCard>
          <LoginHeader>
            <h2>Admin Login</h2>
            <p>Access your dashboard</p>
          </LoginHeader>

          <LoginForm onSubmit={handleSubmit}>


            {message && (
              <Message className={messageType}>
                {message}
              </Message>
            )}

            <FormGroup>
              <label htmlFor="userType">Login As</label>
              <select
                id="userType"
                name="userType"
                value={formData.userType}
                onChange={handleChange}
                style={{
                  width: '100%',
                  padding: '0.8rem',
                  border: '2px solid var(--warm-beige)',
                  borderRadius: '5px',
                  fontFamily: 'Lora, serif'
                }}
              >
                <option value="user">User</option>
                <option value="admin">Admin</option>
              </select>
            </FormGroup>

            <FormGroup>
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="Enter your email"
              />
            </FormGroup>

            <FormGroup>
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
                placeholder="Enter your password"
              />
            </FormGroup>

            <LoginButton type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Logging in...' : 'Login'}
            </LoginButton>
            
            <div style={{textAlign: 'center', marginTop: '1rem', color: 'var(--light-text)'}}>
              Don't have an account? <Link to="/register" style={{color: 'var(--primary-navy)', textDecoration: 'none', fontWeight: '600'}}>Register here</Link>
            </div>
          </LoginForm>
        </LoginCard>
      </div>
    </LoginContainer>
  )
}

export default Login