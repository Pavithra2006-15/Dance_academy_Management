import React, { useState, useEffect } from 'react'
import axios from 'axios'
import styled from 'styled-components'

const StudentsContainer = styled.div`
  padding: 2rem 0;
  min-height: 80vh;
`

const Header = styled.div`
  background: linear-gradient(135deg, var(--primary-maroon), var(--earthy-brown));
  color: var(--ivory);
  padding: 2rem;
  border-radius: 10px;
  margin-bottom: 2rem;
  text-align: center;
`

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  margin-bottom: 2rem;
`

const StatCard = styled.div`
  background: var(--ivory);
  padding: 1.5rem;
  border-radius: 10px;
  text-align: center;
  box-shadow: 0 5px 15px rgba(0,0,0,0.1);
  border-top: 4px solid var(--gold);
  
  h3 {
    color: var(--primary-maroon);
    font-size: 2rem;
    margin-bottom: 0.5rem;
  }
  
  p {
    color: var(--light-text);
  }
`

const EnrollmentsList = styled.div`
  background: var(--ivory);
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 5px 15px rgba(0,0,0,0.1);
`

const ListHeader = styled.div`
  background: var(--earthy-brown);
  color: var(--ivory);
  padding: 1rem;
  font-weight: 600;
`

const EnrollmentItem = styled.div`
  padding: 1rem;
  border-bottom: 1px solid var(--warm-beige);
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr 120px;
  gap: 1rem;
  align-items: center;
  
  &:last-child {
    border-bottom: none;
  }
  
  .status {
    padding: 0.3rem 0.8rem;
    border-radius: 20px;
    font-size: 0.8rem;
    font-weight: 600;
    text-align: center;
    
    &.pending {
      background: #fff3cd;
      color: #856404;
    }
    
    &.approved {
      background: #d4edda;
      color: #155724;
    }
    
    &.rejected {
      background: #f8d7da;
      color: #721c24;
    }
  }
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 0.5rem;
  }
`

const ActionButton = styled.button`
  padding: 0.4rem 0.8rem;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  font-size: 0.8rem;
  margin: 0 0.2rem;
  
  &.approve {
    background: var(--earthy-brown);
    color: white;
  }
  
  &.reject {
    background: var(--primary-maroon);
    color: white;
  }
  
  &:hover {
    opacity: 0.8;
  }
`

const AdminStudents = () => {
  const [enrollments, setEnrollments] = useState([])
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    approved: 0,
    rejected: 0
  })

  useEffect(() => {
    fetchEnrollments()
  }, [])

  const fetchEnrollments = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/enroll')
      setEnrollments(response.data.enrollments)
      
      const total = response.data.enrollments.length
      const pending = response.data.enrollments.filter(e => e.status === 'pending').length
      const approved = response.data.enrollments.filter(e => e.status === 'approved').length
      const rejected = response.data.enrollments.filter(e => e.status === 'rejected').length
      
      setStats({ total, pending, approved, rejected })
    } catch (error) {
      console.error('Error fetching enrollments:', error)
    }
  }

  const updateEnrollmentStatus = async (id, status) => {
    try {
      await axios.patch(`http://localhost:5000/api/enroll/${id}`, { status })
      fetchEnrollments()
    } catch (error) {
      console.error('Error updating enrollment:', error)
    }
  }

  return (
    <StudentsContainer>
      <div className="container">
        <Header>
          <h1>Student Enrollments</h1>
          <p>Manage student applications and approvals</p>
        </Header>

        <StatsGrid>
          <StatCard>
            <h3>{stats.total}</h3>
            <p>Total Enrollments</p>
          </StatCard>
          <StatCard>
            <h3>{stats.pending}</h3>
            <p>Pending Approval</p>
          </StatCard>
          <StatCard>
            <h3>{stats.approved}</h3>
            <p>Approved Students</p>
          </StatCard>
          <StatCard>
            <h3>{stats.rejected}</h3>
            <p>Rejected</p>
          </StatCard>
        </StatsGrid>

        <EnrollmentsList>
          <ListHeader>
            Student Enrollments
          </ListHeader>
          
          {enrollments.map((enrollment) => (
            <EnrollmentItem key={enrollment._id}>
              <div>
                <strong>{enrollment.studentName}</strong> (Age: {enrollment.age})<br />
                <small>{enrollment.email} | {enrollment.phone}</small><br />
                <small>Fee: {enrollment.feePlan} | Payment: {enrollment.paymentMethod}</small>
              </div>
              <div>{enrollment.level}</div>
              <div>{enrollment.mode}</div>
              <div className={`status ${enrollment.status || 'pending'}`}>
                {enrollment.status || 'Pending'}
              </div>
              <div>
                {(!enrollment.status || enrollment.status === 'pending') && (
                  <>
                    <ActionButton 
                      className="approve"
                      onClick={() => updateEnrollmentStatus(enrollment._id, 'approved')}
                    >
                      ✓ Approve
                    </ActionButton>
                    <ActionButton 
                      className="reject"
                      onClick={() => updateEnrollmentStatus(enrollment._id, 'rejected')}
                    >
                      ✗ Reject
                    </ActionButton>
                  </>
                )}
              </div>
            </EnrollmentItem>
          ))}
          
          {enrollments.length === 0 && (
            <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--light-text)' }}>
              No enrollments found
            </div>
          )}
        </EnrollmentsList>
      </div>
    </StudentsContainer>
  )
}

export default AdminStudents