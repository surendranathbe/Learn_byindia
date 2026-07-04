import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Pages.css';

export default function Signup() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [agree, setAgree] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!agree) {
      alert("Please agree to the Terms of Service.");
      return;
    }
    console.log("Signup details submitted:", { name, email, password });
    setSuccess(true);
    setName('');
    setEmail('');
    setPassword('');
    setAgree(false);
    setTimeout(() => setSuccess(false), 5000);
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card glass-effect">
        <div className="auth-header">
          <div style={{ display: 'inline-flex', padding: '12px', borderRadius: '12px', backgroundColor: 'var(--primary-light)', color: 'var(--primary)', marginBottom: '16px' }}>
            <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
              <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
              <circle cx="9" cy="7" r="4"/>
              <line x1="19" y1="8" x2="19" y2="14"/>
              <line x1="16" y1="11" x2="22" y2="11"/>
            </svg>
          </div>
          <h2 className="auth-title">Create Account</h2>
          <p className="auth-subtitle">Join LearnBy India to start learning tech and design</p>
        </div>

        {success && (
          <div style={{ backgroundColor: 'rgba(16, 185, 129, 0.1)', color: 'var(--accent)', padding: '12px 16px', borderRadius: 'var(--radius-md)', marginBottom: '20px', fontSize: '14px', fontWeight: '600', textAlign: 'center' }}>
            ✓ Account Created! Please Sign In.
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label" htmlFor="signup-name">Full Name</label>
            <input 
              type="text" 
              id="signup-name" 
              className="form-control" 
              placeholder="E.g., Surendranath"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="signup-email">Email Address</label>
            <input 
              type="email" 
              id="signup-email" 
              className="form-control" 
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="signup-password">Password</label>
            <input 
              type="password" 
              id="signup-password" 
              className="form-control" 
              placeholder="Create strong password (min 6 chars)"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', marginBottom: '24px' }}>
            <input 
              type="checkbox" 
              id="agree-terms" 
              checked={agree}
              onChange={(e) => setAgree(e.target.checked)}
              style={{ cursor: 'pointer', width: '16px', height: '16px', marginTop: '3px' }} 
              required
            />
            <label htmlFor="agree-terms" style={{ fontSize: '13px', color: 'var(--text-muted)', cursor: 'pointer', userSelect: 'none', lineHeight: '1.4' }}>
              I agree to the <a href="#" style={{ color: 'var(--primary)', fontWeight: '600' }}>Terms of Service</a> and <a href="#" style={{ color: 'var(--primary)', fontWeight: '600' }}>Privacy Policy</a>.
            </label>
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Register Now</button>
        </form>

        <div className="auth-footer">
          Already have an account? <Link to="/login">Sign In</Link>
        </div>
      </div>
    </div>
  );
}
