import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate, Link } from 'react-router-dom'
import styled from 'styled-components'

const RegisterContainer = styled.div`
  padding: 4rem 0;
  min-height: 80vh;
  display: flex;
  align-items: center;
  justify-content: center;
`

const RegisterCard = styled.div`
  background: var(--ivory);
  border-radius: 15px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.1);
  overflow: hidden;
  width: 100%;
  max-width: 400px;
`

const RegisterHeader = styled.div`
  background: linear-gradient(135deg, var(--primary-maroon), var(--earthy-brown));
  color: var(--ivory);
  padding: 2rem;
  text-align: center;
  
  h2 {
    margin-bottom: 0.5rem;
    font-size: 2rem;
  }
  
  p {
    color: var(--gold);
  }
`

const RegisterForm = styled.form`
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
      border-color: var(--gold);
    }
  }
`

const RegisterButton = styled.button`
  width: 100%;
  padding: 1rem;
  background: var(--primary-maroon);
  color: var(--ivory);
  border: none;
  border-radius: 8px;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-bottom: 1rem;
  
  &:hover {
    background: #A52A2A;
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

const LoginLink = styled.div`
  text-align: center;
  color: var(--light-text);
  
  a {
    color: var(--primary-maroon);
    text-decoration: none;
    font-weight: 600;
    
    &:hover {
      text-decoration: underline;
    }
  }
`

const Register = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: ''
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

    if (formData.password !== formData.confirmPassword) {
      setMessage('Passwords do not match')
      setMessageType('error')
      setIsSubmitting(false)
      return
    }

    try {
      const response = await axios.post('http://localhost:5000/api/auth/register', {
        email: formData.email,
        password: formData.password
      })
      
      setMessage('Registration successful! Redirecting to login...')
      setMessageType('success')
      
      setTimeout(() => {
        navigate('/login')
      }, 1500)
      
    } catch (error) {
      setMessage(error.response?.data?.message || 'Registration failed. Please try again.')
      setMessageType('error')
    }
    
    setIsSubmitting(false)
  }

  return (
    <RegisterContainer>
      <div className="container">
        <RegisterCard>
          <RegisterHeader>
            <h2>Create Account</h2>
            <p>Join our dance community</p>
          </RegisterHeader>

          <RegisterForm onSubmit={handleSubmit}>
            {message && (
              <Message className={messageType}>
                {message}
              </Message>
            )}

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

            <FormGroup>
              <label htmlFor="confirmPassword">Confirm Password</label>
              <input
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
                placeholder="Confirm your password"
              />
            </FormGroup>

            <RegisterButton type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Creating Account...' : 'Create Account'}
            </RegisterButton>

            <LoginLink>
              Already have an account? <Link to="/login">Login here</Link>
            </LoginLink>
          </RegisterForm>
        </RegisterCard>
      </div>
    </RegisterContainer>
  )
}

export default Register