import React, { useState } from 'react';
import './Pages.css';

export default function Courses() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const coursesData = [
    {
      id: 1,
      title: "Complete Modern React & Next.js Bootcamp",
      category: "Development",
      duration: "42 Hours",
      lessons: "84 Lessons",
      instructor: "Dr. Rohan Sharma",
      price: "₹3,499",
      rating: "4.9",
      students: "12.4k",
      level: "Beginner to Advanced"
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
      students: "8.9k",
      level: "Intermediate"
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
      students: "15.1k",
      level: "Advanced"
    },
    {
      id: 4,
      title: "Complete Python Developer Course: Build 15 Projects",
      category: "Development",
      duration: "38 Hours",
      lessons: "72 Lessons",
      instructor: "Dr. Rohan Sharma",
      price: "₹1,999",
      rating: "4.7",
      students: "24.5k",
      level: "Beginner"
    },
    {
      id: 5,
      title: "Product Management Foundations & Strategy",
      category: "Business",
      duration: "20 Hours",
      lessons: "35 Lessons",
      instructor: "Siddharth Mehta",
      price: "₹2,499",
      rating: "4.6",
      students: "5.3k",
      level: "Beginner to Intermediate"
    },
    {
      id: 6,
      title: "Advanced Data Structure & Algorithms (DSA) Bootcamp",
      category: "Development",
      duration: "65 Hours",
      lessons: "130 Lessons",
      instructor: "Vikram Malhotra",
      price: "₹3,999",
      rating: "4.9",
      students: "18.2k",
      level: "Advanced"
    },
    {
      id: 7,
      title: "Design Systems with Figma & Token Architectures",
      category: "Design",
      duration: "18 Hours",
      lessons: "28 Lessons",
      instructor: "Neha Singhal",
      price: "₹2,199",
      rating: "4.8",
      students: "4.1k",
      level: "Advanced"
    },
    {
      id: 8,
      title: "Data Science & Machine Learning: Zero to Mastery",
      category: "AI & Data Science",
      duration: "48 Hours",
      lessons: "95 Lessons",
      instructor: "Prof. Amit Verma",
      price: "₹3,800",
      rating: "4.8",
      students: "10.4k",
      level: "Beginner to Advanced"
    }
  ];

  const categories = ['All', 'Development', 'Design', 'Business', 'AI & Data Science'];

  const filteredCourses = coursesData.filter(course => {
    const matchesCategory = selectedCategory === 'All' || course.category === selectedCategory;
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          course.instructor.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="page-container">
      {/* Page Header */}
      <div className="page-header">
        <h1>Course Catalog</h1>
        <p>Explore our extensive range of courses led by industry experts. Up-skill today to advance your career.</p>
      </div>

      <section className="section-padding">
        <div className="container">
          {/* Search bar and Filters */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '40px', gap: '20px' }}>
            <div style={{ width: '100%', maxWidth: '500px', position: 'relative' }}>
              <input 
                type="text" 
                className="form-control" 
                placeholder="Search by course name or instructor..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{ paddingLeft: '45px', borderRadius: '50px', backgroundColor: 'var(--white)' }}
              />
              <svg 
                style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} 
                width="20" 
                height="20" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                viewBox="0 0 24 24"
              >
                <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
              </svg>
            </div>

            <div className="filter-tabs">
              {categories.map((category) => (
                <button
                  key={category}
                  className={`filter-tab ${selectedCategory === category ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Courses Grid */}
          {filteredCourses.length > 0 ? (
            <div className="courses-grid">
              {filteredCourses.map((course) => (
                <div className="course-card" key={course.id}>
                  <div className="course-img-wrapper" style={{ 
                    background: course.category === 'Development' ? 'linear-gradient(135deg, #4f46e5, #0ea5e9)' :
                               course.category === 'Design' ? 'linear-gradient(135deg, #ec4899, #f43f5e)' :
                               course.category === 'Business' ? 'linear-gradient(135deg, #f59e0b, #d97706)' :
                               'linear-gradient(135deg, #10b981, #059669)'
                  }}>
                    {course.category}
                    <span className="course-badge">{course.level}</span>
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
          ) : (
            <div style={{ textAlign: 'center', padding: '60px 24px', backgroundColor: 'var(--white)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
              <div style={{ fontSize: '48px', marginBottom: '16px' }}>🔍</div>
              <h3 style={{ fontSize: '20px', fontWeight: '800', color: 'var(--dark)', marginBottom: '8px' }}>No Courses Found</h3>
              <p style={{ color: 'var(--text-muted)' }}>Try resetting your category filters or updating your search query term.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
