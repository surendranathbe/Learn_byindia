import React, { useState } from 'react';
import './Pages.css';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate API call
    console.log("Contact form submitted:", formData);
    setSubmitted(true);
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: ''
    });
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="page-container">
      {/* Page Header */}
      <div className="page-header">
        <h1>Contact Us</h1>
        <p>Have questions about courses, pricing, or placements? Reach out and our team will support you.</p>
      </div>

      <section className="section-padding">
        <div className="container contact-grid">
          {/* Info Column */}
          <div className="contact-info-col">
            <div className="contact-card">
              <div className="contact-card-icon">
                <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
              </div>
              <div className="contact-card-details">
                <h3>Call Us</h3>
                <p>+91 98765 43210</p>
                <p>Mon - Sat: 9:00 AM to 6:00 PM</p>
              </div>
            </div>

            <div className="contact-card">
              <div className="contact-card-icon">
                <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
              </div>
              <div className="contact-card-details">
                <h3>Email Support</h3>
                <p>support@learnbyindia.com</p>
                <p>admissions@learnbyindia.com</p>
              </div>
            </div>

            <div className="contact-card">
              <div className="contact-card-icon">
                <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
              </div>
              <div className="contact-card-details">
                <h3>Our Headquarters</h3>
                <p>Sector-62, Noida, Uttar Pradesh, PIN-201301</p>
                <p>India</p>
              </div>
            </div>
          </div>

          {/* Form Column */}
          <div className="contact-form-card">
            <h2 style={{ fontSize: '24px', fontWeight: '800', color: 'var(--dark)', marginBottom: '24px' }}>Send Us a Message</h2>
            
            {submitted && (
              <div style={{ backgroundColor: 'rgba(16, 185, 129, 0.1)', color: 'var(--accent)', padding: '16px', borderRadius: 'var(--radius-md)', marginBottom: '24px', fontSize: '15px', fontWeight: '600' }}>
                ✓ Thank you! Your message has been sent successfully. We will get back to you within 24 hours.
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label" htmlFor="contact-name">Full Name</label>
                <input 
                  type="text" 
                  id="contact-name" 
                  name="name" 
                  className="form-control" 
                  placeholder="Enter your name" 
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="contact-email">Email Address</label>
                <input 
                  type="email" 
                  id="contact-email" 
                  name="email" 
                  className="form-control" 
                  placeholder="Enter your email" 
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="contact-subject">Subject</label>
                <input 
                  type="text" 
                  id="contact-subject" 
                  name="subject" 
                  className="form-control" 
                  placeholder="Topic of inquiry" 
                  value={formData.subject}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="contact-message">Message</label>
                <textarea 
                  id="contact-message" 
                  name="message" 
                  rows="5" 
                  className="form-control" 
                  placeholder="How can we help you?" 
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Send Message</button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
