import React from 'react'
import { Link } from 'react-router-dom'
import styled from 'styled-components'

const CoursesContainer = styled.div`
  padding: 4rem 0;
  min-height: 80vh;
`

const Section = styled.section`
  margin-bottom: 4rem;
  
  h2 {
    color: var(--primary-maroon);
    margin-bottom: 2rem;
    text-align: center;
    font-size: 2.5rem;
  }
  
  .intro {
    text-align: center;
    max-width: 800px;
    margin: 0 auto 3rem;
    font-size: 1.1rem;
    color: var(--light-text);
  }
`

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 2rem;
  margin-top: 3rem;
`

const CourseCard = styled.div`
  background: var(--ivory);
  border-radius: 15px;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(0,0,0,0.1);
  transition: transform 0.3s ease;
  border-top: 5px solid var(--gold);
  
  &:hover {
    transform: translateY(-5px);
  }
  
  .course-header {
    background: linear-gradient(135deg, var(--primary-maroon), var(--earthy-brown));
    color: var(--ivory);
    padding: 2rem;
    text-align: center;
    
    .icon {
      font-size: 3rem;
      margin-bottom: 1rem;
      display: block;
    }
    
    h3 {
      font-size: 1.5rem;
      margin-bottom: 0.5rem;
    }
    
    .level {
      background: var(--gold);
      color: var(--dark-text);
      padding: 0.3rem 1rem;
      border-radius: 20px;
      font-size: 0.9rem;
      font-weight: 600;
    }
  }
  
  .course-content {
    padding: 2rem;
    
    .features {
      list-style: none;
      margin: 1rem 0;
      
      li {
        padding: 0.5rem 0;
        color: var(--light-text);
        
        &:before {
          content: "✓";
          color: var(--gold);
          font-weight: bold;
          margin-right: 0.5rem;
        }
      }
    }
    
    .duration {
      background: var(--warm-beige);
      padding: 1rem;
      border-radius: 8px;
      margin: 1rem 0;
      text-align: center;
      font-weight: 600;
      color: var(--earthy-brown);
    }
  }
`

const ModeSection = styled.section`
  background: var(--warm-beige);
  padding: 3rem 0;
  margin: 4rem 0;
  
  h3 {
    color: var(--primary-maroon);
    text-align: center;
    margin-bottom: 2rem;
    font-size: 2rem;
  }
`

const ModeGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
`

const ModeCard = styled.div`
  background: var(--ivory);
  padding: 2rem;
  border-radius: 10px;
  text-align: center;
  box-shadow: 0 5px 15px rgba(0,0,0,0.1);
  
  .icon {
    font-size: 2.5rem;
    margin-bottom: 1rem;
    display: block;
  }
  
  h4 {
    color: var(--earthy-brown);
    margin-bottom: 1rem;
  }
`

const CTASection = styled.section`
  text-align: center;
  background: linear-gradient(135deg, var(--primary-maroon), var(--earthy-brown));
  color: var(--ivory);
  padding: 3rem 2rem;
  border-radius: 15px;
  
  h3 {
    margin-bottom: 1rem;
    font-size: 2rem;
  }
  
  p {
    margin-bottom: 2rem;
    font-size: 1.1rem;
  }
`

