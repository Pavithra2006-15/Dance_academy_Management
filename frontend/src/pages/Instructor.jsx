import React from 'react'
import styled from 'styled-components'

const InstructorContainer = styled.div`
  padding: 0;
  min-height: 80vh;
  background: linear-gradient(135deg, var(--ivory), var(--warm-beige));
`

const HeroSection = styled.section`
  background: linear-gradient(135deg, rgba(220, 20, 60, 0.9), rgba(34, 139, 34, 0.9));
  color: var(--ivory);
  padding: 4rem 0;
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
    margin-bottom: 1rem;
    text-shadow: 2px 2px 4px rgba(0,0,0,0.5);
    
    @media (max-width: 768px) {
      font-size: 2.5rem;
    }
  }
  
  .subtitle {
    font-size: 1.3rem;
    text-shadow: 1px 1px 2px rgba(0,0,0,0.3);
    
    @media (max-width: 768px) {
      font-size: 1.1rem;
    }
  }
`

const ProfileSection = styled.section`
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 5rem;
  padding: 6rem 0;
  align-items: center;
  background: rgba(255, 255, 255, 0.7);
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 3rem;
    text-align: center;
    padding: 4rem 0;
  }
`

const ImagePlaceholder = styled.div`
  width: 100%;
  height: 500px;
  background: url('/src/public/Birju-maharaj.jpg') center/cover;
  border-radius: 20px;
  box-shadow: 0 15px 40px rgba(0,0,0,0.3);
  position: relative;
  overflow: hidden;
  transition: transform 0.4s ease;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(45deg, rgba(220, 20, 60, 0.1), rgba(34, 139, 34, 0.1));
    opacity: 0;
    transition: opacity 0.4s ease;
  }
  
  &:hover {
    transform: scale(1.02);
    
    &::before {
      opacity: 1;
    }
  }
  
  @media (max-width: 768px) {
    height: 400px;
  }
`

const ProfileInfo = styled.div`
  h1 {
    color: var(--primary-maroon);
    margin-bottom: 1rem;
    font-size: 2.5rem;
  }
  
  .title {
    color: var(--gold);
    font-size: 1.3rem;
    font-weight: 600;
    margin-bottom: 2rem;
  }
  
  p {
    line-height: 1.8;
    margin-bottom: 1rem;
    color: var(--light-text);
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
    font-size: 1.5rem;
  }
`

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin-top: 2rem;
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
    font-size: 1.4rem;
  }
  
  ul {
    padding-left: 0;
    
    li {
      margin-bottom: 0.8rem;
      color: var(--light-text);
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

const Instructor = () => {
  return (
    <InstructorContainer>
      <HeroSection>
        <div className="container">
          <h1>Meet Our Guru</h1>
          <p className="subtitle">Learn from a master of semiclassical dance</p>
        </div>
      </HeroSection>
      
      <div className="container">
        <ProfileSection>
          <ImagePlaceholder>
            
          </ImagePlaceholder>
          
          <ProfileInfo>
            <h1>Guru Birju Maharaj</h1>
            <p className="title">Principal Instructor & Founder</p>
            <p>
              With over 20 years of dedicated practice and 15 years of teaching experience, 
              Guru Birju Maharaj is a renowned artist in the field of semiclassical dance. 
              Her passion for preserving traditional art forms while encouraging creative 
              expression has inspired countless students.
            </p>
            <p>
              A disciple of legendary masters, she brings authentic knowledge combined with 
              modern teaching methodologies to create an enriching learning experience for 
              students of all ages and backgrounds.
            </p>
          </ProfileInfo>
        </ProfileSection>

        <Section>
          <h2>Training & Background</h2>
          <Grid>
            <Card>
              <span className="icon">🎓</span>
              <h3>Education</h3>
              <ul>
                <li>Master's in Performing Arts - Bharatiya Vidya Bhavan</li>
                <li>Diploma in Classical Dance - Kalakshetra Foundation</li>
                <li>Advanced Certification in Semiclassical Forms</li>
                <li>Teacher Training Certification - Sangeet Natak Akademi</li>
              </ul>
            </Card>

            <Card>
              <span className="icon">🙏</span>
              <h3>Gurus & Institutions</h3>
              <ul>
                <li>Padma Shri Dr. Sonal Mansingh - Bharatanatyam</li>
                <li>Guru Kelucharan Mohapatra - Odissi</li>
                <li>Kalakshetra Foundation, Chennai</li>
                <li>Bharatiya Kala Kendra, Delhi</li>
              </ul>
            </Card>

            <Card>
              <span className="icon">🎭</span>
              <h3>Specializations</h3>
              <ul>
                <li>Bharatanatyam-based Semiclassical</li>
                <li>Odissi Fusion</li>
                <li>Contemporary Indian Dance</li>
                <li>Bollywood Classical Fusion</li>
              </ul>
            </Card>
          </Grid>
        </Section>

        <Section>
          <h2>Teaching Approach</h2>
          <Card style={{maxWidth: '800px', margin: '0 auto'}}>
            <p>
              "Dance is the language of the soul. My teaching philosophy centers around nurturing 
              each student's individual expression while maintaining the sanctity of traditional forms. 
              I believe in creating a supportive environment where students can explore their creativity 
              while building strong technical foundations."
            </p>
            <br />
            <p>
              <strong>Key Teaching Principles:</strong>
            </p>
            <ul>
              <li>Personalized attention to each student's learning pace</li>
              <li>Balance between traditional discipline and creative freedom</li>
              <li>Emphasis on understanding the cultural context of movements</li>
              <li>Progressive skill building from basic to advanced levels</li>
              <li>Integration of storytelling and emotional expression</li>
            </ul>
          </Card>
        </Section>

        <Section>
          <h2>Awards & Performances</h2>
          <Grid>
            <Card>
              <span className="icon">🏆</span>
              <h3>Awards & Recognition</h3>
              <ul>
                <li>Natya Ratna Award - 2023</li>
                <li>Best Choreographer - State Cultural Festival 2022</li>
                <li>Excellence in Teaching - Dance Academy Awards 2021</li>
                <li>Cultural Ambassador - India Cultural Center 2020</li>
              </ul>
            </Card>

            <Card>
              <span className="icon">🎪</span>
              <h3>Notable Performances</h3>
              <ul>
                <li>Solo Recital - Kennedy Center, Washington DC</li>
                <li>Featured Artist - Khajuraho Dance Festival</li>
                <li>Lead Performer - Konark Dance Festival</li>
                <li>Cultural Exchange Program - Singapore Arts Festival</li>
              </ul>
            </Card>
          </Grid>
        </Section>
      </div>
    </InstructorContainer>
  )
}

export default Instructor