import React from 'react';
import './Pages.css';

export default function SuccessStories() {
  const successList = [
    {
      id: 1,
      name: "Aarav Patel",
      role: "Software Developer at Microsoft",
      transition: "QA Engineer ➔ Full Stack Developer",
      text: "LearnBy India's React and Next.js bootcamp completely changed my path. The live coding labs and mentor evaluations gave me the concrete coding confidence to crack the technical interview at Microsoft.",
      avatar: "AP"
    },
    {
      id: 2,
      name: "Riya Sen",
      role: "UX Designer at Razorpay",
      transition: "Graphic Designer ➔ Product UI/UX Designer",
      text: "The Figma masterclass course was highly rigorous. The instructor's deep feedback on my designs allowed me to construct an amazing portfolio. Razorpay hired me before I even finished the program!",
      avatar: "RS"
    },
    {
      id: 3,
      name: "Karan Johar",
      role: "Data Analyst at Deloitte",
      transition: "Mechanical Graduate ➔ Data Scientist",
      text: "Coming from a mechanical engineering stream, coding felt impossible. Prof. Amit Verma's course broke down Python and neural systems with absolute clarity. The career team helped optimize my profile.",
      avatar: "KJ"
    },
    {
      id: 4,
      name: "Pooja Hegde",
      role: "DevOps Engineer at TCS",
      transition: "Systems Admin ➔ Cloud DevOps Engineer",
      text: "The Docker and Kubernetes sessions were extremely practical. Setting up standard CI/CD pipelines in live environments gave me exact answers during technical rounds. TCS hired me with a 70% hike!",
      avatar: "PH"
    },
    {
      id: 5,
      name: "Sunil Dutt",
      role: "Associate PM at Paytm",
      transition: "Sales Associate ➔ Associate Product Manager",
      text: "Siddharth Mehta's classes are incredible. They cover actual product strategies, product teardowns, and mock product design tests. I transitioned from sales to product engineering in 6 months.",
      avatar: "SD"
    }
  ];

  return (
    <div className="page-container">
      {/* Page Header */}
      <div className="page-header">
        <h1>Student Success Stories</h1>
        <p>Real career transitions from our alumni who landed high-impact roles at top companies.</p>
      </div>

      <section className="section-padding">
        <div className="container">
          {/* Transition Summary Metric Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '30px', marginBottom: '60px' }}>
            <div style={{ textAlign: 'center', padding: '30px', backgroundColor: 'var(--white)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ fontSize: '38px', fontWeight: '800', color: 'var(--primary)' }}>₹14.2 LPA</div>
              <div style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-muted)', marginTop: '4px' }}>Average Salary Package</div>
            </div>
            <div style={{ textAlign: 'center', padding: '30px', backgroundColor: 'var(--white)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ fontSize: '38px', fontWeight: '800', color: 'var(--accent)' }}>210%</div>
              <div style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-muted)', marginTop: '4px' }}>Highest Salary Hike</div>
            </div>
            <div style={{ textAlign: 'center', padding: '30px', backgroundColor: 'var(--white)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ fontSize: '38px', fontWeight: '800', color: 'var(--secondary)' }}>200+</div>
              <div style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-muted)', marginTop: '4px' }}>Global Hiring Partnerships</div>
            </div>
          </div>

          <h2 className="section-title" style={{ marginBottom: '40px' }}>What Our Graduates Say</h2>
          <div className="stories-grid">
            {successList.map((story) => (
              <div className="story-card" key={story.id}>
                <span className="quote-icon">“</span>
                <p className="story-text">{story.text}</p>
                <div style={{ fontSize: '11px', fontWeight: '800', color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '14px', backgroundColor: 'rgba(16, 185, 129, 0.1)', display: 'inline-block', padding: '4px 8px', borderRadius: '4px' }}>
                  {story.transition}
                </div>
                <div className="story-user">
                  <div className="story-avatar">
                    {story.avatar}
                  </div>
                  <div>
                    <h4 className="story-name">{story.name}</h4>
                    <span className="story-role">{story.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
