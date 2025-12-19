import React from 'react'
import styled from 'styled-components'

const ScheduleContainer = styled.div`
  padding: 0;
  min-height: 80vh;
  background: linear-gradient(135deg, var(--ivory), var(--warm-beige));
`

const HeroSection = styled.section`
  background: linear-gradient(135deg, rgba(220, 20, 60, 0.9), rgba(34, 139, 34, 0.9));
  color: var(--ivory);
  padding: 6rem 0;
  text-align: center;
  position: relative;
  
  &::before {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 3px;
    background: linear-gradient(90deg, var(--gold), var(--primary-maroon), var(--earthy-brown));
  }
  
  h1 {
    font-size: 3.5rem;
    margin-bottom: 1.5rem;
    text-shadow: 2px 2px 4px rgba(0,0,0,0.5);
    
    @media (max-width: 768px) {
      font-size: 2.5rem;
    }
  }
  
  .subtitle {
    font-size: 1.3rem;
    max-width: 800px;
    margin: 0 auto;
    line-height: 1.7;
    text-shadow: 1px 1px 2px rgba(0,0,0,0.3);
    
    @media (max-width: 768px) {
      font-size: 1.1rem;
    }
  }
`

const Section = styled.section`
  padding: 5rem 0;
  
  &:nth-child(even) {
    background: rgba(255, 255, 255, 0.5);
  }
  
  h2 {
    color: var(--primary-maroon);
    margin-bottom: 3rem;
    text-align: center;
    font-size: 2.8rem;
    position: relative;
    
    &::after {
      content: '';
      position: absolute;
      bottom: -10px;
      left: 50%;
      transform: translateX(-50%);
      width: 80px;
      height: 3px;
      background: var(--gold);
    }
    
    @media (max-width: 768px) {
      font-size: 2.2rem;
    }
  }
  
  .intro {
    text-align: center;
    max-width: 800px;
    margin: 0 auto 3rem;
    font-size: 1.2rem;
    color: var(--light-text);
    line-height: 1.7;
    
    @media (max-width: 768px) {
      font-size: 1.1rem;
    }
  }
`

const ScheduleGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin-bottom: 3rem;
`

const TimeSlotCard = styled.div`
  background: var(--ivory);
  border-radius: 15px;
  padding: 0;
  box-shadow: 0 10px 30px rgba(0,0,0,0.15);
  border-top: 5px solid var(--gold);
  transition: all 0.4s ease;
  overflow: hidden;
  
  &:hover {
    transform: translateY(-8px);
    box-shadow: 0 15px 40px rgba(0,0,0,0.2);
  }
  
  .time-header {
    background: linear-gradient(135deg, var(--primary-maroon), var(--earthy-brown));
    color: var(--ivory);
    padding: 1.5rem;
    text-align: center;
    position: relative;
    
    &::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 60px;
      height: 2px;
      background: var(--gold);
    }
    
    h3 {
      margin-bottom: 0.8rem;
      font-size: 1.4rem;
      text-shadow: 1px 1px 2px rgba(0,0,0,0.3);
    }
    
    .time {
      font-size: 1.2rem;
      font-weight: 700;
      color: var(--gold);
      text-shadow: 1px 1px 2px rgba(0,0,0,0.3);
    }
  }
  
  .class-info {
    margin-bottom: 1.5rem;
    padding: 0 1.5rem;
    
    &:first-of-type {
      margin-top: 1.5rem;
    }
    
    .class-name {
      font-weight: 700;
      color: var(--earthy-brown);
      margin-bottom: 0.5rem;
      font-size: 1.1rem;
    }
    
    .details {
      color: var(--light-text);
      font-size: 1rem;
      line-height: 1.6;
    }
  }
  
  @media (max-width: 768px) {
    .time-header {
      padding: 1rem;
      
      h3 {
        font-size: 1.2rem;
      }
      
      .time {
        font-size: 1rem;
      }
    }
    
    .class-info {
      padding: 0 1rem;
      
      .class-name {
        font-size: 1rem;
      }
      
      .details {
        font-size: 0.9rem;
      }
    }
  }
`

const WeeklyTable = styled.div`
  background: var(--ivory);
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 15px 40px rgba(0,0,0,0.15);
  margin: 4rem 0;
  transition: transform 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 20px 50px rgba(0,0,0,0.2);
  }
`

const TableHeader = styled.div`
  background: linear-gradient(135deg, var(--primary-maroon), var(--earthy-brown));
  color: var(--ivory);
  padding: 2rem;
  text-align: center;
  position: relative;
  
  &::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 100px;
    height: 2px;
    background: var(--gold);
  }
  
  h3 {
    font-size: 1.8rem;
    text-shadow: 1px 1px 2px rgba(0,0,0,0.3);
    
    @media (max-width: 768px) {
      font-size: 1.4rem;
    }
  }
