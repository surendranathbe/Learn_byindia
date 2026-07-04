import React, { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import logoImg from '../../assets/learn_byindia.png';
import './Navbar.css';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
    // Prevent scrolling when mobile menu is open
    if (!isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  };

  const closeMenu = () => {
    setIsOpen(false);
    document.body.style.overflow = 'unset';
  };

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container container">
        <Link to="/" className="navbar-logo" onClick={closeMenu}>
          <img src={logoImg} className="logo-icon" alt="LearnBy India Logo" />
          <span className="logo-text">LearnBy <span className="logo-accent">India</span></span>
        </Link>

        {/* Hamburger Menu Icon */}
        <button 
          className={`menu-toggle ${isOpen ? 'active' : ''}`} 
          onClick={toggleMenu} 
          aria-label="Toggle Navigation Menu"
          aria-expanded={isOpen}
        >
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </button>

        {/* Backdrop for mobile drawer */}
        {isOpen && <div className="nav-backdrop" onClick={closeMenu} style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          backgroundColor: 'rgba(15, 23, 42, 0.4)',
          backdropFilter: 'blur(4px)',
          zIndex: 1001
        }} />}

        {/* Navigation Links */}
        <div className={`nav-menu-wrapper ${isOpen ? 'open' : ''}`}>
          <ul className="nav-menu">
            <li className="nav-item">
              <NavLink to="/" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} onClick={closeMenu}>
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/about" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} onClick={closeMenu}>
                About
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/courses" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} onClick={closeMenu}>
                Courses
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/categories" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} onClick={closeMenu}>
                Categories
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/instructors" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} onClick={closeMenu}>
                Instructors
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/success-stories" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} onClick={closeMenu}>
                Success Stories
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/contact" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} onClick={closeMenu}>
                Contact
              </NavLink>
            </li>
          </ul>

          {/* Action Box on Right / Mobile Drawer Bottom */}
          <div className="nav-actions-container">
            <div className="nav-auth-box">
              <NavLink to="/login" className={({ isActive }) => `auth-link ${isActive ? 'active' : ''}`} onClick={closeMenu}>
                Login
              </NavLink>
              <span className="auth-separator">|</span>
              <NavLink to="/signup" className={({ isActive }) => `auth-link ${isActive ? 'active' : ''}`} onClick={closeMenu}>
                Sign Up
              </NavLink>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
