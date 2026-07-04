import React from 'react';
import { Link } from 'react-router-dom';
import Hero from '../Components/Hero/Hero';
import './Pages.css';

export default function Home() {
  const featuredCourses = [
    {
      id: 1,
      title: "Complete Modern React & Next.js Bootcamp",
      category: "Development",
      duration: "42 Hours",
      lessons: "84 Lessons",
      instructor: "Dr. Rohan Sharma",
      price: "₹3,499",
      rating: "4.9",
      students: "12,450"
    },
    {
      id: 2,
      title: "UI/UX Design Masterclass: Figma to Production",
      category: "Design",
      duration: "28 Hours",
      lessons: "56 Lessons",
      instructor: "Neha Singhal",
      price: "₹2,999",
      rating: "4.8",
      students: "8,920"
    },
    {
      id: 3,
      title: "Artificial Intelligence & Deep Learning in Python",
      category: "AI & Data Science",
      duration: "54 Hours",
      lessons: "110 Lessons",
      instructor: "Prof. Amit Verma",
      price: "₹4,500",
      rating: "4.9",
      students: "15,100"
    }
  ];

  return (
    <div className="page-container">
      <Hero />

      {/* Features Section */}
      <section className="features-section section-padding">
        <div className="container">
          <h2 className="section-title">Why Learn with LearnBy India?</h2>
          <p className="section-subtitle">
            We provide a comprehensive learning ecosystem designed to accelerate your growth and build industry-ready skills.
          </p>

          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">
                <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                </svg>
              </div>
              <h3 className="feature-title">Interactive Learning</h3>
              <p className="feature-desc">
                Engage in live coding sessions, high-impact quizzes, and hand-on projects that build actual experience.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">
                <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                  <circle cx="9" cy="7" r="4"/>
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                  <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                </svg>
              </div>
              <h3 className="feature-title">Certified Mentors</h3>
              <p className="feature-desc">
                Learn from industry veterans working in top tech companies like Google, Microsoft, and Amazon.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">
                <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                  <line x1="16" y1="2" x2="16" y2="6"/>
                  <line x1="8" y1="2" x2="8" y2="6"/>
                  <line x1="3" y1="10" x2="21" y2="10"/>
                </svg>
              </div>
              <h3 className="feature-title">Flexible Schedule</h3>
              <p className="feature-desc">
                Study at your own pace with lifetime access to high-definition recorded lessons and study resources.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">
                <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                  <polyline points="22 4 12 14.01 9 11.01"/>
                </svg>
              </div>
              <h3 className="feature-title">Career Support</h3>
              <p className="feature-desc">
                Get mock interview prep, resume reviews, and placement assistance through our 200+ corporate hiring partners.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Courses Section */}
      <section className="section-padding" style={{ backgroundColor: 'var(--light)', borderTop: '1px solid var(--border-color)' }}>
        <div className="container">
          <h2 className="section-title">Explore Featured Courses</h2>
          <p className="section-subtitle">
            Start your learning journey with our top-rated, highly interactive classes and gain valuable skills.
          </p>

          <div className="courses-grid">
            {featuredCourses.map((course) => (
              <div className="course-card" key={course.id}>
                <div className="course-img-wrapper" style={{ 
                  background: course.category === 'Development' ? 'linear-gradient(135deg, #4f46e5, #0ea5e9)' :
                             course.category === 'Design' ? 'linear-gradient(135deg, #ec4899, #f43f5e)' :
                             'linear-gradient(135deg, #10b981, #059669)'
                }}>
                  {course.category}
                  <span className="course-badge">BEST SELLER</span>
                </div>
                <div className="course-content">
                  <div className="course-meta">
                    <span>⏱ {course.duration}</span>
                    <span>📚 {course.lessons}</span>
                  </div>
                  <h3 className="course-title">{course.title}</h3>
                  <div className="course-instructor">
                    <div className="instructor-avatar">
                      {course.instructor.split(' ').pop().charAt(0)}
                    </div>
                    <span>By {course.instructor}</span>
                  </div>
                  <div className="course-footer">
                    <span className="course-price">{course.price}</span>
                    <span className="course-rating">★ {course.rating} ({course.students})</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '50px' }}>
            <Link to="/courses" className="btn btn-primary">
              View All Courses
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
