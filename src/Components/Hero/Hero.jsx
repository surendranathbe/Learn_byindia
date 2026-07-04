import React from 'react';
import { Link } from 'react-router-dom';
import './Hero.css';

export default function Hero() {
  return (
    <header className="hero-section">
      <div className="container hero-grid">
        {/* Left Side Info */}
        <div className="hero-content animate-fade-in">
          <div className="hero-tag">
            <span>✨ Spark Your Future</span>
          </div>
          <h1 className="hero-title">
            Unlock Premium Education <span>Anytime, Anywhere</span>
          </h1>
          <p className="hero-desc">
            Learn from top experts in Development, Business, Design, and Data Science. Get certified, join a community of 50,000+ ambitious students, and kickstart your dream career.
          </p>
          <div className="hero-ctas">
            <Link to="/courses" className="btn btn-primary">
              Explore Courses
            </Link>
            <Link to="/about" className="btn btn-secondary">
              Learn More
            </Link>
          </div>
          
          <div className="hero-stats">
            <div className="stat-item">
              <span className="stat-num">50k<span>+</span></span>
              <span className="stat-label">Active Learners</span>
            </div>
            <div className="stat-item">
              <span className="stat-num">400<span>+</span></span>
              <span className="stat-label">Premium Courses</span>
            </div>
            <div className="stat-item">
              <span className="stat-num">120<span>+</span></span>
              <span className="stat-label">Expert Mentors</span>
            </div>
          </div>
        </div>

        {/* Right Side Illustration */}
        <div className="hero-visual animate-fade-in" style={{ animationDelay: '0.2s' }}>
          <div className="hero-blob"></div>
          
          {/* Main Visual Box */}
          <div className="hero-card-container">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <span style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#ef4444' }}></span>
                  <span style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#eab308' }}></span>
                  <span style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#22c55e' }}></span>
                </div>
                <span style={{ fontSize: '12px', fontWeight: 'bold', color: 'var(--primary)', backgroundColor: 'var(--primary-light)', padding: '4px 8px', borderRadius: '4px' }}>LIVE CLASS</span>
              </div>
              <div className="card-decoration-line accent"></div>
              <div className="card-decoration-line"></div>
              <div className="card-decoration-line short"></div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '24px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--light)' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'linear-gradient(135deg, #a5b4fc, #818cf8)', display: 'flex', alignItems: 'center', justifycontent: 'center', fontWeight: 'bold', color: 'white', fontSize: '14px' }}>JS</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 'bold', fontSize: '13px', color: 'var(--dark)' }}>Full Stack Web Developer</div>
                  <div style={{ height: '6px', backgroundColor: '#e2e8f0', borderRadius: '3px', marginTop: '6px', overflow: 'hidden' }}>
                    <div style={{ width: '75%', height: '100%', backgroundColor: 'var(--accent)' }}></div>
                  </div>
                </div>
                <span style={{ fontSize: '12px', fontWeight: '700', color: 'var(--accent)' }}>75%</span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--light)' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'linear-gradient(135deg, #fbcfe8, #f472b6)', display: 'flex', alignItems: 'center', justifycontent: 'center', fontWeight: 'bold', color: 'white', fontSize: '14px' }}>UI</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 'bold', fontSize: '13px', color: 'var(--dark)' }}>UI/UX Design Essentials</div>
                  <div style={{ height: '6px', backgroundColor: '#e2e8f0', borderRadius: '3px', marginTop: '6px', overflow: 'hidden' }}>
                    <div style={{ width: '40%', height: '100%', backgroundColor: 'var(--primary)' }}></div>
                  </div>
                </div>
                <span style={{ fontSize: '12px', fontWeight: '700', color: 'var(--primary)' }}>40%</span>
              </div>
            </div>
          </div>

          {/* Floating Badges */}
          <div className="floating-badge badge-1">
            <div className="badge-icon">
              <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              </svg>
            </div>
            <div className="badge-info">
              <span className="badge-title">Verified Certificate</span>
              <span className="badge-desc">100% Accredited</span>
            </div>
          </div>

          <div className="floating-badge badge-2">
            <div className="badge-icon success">
              <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                <path d="M22 11.08V12a10 10 0 11-5.93-9.14"/>
                <polyline points="22 4 12 14.01 9 11.01"/>
              </svg>
            </div>
            <div className="badge-info">
              <span className="badge-title">Interactive Labs</span>
              <span className="badge-desc">Build Real-World Code</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