`

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  
  th, td {
    padding: 1.2rem;
    text-align: center;
    border-bottom: 2px solid var(--warm-beige);
    transition: background-color 0.3s ease;
  }
  
  th {
    background: linear-gradient(135deg, var(--gold), #DAA520);
    color: var(--dark-text);
    font-weight: 700;
    font-size: 1rem;
    text-transform: uppercase;
    letter-spacing: 1px;
    
    @media (max-width: 768px) {
      font-size: 0.8rem;
      padding: 0.8rem 0.3rem;
    }
  }
  
  td {
    color: var(--light-text);
    font-weight: 500;
    
    &:hover {
      background: rgba(255, 215, 0, 0.1);
    }
    
    .class {
      background: linear-gradient(135deg, var(--warm-beige), #CD853F);
      padding: 0.7rem;
      border-radius: 8px;
      margin: 0.3rem 0;
      font-size: 0.9rem;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
      transition: all 0.3s ease;
      
      &:hover {
        transform: translateY(-2px);
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
      }
      
      .level {
        font-weight: 700;
        color: var(--primary-maroon);
        display: block;
        margin-bottom: 0.2rem;
      }
    }
  }
  
  @media (max-width: 768px) {
    font-size: 0.7rem;
    
    th, td {
      padding: 0.5rem 0.2rem;
    }
    
    td .class {
      padding: 0.4rem;
      font-size: 0.7rem;
    }
  }
`

const InfoCard = styled.div`
  background: linear-gradient(135deg, var(--warm-beige), #CD853F);
  padding: 2.5rem;
  border-radius: 15px;
  margin: 3rem 0;
  box-shadow: 0 8px 25px rgba(0,0,0,0.1);
  border-left: 5px solid var(--gold);
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 12px 35px rgba(0,0,0,0.15);
  }
  
  h4 {
    color: var(--primary-maroon);
    margin-bottom: 1.5rem;
    font-size: 1.5rem;
    text-align: center;
    position: relative;
    
    &::after {
      content: '';
      position: absolute;
      bottom: -8px;
      left: 50%;
      transform: translateX(-50%);
      width: 50px;
      height: 2px;
      background: var(--gold);
    }
  }
  
  ul {
    padding-left: 0;
    
    li {
      margin-bottom: 0.8rem;
      color: var(--dark-text);
      position: relative;
      padding-left: 1.5rem;
      font-weight: 500;
      
      &::before {
        content: '✓';
        position: absolute;
        left: 0;
        color: var(--primary-maroon);
        font-weight: bold;
        font-size: 1.1rem;
      }
    }
  }
  
  @media (max-width: 768px) {
    padding: 2rem;
    
    h4 {
      font-size: 1.3rem;
    }
  }
`

