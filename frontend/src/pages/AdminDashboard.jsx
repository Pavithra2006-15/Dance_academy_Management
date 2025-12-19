import React from 'react'
import { Link } from 'react-router-dom'
import styled from 'styled-components'

const DashboardContainer = styled.div`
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

const AdminDashboard = () => {

  return (
    <DashboardContainer>
      <div className="container">
        <Header>
          <h1>Admin Dashboard</h1>
          <p>Manage academy operations</p>
        </Header>

        <StatsGrid>
          <Link to="/admin/students" style={{textDecoration: 'none'}}>
            <StatCard style={{cursor: 'pointer', transition: 'transform 0.3s ease'}}>
              <h3>👥</h3>
              <p>Student Enrollments</p>
              <small style={{color: 'var(--light-text)'}}>Manage applications & approvals</small>
            </StatCard>
          </Link>
          
          <Link to="/admin/revenue" style={{textDecoration: 'none'}}>
            <StatCard style={{cursor: 'pointer', transition: 'transform 0.3s ease'}}>
              <h3>💰</h3>
              <p>Revenue Analytics</p>
              <small style={{color: 'var(--light-text)'}}>Track earnings by course</small>
            </StatCard>
          </Link>
          
          <Link to="/admin/contacts" style={{textDecoration: 'none'}}>
            <StatCard style={{cursor: 'pointer', transition: 'transform 0.3s ease'}}>
              <h3>💬</h3>
              <p>Contact Messages</p>
              <small style={{color: 'var(--light-text)'}}>Reply to user inquiries</small>
            </StatCard>
          </Link>
        </StatsGrid>
      </div>
    </DashboardContainer>
  )
}

export default AdminDashboard