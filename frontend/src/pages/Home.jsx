import React from 'react'
import { Link } from 'react-router-dom'
import styled from 'styled-components'

const Hero = styled.section`
  background: linear-gradient(135deg, rgba(220, 20, 60, 0.8), rgba(34, 139, 34, 0.8)), 
              url('/src/public/semiclassical.jpg');
  background-size: cover;
  background-position: center;
  background-attachment: fixed;
  min-height: 90vh;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  color: var(--ivory);
  position: relative;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.3);
    z-index: 1;
  }
  
  @media (max-width: 768px) {
    background-attachment: scroll;
    min-height: 70vh;
  }
`

const HeroContent = styled.div`
  max-width: 900px;
  padding: 0 20px;
  position: relative;
  z-index: 2;
  
  h1 {
    font-size: 4rem;
    margin-bottom: 1.5rem;
    text-shadow: 3px 3px 6px rgba(0,0,0,0.7);
    font-weight: 700;
    letter-spacing: 2px;
    
    @media (max-width: 768px) {
      font-size: 2.8rem;
      letter-spacing: 1px;
    }
    
    @media (max-width: 480px) {
      font-size: 2.2rem;
    }
  }
  
  .tagline {
    font-size: 1.8rem;
    margin-bottom: 1.5rem;
    font-style: italic;
    color: var(--gold);
    text-shadow: 2px 2px 4px rgba(0,0,0,0.5);
    font-weight: 500;
    
    @media (max-width: 768px) {
      font-size: 1.4rem;
    }
    
    @media (max-width: 480px) {
      font-size: 1.2rem;
    }
  }
  
  .description {
    font-size: 1.2rem;
    margin-bottom: 2.5rem;
    line-height: 1.8;
    text-shadow: 1px 1px 2px rgba(0,0,0,0.5);
    max-width: 600px;
    margin-left: auto;
    margin-right: auto;
    
    @media (max-width: 768px) {
      font-size: 1.1rem;
      margin-bottom: 2rem;
    }
    
    @media (max-width: 480px) {
      font-size: 1rem;
    }
  }
`

const CTAButtons = styled.div`
  display: flex;
  gap: 1.5rem;
  justify-content: center;
  flex-wrap: wrap;
  margin-top: 3rem;
  
  .btn {
    padding: 15px 30px;
    font-size: 1.1rem;
    font-weight: 600;
    border-radius: 8px;
    text-transform: uppercase;
    letter-spacing: 1px;
    box-shadow: 0 4px 15px rgba(0,0,0,0.3);
    transition: all 0.3s ease;
    
    &:hover {
      transform: translateY(-3px);
      box-shadow: 0 6px 20px rgba(0,0,0,0.4);
    }
  }
  
  @media (max-width: 768px) {
    gap: 1rem;
    
    .btn {
      padding: 12px 24px;
      font-size: 1rem;
    }
  }
  
  @media (max-width: 480px) {
    flex-direction: column;
    align-items: center;
    
    .btn {
      width: 200px;
    }
  }
`

const Features = styled.section`
  padding: 6rem 0;
  background: linear-gradient(135deg, var(--warm-beige), var(--ivory));
  position: relative;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 2px;
    background: linear-gradient(90deg, var(--primary-maroon), var(--gold), var(--earthy-brown));
  }
  
  .section-title {
    text-align: center;
    margin-bottom: 3rem;
    
    h2 {
      font-size: 2.8rem;
      color: var(--primary-maroon);
      margin-bottom: 1rem;
      
      @media (max-width: 768px) {
        font-size: 2.2rem;
      }
    }
    
    p {
      font-size: 1.2rem;
      color: var(--light-text);
      max-width: 600px;
      margin: 0 auto;
      
      @media (max-width: 768px) {
        font-size: 1.1rem;
      }
    }
  }
`

const FeatureGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin-top: 3rem;
`

const FeatureCard = styled.div`
  background: var(--ivory);
  padding: 2.5rem;
  border-radius: 15px;
  text-align: center;
  box-shadow: 0 8px 25px rgba(0,0,0,0.15);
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
    box-shadow: 0 12px 35px rgba(0,0,0,0.2);
    
    &::before {
      left: 100%;
    }
  }
  
  .icon {
    font-size: 3.5rem;
    margin-bottom: 1.5rem;
    transition: transform 0.3s ease;
  }
  
  &:hover .icon {
    transform: scale(1.1);
  }
  
  h3 {
    color: var(--primary-maroon);
    margin-bottom: 1rem;
    font-size: 1.4rem;
  }
  
  p {
    color: var(--light-text);
    line-height: 1.7;
    font-size: 1rem;
  }
  
  @media (max-width: 768px) {
    padding: 2rem;
    
    .icon {
      font-size: 3rem;
    }
    
    h3 {
      font-size: 1.2rem;
    }
  }
`

const Home = () => {
  return (
    <>
      <Hero>
        <HeroContent>
          <h1>Nritya Kala Academy</h1>
          <p className="tagline">"Blending Tradition with Expression"</p>
          <p className="description">Experience the grace and beauty of semiclassical dance in our nurturing environment where tradition meets modern artistry</p>
          <CTAButtons>
            <Link to="/enrollment" className="btn btn-primary">Enroll Now</Link>
            <Link to="/courses" className="btn btn-secondary">View Classes</Link>
            <Link to="/contact" className="btn btn-primary">Contact Us</Link>
            <Link to="/login" className="btn btn-secondary">Login</Link>
          </CTAButtons>
        </HeroContent>
      </Hero>

      <Features>
        <div className="container">
          <div className="section-title">
            <h2>Why Choose Nritya Kala Academy?</h2>
            <p>Discover the art of semiclassical dance with expert guidance, traditional values, and modern teaching methods</p>
          </div>
          
          <FeatureGrid>
            <FeatureCard>
              <div className="icon">🎭</div>
              <h3>Expert Instruction</h3>
              <p>Learn from experienced gurus with deep knowledge of classical and semiclassical dance forms</p>
            </FeatureCard>
            
            <FeatureCard>
              <div className="icon">🏛️</div>
              <h3>Traditional Values</h3>
              <p>Immerse yourself in the rich cultural heritage while embracing modern expression</p>
            </FeatureCard>
            
            <FeatureCard>
              <div className="icon">👥</div>
              <h3>All Levels Welcome</h3>
              <p>From beginners to advanced dancers, we have programs tailored for every skill level</p>
            </FeatureCard>
            
            <FeatureCard>
              <div className="icon">💻</div>
              <h3>Flexible Learning</h3>
              <p>Choose from online, offline, or hybrid classes to fit your schedule and preferences</p>
            </FeatureCard>
          </FeatureGrid>
        </div>
      </Features>
    </>
  )
}

export default Home