const Courses = () => {
  return (
    <CoursesContainer>
      <div className="container">
        <Section>
          <h2>Our Dance Courses</h2>
          <p className="intro">
            Discover the perfect course for your dance journey. From beginners taking their first steps 
            to advanced dancers refining their artistry, we offer comprehensive programs designed to 
            nurture your passion for semiclassical dance.
          </p>
        </Section>

        <Grid>
          <CourseCard>
            <div className="course-header">
              <span className="icon">🌱</span>
              <h3>Foundation Course</h3>
              <span className="level">Beginner</span>
            </div>
            <div className="course-content">
              <p>Perfect for those new to dance or wanting to build strong fundamentals.</p>
              <ul className="features">
                <li>Basic postures and positions</li>
                <li>Simple hand gestures (mudras)</li>
                <li>Rhythm and timing exercises</li>
                <li>Cultural context and history</li>
                <li>Flexibility and strength building</li>
              </ul>
              <div className="duration">
                Duration: 3 months | 2 classes per week
              </div>
            </div>
          </CourseCard>

          <CourseCard>
            <div className="course-header">
              <span className="icon">🎭</span>
              <h3>Intermediate Course</h3>
              <span className="level">Intermediate</span>
            </div>
            <div className="course-content">
              <p>For students with basic knowledge ready to explore more complex movements.</p>
              <ul className="features">
                <li>Advanced mudras and expressions</li>
                <li>Complex choreographic sequences</li>
                <li>Storytelling through dance</li>
                <li>Stage presence and performance</li>
                <li>Introduction to different styles</li>
              </ul>
              <div className="duration">
                Duration: 6 months | 3 classes per week
              </div>
            </div>
          </CourseCard>

          <CourseCard>
            <div className="course-header">
              <span className="icon">👑</span>
              <h3>Advanced Course</h3>
              <span className="level">Advanced</span>
            </div>
            <div className="course-content">
              <p>Master-level training for serious dancers seeking professional excellence.</p>
              <ul className="features">
                <li>Complex choreographic compositions</li>
                <li>Solo performance preparation</li>
                <li>Teaching methodology</li>
                <li>Competition preparation</li>
                <li>Professional development</li>
              </ul>
              <div className="duration">
                Duration: 12 months | 4 classes per week
              </div>
            </div>
          </CourseCard>
        </Grid>

        <Section>
          <h2>Age-Wise Batches</h2>
          <Grid>
            <CourseCard>
              <div className="course-header">
                <span className="icon">🧒</span>
                <h3>Little Dancers</h3>
                <span className="level">Ages 4-8</span>
              </div>
              <div className="course-content">
                <p>Fun-filled introduction to dance through games and creative movement.</p>
                <div className="duration">45 minutes per class</div>
              </div>
            </CourseCard>

            <CourseCard>
              <div className="course-header">
                <span className="icon">👧</span>
                <h3>Young Artists</h3>
                <span className="level">Ages 9-15</span>
              </div>
              <div className="course-content">
                <p>Structured learning with focus on technique and artistic development.</p>
                <div className="duration">60 minutes per class</div>
              </div>
            </CourseCard>

            <CourseCard>
              <div className="course-header">
                <span className="icon">👩</span>
                <h3>Adult Classes</h3>
                <span className="level">Ages 16+</span>
              </div>
              <div className="course-content">
                <p>Comprehensive training for adults at all skill levels.</p>
                <div className="duration">75 minutes per class</div>
              </div>
            </CourseCard>
          </Grid>
        </Section>

        <ModeSection>
          <div className="container">
            <h3>Learning Modes</h3>
            <ModeGrid>
              <ModeCard>
                <span className="icon">🏛️</span>
                <h4>Offline Classes</h4>
                <p>Traditional in-person learning with direct guidance and group interaction.</p>
              </ModeCard>

              <ModeCard>
                <span className="icon">💻</span>
                <h4>Online Classes</h4>
                <p>Learn from home with live interactive sessions and recorded practice materials.</p>
              </ModeCard>

              <ModeCard>
                <span className="icon">🔄</span>
                <h4>Hybrid Mode</h4>
                <p>Flexible combination of online and offline classes to suit your schedule.</p>
              </ModeCard>
            </ModeGrid>
          </div>
        </ModeSection>

        <CTASection>
          <h3>Ready to Begin Your Dance Journey?</h3>
          <p>Join our community of passionate dancers and discover the joy of semiclassical dance.</p>
          <Link to="/enrollment" className="btn btn-secondary">Enroll Now</Link>
        </CTASection>
      </div>
    </CoursesContainer>
  )
}

export default Courses