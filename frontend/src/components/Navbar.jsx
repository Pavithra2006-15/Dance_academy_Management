import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import styled from 'styled-components'

const Nav = styled.nav`
  background: linear-gradient(135deg, var(--primary-maroon), var(--earthy-brown));
  padding: 1rem 0;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
  position: sticky;
  top: 0;
  z-index: 100;
`

const NavContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
`

const Logo = styled(Link)`
  font-family: 'Playfair Display', serif;
  font-size: 1.8rem;
  font-weight: 700;
  color: var(--gold);
  text-decoration: none;
  
  &:hover {
    color: var(--ivory);
  }
`

const NavLinks = styled.ul`
  display: flex;
  list-style: none;
  gap: 2rem;
  
  @media (max-width: 768px) {
    display: ${props => props.isOpen ? 'flex' : 'none'};
    flex-direction: column;
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    background: linear-gradient(135deg, var(--primary-maroon), var(--earthy-brown));
    padding: 1.5rem;
    gap: 1rem;
    box-shadow: 0 5px 15px rgba(0,0,0,0.3);
    border-radius: 0 0 10px 10px;
    z-index: 1000;
  }
`

const NavLink = styled(Link)`
  color: var(--ivory);
  text-decoration: none;
  font-weight: 500;
  transition: color 0.3s ease;
  
  &:hover {
    color: var(--gold);
  }
`

const MenuToggle = styled.button`
  display: none;
  background: none;
  border: 2px solid var(--gold);
  color: var(--ivory);
  font-size: 1.2rem;
  cursor: pointer;
  padding: 0.5rem;
  border-radius: 5px;
  transition: all 0.3s ease;
  
  &:hover {
    background: var(--gold);
    color: var(--dark-text);
  }
  
  @media (max-width: 768px) {
    display: block;
  }
`

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [isAdmin, setIsAdmin] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    const token = localStorage.getItem('token')
    const userRole = localStorage.getItem('userRole')
    setIsLoggedIn(!!token)
    setIsAdmin(userRole === 'admin')
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('userRole')
    setIsLoggedIn(false)
    setIsAdmin(false)
    navigate('/')
  }

  return (
    <Nav>
      <NavContainer>
        <Logo to="/">Nritya Kala</Logo>
        <MenuToggle onClick={() => setIsOpen(!isOpen)}>
          ☰
        </MenuToggle>
        <NavLinks isOpen={isOpen}>
          {!isAdmin && (
            <>
              <li><NavLink to="/" onClick={() => setIsOpen(false)}>Home</NavLink></li>
              <li><NavLink to="/about" onClick={() => setIsOpen(false)}>About</NavLink></li>
              <li><NavLink to="/instructor" onClick={() => setIsOpen(false)}>Guru</NavLink></li>
              <li><NavLink to="/courses" onClick={() => setIsOpen(false)}>Courses</NavLink></li>
              <li><NavLink to="/schedule" onClick={() => setIsOpen(false)}>Schedule</NavLink></li>
              <li><NavLink to="/enrollment" onClick={() => setIsOpen(false)}>Enroll</NavLink></li>
              <li><NavLink to="/contact" onClick={() => setIsOpen(false)}>Contact</NavLink></li>
            </>
          )}
          {isLoggedIn ? (
            <li><NavLink as="button" onClick={handleLogout} style={{background: 'none', border: 'none', cursor: 'pointer'}}>Logout</NavLink></li>
          ) : (
            <li><NavLink to="/login" onClick={() => setIsOpen(false)}>Login</NavLink></li>
          )}
        </NavLinks>
      </NavContainer>
    </Nav>
  )
}

export default Navbar