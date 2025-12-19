import React from 'react'
import styled from 'styled-components'

const FooterContainer = styled.footer`
  background: linear-gradient(135deg, var(--earthy-brown), var(--primary-maroon));
  color: var(--ivory);
  padding: 3rem 0 1rem;
  margin-top: auto;
`

const FooterContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  margin-bottom: 2rem;
`

const FooterSection = styled.div`
  h3 {
    color: var(--gold);
    margin-bottom: 1rem;
    font-size: 1.2rem;
  }
  
  p, a {
    color: var(--ivory);
    text-decoration: none;
    line-height: 1.8;
  }
  
  a:hover {
    color: var(--gold);
  }
`

const SocialLinks = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: 1rem;
  
  a {
    display: inline-block;
    padding: 0.5rem;
    background: var(--gold);
    color: var(--dark-text);
    border-radius: 50%;
    width: 40px;
    height: 40px;
    text-align: center;
    line-height: 30px;
    transition: transform 0.3s ease;
    
    &:hover {
      transform: translateY(-3px);
      background: var(--ivory);
    }
  }
`

const Copyright = styled.div`
  text-align: center;
  padding-top: 2rem;
  border-top: 1px solid var(--gold);
  color: var(--warm-beige);
`

const Footer = () => {
  return (
    <FooterContainer>
      <FooterContent>
        <FooterSection>
          <h3>Nritya Kala Academy</h3>
          <p>Blending Tradition with Expression</p>
          <p>Preserving the art of semiclassical dance through dedicated teaching and passionate learning.</p>
        </FooterSection>
        
        <FooterSection>
          <h3>Quick Links</h3>
          <p><a href="/about">About Us</a></p>
          <p><a href="/courses">Courses</a></p>
          <p><a href="/schedule">Schedule</a></p>
          <p><a href="/enrollment">Enrollment</a></p>
        </FooterSection>
        
        <FooterSection>
          <h3>Contact Info</h3>
          <p>📍 123 Dance Street, Cultural District</p>
          <p>📞 +91 98765 43210</p>
          <p>✉️ info@nrityakala.com</p>
        </FooterSection>
        
        <FooterSection>
          <h3>Follow Us</h3>
          <SocialLinks>
            <a href="#" aria-label="Instagram">📷</a>
            <a href="#" aria-label="YouTube">📺</a>
            <a href="#" aria-label="Facebook">📘</a>
          </SocialLinks>
        </FooterSection>
      </FooterContent>
      
      <Copyright>
        <p>&copy; 2024 Nritya Kala Academy. All rights reserved.</p>
      </Copyright>
    </FooterContainer>
  )
}

export default Footer