const Schedule = () => {
  return (
    <ScheduleContainer>
      <HeroSection>
        <div className="container">
          <h1>Class Schedule</h1>
          <p className="subtitle">
            Our carefully planned schedule accommodates students of all ages and skill levels. 
            Choose the time slots that work best for your routine and embark on your dance journey.
          </p>
        </div>
      </HeroSection>
      
      <div className="container">

        <WeeklyTable>
          <TableHeader>
            <h3>Weekly Timetable</h3>
          </TableHeader>
          <Table>
            <thead>
              <tr>
                <th>Time</th>
                <th>Monday</th>
                <th>Tuesday</th>
                <th>Wednesday</th>
                <th>Thursday</th>
                <th>Friday</th>
                <th>Saturday</th>
                <th>Sunday</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>6:00 AM</strong></td>
                <td>
                  <div className="class">
                    <div className="level">Advanced</div>
                    Adult Batch
                  </div>
                </td>
                <td>-</td>
                <td>
                  <div className="class">
                    <div className="level">Advanced</div>
                    Adult Batch
                  </div>
                </td>
                <td>-</td>
                <td>
                  <div className="class">
                    <div className="level">Advanced</div>
                    Adult Batch
                  </div>
                </td>
                <td>
                  <div className="class">
                    <div className="level">Advanced</div>
                    Performance Prep
                  </div>
                </td>
                <td>-</td>
              </tr>
              <tr>
                <td><strong>8:00 AM</strong></td>
                <td>
                  <div className="class">
                    <div className="level">Beginner</div>
                    Adult Batch
                  </div>
                </td>
                <td>
                  <div className="class">
                    <div className="level">Intermediate</div>
                    Adult Batch
                  </div>
                </td>
                <td>
                  <div className="class">
                    <div className="level">Beginner</div>
                    Adult Batch
                  </div>
                </td>
                <td>
                  <div className="class">
                    <div className="level">Intermediate</div>
                    Adult Batch
                  </div>
                </td>
                <td>
                  <div className="class">
                    <div className="level">Beginner</div>
                    Adult Batch
                  </div>
                </td>
                <td>
                  <div className="class">
                    <div className="level">All Levels</div>
                    Weekend Special
                  </div>
                </td>
                <td>-</td>
              </tr>
              <tr>
                <td><strong>4:00 PM</strong></td>
                <td>
                  <div className="class">
                    <div className="level">Little Dancers</div>
                    Ages 4-8
                  </div>
                </td>
                <td>
                  <div className="class">
                    <div className="level">Young Artists</div>
                    Ages 9-15
                  </div>
                </td>
                <td>
                  <div className="class">
                    <div className="level">Little Dancers</div>
                    Ages 4-8
                  </div>
                </td>
                <td>
                  <div className="class">
                    <div className="level">Young Artists</div>
                    Ages 9-15
                  </div>
                </td>
                <td>
                  <div className="class">
                    <div className="level">Little Dancers</div>
                    Ages 4-8
                  </div>
                </td>
                <td>
                  <div className="class">
                    <div className="level">Kids Special</div>
                    All Ages
                  </div>
                </td>
                <td>
                  <div className="class">
                    <div className="level">Family Class</div>
                    All Ages
                  </div>
                </td>
              </tr>
              <tr>
                <td><strong>6:00 PM</strong></td>
                <td>
                  <div className="class">
                    <div className="level">Intermediate</div>
                    Teen/Adult
                  </div>
                </td>
                <td>
                  <div className="class">
                    <div className="level">Beginner</div>
                    Teen/Adult
                  </div>
                </td>
                <td>
                  <div className="class">
                    <div className="level">Intermediate</div>
                    Teen/Adult
                  </div>
                </td>
                <td>
                  <div className="class">
                    <div className="level">Beginner</div>
                    Teen/Adult
                  </div>
                </td>
                <td>
                  <div className="class">
                    <div className="level">Intermediate</div>
                    Teen/Adult
                  </div>
                </td>
                <td>-</td>
                <td>-</td>
              </tr>
            </tbody>
          </Table>
        </WeeklyTable>

        <ScheduleGrid>
          <TimeSlotCard>
            <div className="time-header">
              <h3>Morning Batches</h3>
              <div className="time">6:00 AM - 9:00 AM</div>
            </div>
            <div className="class-info">
              <div className="class-name">Early Bird Sessions</div>
              <div className="details">Perfect for working professionals and serious practitioners</div>
            </div>
            <div className="class-info">
              <div className="class-name">Advanced Training</div>
              <div className="details">Intensive sessions for advanced students</div>
            </div>
          </TimeSlotCard>

          <TimeSlotCard>
            <div className="time-header">
              <h3>Evening Batches</h3>
              <div className="time">4:00 PM - 8:00 PM</div>
            </div>
            <div className="class-info">
              <div className="class-name">Kids Classes</div>
              <div className="details">Age-appropriate sessions for children and teens</div>
            </div>
            <div className="class-info">
              <div className="class-name">Adult Classes</div>
              <div className="details">Convenient timing for working adults</div>
            </div>
          </TimeSlotCard>

          <TimeSlotCard>
            <div className="time-header">
              <h3>Weekend Special</h3>
              <div className="time">Saturday & Sunday</div>
            </div>
            <div className="class-info">
              <div className="class-name">Extended Sessions</div>
              <div className="details">Longer classes for comprehensive learning</div>
            </div>
            <div className="class-info">
              <div className="class-name">Family Classes</div>
              <div className="details">Learn together with family members</div>
            </div>
          </TimeSlotCard>
        </ScheduleGrid>

        <InfoCard>
          <h4>Important Information</h4>
          <ul>
            <li><strong>Class Duration:</strong> Little Dancers (45 min), Young Artists (60 min), Adults (75 min)</li>
            <li><strong>Batch Size:</strong> Maximum 12 students per batch for personalized attention</li>
            <li><strong>Make-up Classes:</strong> Available for missed sessions with prior notice</li>
            <li><strong>Holiday Schedule:</strong> Special arrangements during festivals and holidays</li>
            <li><strong>Online Classes:</strong> Available for all time slots with advance booking</li>
          </ul>
        </InfoCard>

        <InfoCard>
          <h4>Booking Guidelines</h4>
          <ul>
            <li>Classes must be booked at least 24 hours in advance</li>
            <li>Cancellations accepted up to 2 hours before class time</li>
            <li>Monthly packages offer better value and priority booking</li>
            <li>Trial classes available for new students</li>
            <li>Group discounts available for 3 or more students</li>
          </ul>
        </InfoCard>
      </div>
    </ScheduleContainer>
  )
}

export default Schedule