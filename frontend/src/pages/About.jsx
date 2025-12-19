import React from 'react'
import styled from 'styled-components'

const AboutContainer = styled.div`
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
  
  h3 {
    color: var(--earthy-brown);
    margin-bottom: 1.5rem;
    font-size: 1.8rem;
    
    @media (max-width: 768px) {
      font-size: 1.5rem;
    }
  }
  
  p {
    line-height: 1.8;
    margin-bottom: 1.5rem;
    color: var(--light-text);
    font-size: 1.1rem;
    
    @media (max-width: 768px) {
      font-size: 1rem;
    }
  }
`

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 3rem;
  margin-top: 3rem;
`

const Card = styled.div`
  background: var(--ivory);
  padding: 2.5rem;
  border-radius: 15px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.15);
  border-top: 5px solid var(--gold);
  transition: all 0.4s ease;
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255, 215, 0, 0.1), transparent);
    transition: left 0.6s ease;
  }
  
  &:hover {
    transform: translateY(-8px);
    box-shadow: 0 15px 40px rgba(0,0,0,0.2);
    
    &::before {
      left: 100%;
    }
  }
  
  .icon {
    font-size: 3rem;
    margin-bottom: 1.5rem;
    display: block;
    color: var(--primary-maroon);
    transition: transform 0.3s ease;
  }
  
  &:hover .icon {
    transform: scale(1.1);
  }
  
  h3 {
    color: var(--primary-maroon);
    margin-bottom: 1rem;
    font-size: 1.5rem;
  }
  
  p {
    color: var(--light-text);
    line-height: 1.7;
  }
  
  ul {
    li {
      color: var(--light-text);
      margin-bottom: 0.8rem;
      position: relative;
      padding-left: 1.5rem;
      
      &::before {
        content: '✓';
        position: absolute;
        left: 0;
        color: var(--gold);
        font-weight: bold;
      }
    }
  }
`

const About = () => {
  return (
    <AboutContainer>
      <HeroSection>
        <div className="container">
          <h1>About Nritya Kala Academy</h1>
          <p className="subtitle">
            Founded with a vision to preserve and promote the beautiful art of semiclassical dance, 
            Nritya Kala Academy stands as a beacon of cultural heritage and artistic expression.
          </p>
        </div>
      </HeroSection>
      
      <div className="container">

        <Section>
          <h3>Our History</h3>
          <p>
            Established in 2010, Nritya Kala Academy began as a small studio with a big dream - to make 
            the graceful art of semiclassical dance accessible to all. Over the years, we have grown into 
            a renowned institution, nurturing hundreds of students and preserving the rich traditions of 
            Indian classical dance while embracing contemporary expressions.
          </p>
          <p>
            Our journey started with just 10 students and has now expanded to serve over 200 dedicated 
            learners across different age groups and skill levels. We take pride in our contribution to 
            the cultural landscape of our community.
          </p>
        </Section>

        <Grid>
          <Card>
            <span className="icon">🎯</span>
            <h3>Our Mission</h3>
            <p>
              To provide authentic, high-quality semiclassical dance education that honors traditional 
              values while encouraging individual artistic expression. We strive to create confident, 
              skilled dancers who carry forward the legacy of Indian classical arts.
            </p>
          </Card>

          <Card>
            <span className="icon">👁️</span>
            <h3>Our Vision</h3>
            <p>
              To be the leading academy for semiclassical dance education, recognized for excellence 
              in teaching, cultural preservation, and artistic innovation. We envision a world where 
              the beauty of Indian dance forms continues to inspire and unite people across cultures.
            </p>
          </Card>

          <Card>
            <span className="icon">🕉️</span>
            <h3>Our Philosophy</h3>
            <p>
              We believe that dance is not just movement, but a spiritual journey that connects the 
              body, mind, and soul. Our teaching philosophy emphasizes discipline, dedication, and 
              devotion - the three pillars that support true artistic growth.
            </p>
          </Card>
        </Grid>

        <Section>
          <h3>Experience & Achievements</h3>
          <Grid>
            <Card>
              <span className="icon">🏆</span>
              <h3>Awards & Recognition</h3>
              <ul style={{paddingLeft: '1.5rem'}}>
                <li>Best Cultural Institution Award 2022</li>
                <li>Excellence in Dance Education 2021</li>
                <li>Community Service Recognition 2020</li>
                <li>Traditional Arts Preservation Award 2019</li>
              </ul>
            </Card>

            <Card>
              <span className="icon">📊</span>
              <h3>Our Impact</h3>
              <ul style={{paddingLeft: '1.5rem'}}>
                <li>500+ Students Trained</li>
                <li>50+ Public Performances</li>
                <li>15+ Years of Excellence</li>
                <li>20+ Cultural Events Organized</li>
              </ul>
            </Card>
          </Grid>
        </Section>
      </div>
    </AboutContainer>
  )
}

export default About