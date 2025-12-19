import React, { useState } from 'react'
import axios from 'axios'
import styled from 'styled-components'

const EnrollmentContainer = styled.div`
  padding: 4rem 0;
  min-height: 80vh;
`

const FormContainer = styled.div`
  max-width: 800px;
  margin: 0 auto;
  background: var(--ivory);
  border-radius: 15px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.1);
  overflow: hidden;
`

const FormHeader = styled.div`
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

const Form = styled.form`
  padding: 2rem;
`

const FormGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
`

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  
  label {
    margin-bottom: 0.5rem;
    font-weight: 600;
    color: var(--dark-text);
  }
  
  input, select, textarea {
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
    min-height: 100px;
  }
`

const FeeSection = styled.div`
  background: var(--warm-beige);
  padding: 1.5rem;
  border-radius: 10px;
  margin: 2rem 0;
  
  h3 {
    color: var(--primary-maroon);
    margin-bottom: 1rem;
    text-align: center;
  }
  
  .fee-display {
    text-align: center;
    font-size: 1.5rem;
    font-weight: 600;
    color: var(--earthy-brown);
    margin: 1rem 0;
  }
`

const PaymentOptions = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 1rem;
  margin-top: 1rem;
  
  label {
    display: flex;
    align-items: center;
    padding: 1rem;
    background: var(--ivory);
    border: 2px solid var(--warm-beige);
    border-radius: 8px;
    cursor: pointer;
    transition: all 0.3s ease;
    
    &:hover {
      border-color: var(--gold);
    }
    
    input[type="radio"] {
      margin-right: 0.5rem;
    }
  }
`

const SubmitButton = styled.button`
  width: 100%;
  padding: 1rem 2rem;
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
  margin: 1rem 0;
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

const Enrollment = () => {
  const [formData, setFormData] = useState({
    studentName: '',
    age: '',
    phone: '',
    email: '',
    level: '',
    batch: '',
    mode: '',
    feePlan: '',
    paymentMethod: ''
  })
  
  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const feeStructure = {
    monthly: { beginner: 2000, intermediate: 2500, advanced: 3000 },
    quarterly: { beginner: 5500, intermediate: 7000, advanced: 8500 }
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const calculateFee = () => {
    if (formData.feePlan && formData.level) {
      return feeStructure[formData.feePlan][formData.level.toLowerCase()] || 0
    }
    return 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setMessage('')

    // Check if user is logged in
    const token = localStorage.getItem('token')
    if (!token) {
      setMessage('Please login to enroll. Redirecting to login page...')
      setMessageType('error')
      setTimeout(() => {
        window.location.href = '/login'
      }, 2000)
      setIsSubmitting(false)
      return
    }

    try {
      const response = await axios.post('http://localhost:5000/api/enroll', formData)
      setMessage('Enrollment successful! We will contact you soon.')
      setMessageType('success')
      setFormData({
        studentName: '',
        age: '',
        phone: '',
        email: '',
        level: '',
        batch: '',
        mode: '',
        feePlan: '',
        paymentMethod: ''
      })
    } catch (error) {
      setMessage('Enrollment failed. Please try again.')
      setMessageType('error')
    }
    
    setIsSubmitting(false)
  }

  return (
    <EnrollmentContainer>
      <div className="container">
        <FormContainer>
          <FormHeader>
            <h2>Enrollment Form</h2>
            <p>Begin your dance journey with us</p>
          </FormHeader>

          <Form onSubmit={handleSubmit}>
            {message && (
              <Message className={messageType}>
                {message}
              </Message>
            )}

            <FormGrid>
              <FormGroup>
                <label htmlFor="studentName">Student Name *</label>
                <input
                  type="text"
                  id="studentName"
                  name="studentName"
                  value={formData.studentName}
                  onChange={handleChange}
                  required
                />
              </FormGroup>

              <FormGroup>
                <label htmlFor="age">Age *</label>
                <input
                  type="number"
                  id="age"
                  name="age"
                  value={formData.age}
                  onChange={handleChange}
                  min="4"
                  max="80"
                  required
                />
              </FormGroup>

              <FormGroup>
                <label htmlFor="phone">Phone Number *</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </FormGroup>

              <FormGroup>
                <label htmlFor="email">Email *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </FormGroup>

              <FormGroup>
                <label htmlFor="level">Dance Level *</label>
                <select
                  id="level"
                  name="level"
                  value={formData.level}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Level</option>
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Advanced">Advanced</option>
                </select>
              </FormGroup>

              <FormGroup>
                <label htmlFor="batch">Batch Preference *</label>
                <select
                  id="batch"
                  name="batch"
                  value={formData.batch}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Batch</option>
                  <option value="Morning (6:00 AM - 9:00 AM)">Morning (6:00 AM - 9:00 AM)</option>
                  <option value="Evening (4:00 PM - 8:00 PM)">Evening (4:00 PM - 8:00 PM)</option>
                  <option value="Weekend Special">Weekend Special</option>
                </select>
              </FormGroup>

              <FormGroup>
                <label htmlFor="mode">Learning Mode *</label>
                <select
                  id="mode"
                  name="mode"
                  value={formData.mode}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Mode</option>
                  <option value="Online">Online</option>
                  <option value="Offline">Offline</option>
                  <option value="Hybrid">Hybrid</option>
                </select>
              </FormGroup>

              <FormGroup>
                <label htmlFor="feePlan">Fee Plan *</label>
                <select
                  id="feePlan"
                  name="feePlan"
                  value={formData.feePlan}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Plan</option>
                  <option value="monthly">Monthly</option>
                  <option value="quarterly">Quarterly</option>
                </select>
              </FormGroup>
            </FormGrid>

            {formData.feePlan && formData.level && (
              <FeeSection>
                <h3>Fee Details</h3>
                <div className="fee-display">
                  ₹{calculateFee().toLocaleString()}
                </div>
                <p style={{textAlign: 'center', color: 'var(--light-text)'}}>
                  {formData.feePlan.charAt(0).toUpperCase() + formData.feePlan.slice(1)} fee for {formData.level} level
                </p>
              </FeeSection>
            )}

            <FormGroup>
              <label>Payment Method *</label>
              <PaymentOptions>
                <label>
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="Cash"
                    checked={formData.paymentMethod === 'Cash'}
                    onChange={handleChange}
                    required
                  />
                  💵 Cash
                </label>
                <label>
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="UPI"
                    checked={formData.paymentMethod === 'UPI'}
                    onChange={handleChange}
                    required
                  />
                  📱 UPI
                </label>
                <label>
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="Card"
                    checked={formData.paymentMethod === 'Card'}
                    onChange={handleChange}
                    required
                  />
                  💳 Card
                </label>
              </PaymentOptions>
            </FormGroup>

            <SubmitButton type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Submitting...' : 'Submit Enrollment'}
            </SubmitButton>
          </Form>
        </FormContainer>
      </div>
    </EnrollmentContainer>
  )
}

export default Enrollment