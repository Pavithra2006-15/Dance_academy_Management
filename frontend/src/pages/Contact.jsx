import React, { useState, useEffect } from 'react'
import axios from 'axios'
import styled from 'styled-components'

const ContactContainer = styled.div`
  padding: 4rem 0;
  min-height: 80vh;
`

const ContactGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  margin-bottom: 4rem;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
`

const ContactInfo = styled.div`
  h2 {
    color: var(--primary-maroon);
    margin-bottom: 2rem;
    font-size: 2.5rem;
  }
  
  .intro {
    color: var(--light-text);
    margin-bottom: 2rem;
    line-height: 1.8;
  }
`

const InfoCard = styled.div`
  background: var(--ivory);
  padding: 1.5rem;
  border-radius: 10px;
  margin-bottom: 1.5rem;
  box-shadow: 0 5px 15px rgba(0,0,0,0.1);
  border-left: 5px solid var(--gold);
  
  .icon {
    font-size: 1.5rem;
    margin-right: 1rem;
  }
  
  .info-content {
    display: flex;
    align-items: center;
    
    div {
      h4 {
        color: var(--earthy-brown);
        margin-bottom: 0.5rem;
      }
      
      p {
        color: var(--light-text);
        margin: 0;
      }
    }
  }
`

const FormContainer = styled.div`
  background: var(--ivory);
  border-radius: 15px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.1);
  overflow: hidden;
`

const FormHeader = styled.div`
  background: linear-gradient(135deg, var(--primary-maroon), var(--earthy-brown));
  color: var(--ivory);
  padding: 1.5rem;
  text-align: center;
  
  h3 {
    margin-bottom: 0.5rem;
  }
  
  p {
    color: var(--gold);
    margin: 0;
  }
`

const ContactForm = styled.form`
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
  
  input, textarea {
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
  
  textarea {
    resize: vertical;
    min-height: 120px;
  }
`

const SubmitButton = styled.button`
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

const MapSection = styled.section`
  background: var(--warm-beige);
  padding: 3rem 0;
  margin: 4rem 0;
  
  h3 {
    color: var(--primary-maroon);
    text-align: center;
    margin-bottom: 2rem;
    font-size: 2rem;
  }
  
  .map-placeholder {
    background: url('/src/public/dance.jpg') center/cover;
    height: 500px;
    border-radius: 10px;
    box-shadow: 0 5px 15px rgba(0,0,0,0.1);
  }
`

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })
  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [userMessages, setUserMessages] = useState([])

  useEffect(() => {
    fetchUserMessages()
  }, [])

  const fetchUserMessages = async () => {
    const userEmail = localStorage.getItem('userEmail')
    if (userEmail) {
      try {
        const response = await axios.get(`http://localhost:5000/api/contact/user/${userEmail}`)
        setUserMessages(response.data)
      } catch (error) {
        console.error('Error fetching user messages:', error)
      }
    }
  }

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
      const response = await axios.post('http://localhost:5000/api/contact', formData)
      localStorage.setItem('userEmail', formData.email)
      setMessage('Thank you for your message! We will get back to you soon.')
      setMessageType('success')
      setFormData({
        name: '',
        email: '',
        message: ''
      })
      fetchUserMessages() // Refresh messages
    } catch (error) {
      setMessage('Failed to send message. Please try again.')
      setMessageType('error')
    }
    
    setIsSubmitting(false)
  }

  return (
    <ContactContainer>
      <div className="container">
        <ContactGrid>
          <ContactInfo>
            <h2>Get in Touch</h2>
            <p className="intro">
              We'd love to hear from you! Whether you have questions about our classes, 
              want to schedule a trial session, or need more information about our programs, 
              don't hesitate to reach out.
            </p>

            <InfoCard>
              <div className="info-content">
                <span className="icon">📍</span>
                <div>
                  <h4>Visit Us</h4>
                  <p>123 Dance Street, Cultural District</p>
                  <p>Mumbai, Maharashtra 400001</p>
                </div>
              </div>
            </InfoCard>

            <InfoCard>
              <div className="info-content">
                <span className="icon">📞</span>
                <div>
                  <h4>Call Us</h4>
                  <p>+91 98765 43210</p>
                  <p>Mon-Sat: 9:00 AM - 8:00 PM</p>
                </div>
              </div>
            </InfoCard>

            <InfoCard>
              <div className="info-content">
                <span className="icon">✉️</span>
                <div>
                  <h4>Email Us</h4>
                  <p>info@nrityakala.com</p>
                  <p>admissions@nrityakala.com</p>
                </div>
              </div>
            </InfoCard>

            <InfoCard>
              <div className="info-content">
                <span className="icon">🕒</span>
                <div>
                  <h4>Office Hours</h4>
                  <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
                  <p>Saturday: 9:00 AM - 4:00 PM</p>
                </div>
              </div>
            </InfoCard>
          </ContactInfo>

          <FormContainer>
            <FormHeader>
              <h3>Send us a Message</h3>
              <p>We'll respond within 24 hours</p>
            </FormHeader>

            <ContactForm onSubmit={handleSubmit}>
              {message && (
                <Message className={messageType}>
                  {message}
                </Message>
              )}

              <FormGroup>
                <label htmlFor="name">Your Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Enter your full name"
                />
              </FormGroup>

              <FormGroup>
                <label htmlFor="email">Email Address *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="Enter your email address"
                />
              </FormGroup>

              <FormGroup>
                <label htmlFor="message">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  placeholder="Tell us about your interest in our dance classes, any questions you have, or how we can help you..."
                />
              </FormGroup>

              <SubmitButton type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </SubmitButton>
            </ContactForm>
          </FormContainer>
        </ContactGrid>

        {userMessages.length > 0 && (
          <MapSection>
            <div className="container">
              <h3>Your Previous Messages</h3>
              {userMessages.map((msg, index) => (
                <div key={index} style={{
                  background: 'var(--ivory)',
                  padding: '1.5rem',
                  borderRadius: '10px',
                  marginBottom: '1rem',
                  boxShadow: '0 5px 15px rgba(0,0,0,0.1)'
                }}>
                  <div style={{marginBottom: '1rem'}}>
                    <strong>Your Message:</strong>
                    <p style={{marginTop: '0.5rem', color: 'var(--light-text)'}}>{msg.message}</p>
                    <small style={{color: 'var(--light-text)'}}>
                      Sent on: {new Date(msg.createdAt).toLocaleDateString()}
                    </small>
                  </div>
                  {msg.reply && (
                    <div style={{
                      background: 'var(--warm-beige)',
                      padding: '1rem',
                      borderRadius: '8px',
                      borderLeft: '4px solid var(--gold)'
                    }}>
                      <strong>Our Reply:</strong>
                      <p style={{marginTop: '0.5rem', color: 'var(--dark-text)'}}>{msg.reply}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </MapSection>
        )}

        <MapSection>
          <div className="container">
            <div className="map-placeholder">
            </div>
          </div>
        </MapSection>
      </div>
    </ContactContainer>
  )
}

export default Contact