import React from 'react';
import './Pages.css';

export default function About() {
  const stats = [
    { value: "50,000+", label: "Graduated Students", color: "var(--primary)" },
    { value: "94%", label: "Placement Success Rate", color: "var(--accent)" },
    { value: "150+", label: "Hiring Partners", color: "var(--secondary)" },
    { value: "4.8/5", label: "Average Course Rating", color: "#f59e0b" }
  ];

  return (
    <div className="page-container">
      {/* Page Header */}
      <div className="page-header">
        <h1>About LearnBy India</h1>
        <p>Bridging the gap between academic education and industry readiness for learners nationwide.</p>
      </div>

      {/* Intro Section */}
      <section className="section-padding" style={{ backgroundColor: 'var(--white)' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '50px', alignItems: 'center' }}>
          {/* Text Info */}
          <div>
            <span style={{ color: 'var(--primary)', fontWeight: '700', textTransform: 'uppercase', fontSize: '13px', letterSpacing: '1px' }}>Our Mission</span>
            <h2 style={{ fontSize: '32px', fontWeight: '800', color: 'var(--dark)', marginTop: '8px', marginBottom: '20px', textAlign: 'left' }}>
              Empowering India's Next Generation of Innovators and Creators
            </h2>
            <p style={{ color: 'var(--text-main)', marginBottom: '20px', fontSize: '16px', lineHeight: '1.7' }}>
              LearnBy India was founded in 2024 with a single objective: to build a modern learning environment that provides high-quality, practical, and affordable tech and business education. We believe that learning shouldn't be passive or purely theoretical.
            </p>
            <p style={{ color: 'var(--text-muted)', fontSize: '15px', lineHeight: '1.7' }}>
              Our platform connects students directly with working professionals, developers, and product experts from leading multinational companies. Through hands-on live labs, project evaluations, and comprehensive career mentoring, we help students transition successfully into high-paying modern careers.
            </p>
          </div>

          {/* Graphical Frame */}
          <div style={{ position: 'relative', height: '350px', background: 'linear-gradient(135deg, rgba(79, 70, 229, 0.05) 0%, rgba(14, 165, 233, 0.05) 100%)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ position: 'absolute', width: '70%', height: '70%', background: 'linear-gradient(135deg, var(--primary), var(--secondary))', opacity: 0.15, borderRadius: '40% 60% 70% 30% / 40% 50% 60% 50%', filter: 'blur(10px)' }}></div>
            <div style={{ zIndex: 2, textAlign: 'center', padding: '30px' }}>
              <div style={{ fontSize: '48px', color: 'var(--primary)', marginBottom: '10px' }}>🇮🇳</div>
              <h3 style={{ fontSize: '20px', fontWeight: '800', color: 'var(--dark)', marginBottom: '10px' }}>Designed for India's Future</h3>
              <p style={{ fontSize: '14px', color: 'var(--text-muted)' }}>Tailored curricula, localized mentors, and affordable global standard content.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Counter Section */}
      <section className="section-padding" style={{ backgroundColor: 'var(--light)', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '30px', textAlign: 'center' }}>
            {stats.map((stat, index) => (
              <div key={index} style={{ padding: '30px 20px', backgroundColor: 'var(--white)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-sm)' }}>
                <div style={{ fontSize: '38px', fontWeight: '800', color: stat.color, marginBottom: '8px' }}>{stat.value}</div>
                <div style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-muted)' }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="section-padding" style={{ backgroundColor: 'var(--white)' }}>
        <div className="container">
          <h2 className="section-title">Our Pillars of Learning</h2>
          <p className="section-subtitle">We build every program around three core values designed to yield high employment outcomes.</p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px', marginTop: '20px' }}>
            <div style={{ padding: '30px', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: 'var(--primary)' }}></span>
                <h3 style={{ fontSize: '18px', fontWeight: '800', color: 'var(--dark)' }}>1. High-Impact Mentorship</h3>
              </div>
              <p style={{ color: 'var(--text-muted)', fontSize: '14px', lineHeight: '1.6' }}>
                Every program includes live interactive office hours with our veteran mentors. You are never left to learn in isolation; you get guidance on complex concepts whenever you need it.
              </p>
            </div>

            <div style={{ padding: '30px', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: 'var(--accent)' }}></span>
                <h3 style={{ fontSize: '18px', fontWeight: '800', color: 'var(--dark)' }}>2. Industry-Aligned Lab Projects</h3>
              </div>
              <p style={{ color: 'var(--text-muted)', fontSize: '14px', lineHeight: '1.6' }}>
                Our assignments reflect the exact challenges faced in professional tech workspaces. You will build, publish, and deploy production-grade software applications and design systems.
              </p>
            </div>

            <div style={{ padding: '30px', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: 'var(--secondary)' }}></span>
                <h3 style={{ fontSize: '18px', fontWeight: '800', color: 'var(--dark)' }}>3. Career Acceleration Path</h3>
              </div>
              <p style={{ color: 'var(--text-muted)', fontSize: '14px', lineHeight: '1.6' }}>
                From optimizing your GitHub profile to live mock HR and technical interviews, we work side-by-side with you to ensure you stand out during placement opportunities and recruitment loops.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
