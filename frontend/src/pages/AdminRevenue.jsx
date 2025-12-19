import React, { useState, useEffect } from 'react'
import axios from 'axios'
import styled from 'styled-components'

const RevenueContainer = styled.div`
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

const AdminRevenue = () => {
  const [revenue, setRevenue] = useState({
    Beginner: 0,
    Intermediate: 0,
    Advanced: 0,
    total: 0
  })

  useEffect(() => {
    fetchRevenue()
  }, [])

  const fetchRevenue = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/enroll')
      setRevenue(response.data.revenue)
    } catch (error) {
      console.error('Error fetching revenue:', error)
    }
  }

  return (
    <RevenueContainer>
      <div className="container">
        <Header>
          <h1>Revenue Analytics</h1>
          <p>Track academy earnings by course level</p>
        </Header>

        <StatsGrid>
          <StatCard>
            <h3>₹{revenue.total.toLocaleString()}</h3>
            <p>Total Revenue</p>
          </StatCard>
          <StatCard>
            <h3>₹{revenue.Beginner.toLocaleString()}</h3>
            <p>Beginner Revenue</p>
          </StatCard>
          <StatCard>
            <h3>₹{revenue.Intermediate.toLocaleString()}</h3>
            <p>Intermediate Revenue</p>
          </StatCard>
          <StatCard>
            <h3>₹{revenue.Advanced.toLocaleString()}</h3>
            <p>Advanced Revenue</p>
          </StatCard>
        </StatsGrid>
      </div>
    </RevenueContainer>
  )
}

export default AdminRevenue