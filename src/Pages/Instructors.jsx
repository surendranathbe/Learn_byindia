import React from 'react';
import './Pages.css';

export default function Instructors() {
  const instructorsList = [
    {
      id: 1,
      name: "Dr. Rohan Sharma",
      role: "Lead Software Architect",
      company: "Ex-Google, Staff Engineer",
      bio: "Rohan has over 14 years of experience building scalable systems. He specializes in React, Node.js, and cloud architecture solutions.",
      courses: "18 Courses",
      students: "120k+ Students",
      avatar: "RS"
    },
    {
      id: 2,
      name: "Neha Singhal",
      role: "Head of Product Design",
      company: "Ex-Figma, Lead Designer",
      bio: "Neha is passionate about designing user-centric interfaces. She has guided design systems for top unicorn tech startups in India.",
      courses: "12 Courses",
      students: "85k+ Students",
      avatar: "NS"
    },
    {
      id: 3,
      name: "Prof. Amit Verma",
      role: "AI & Machine Learning Researcher",
      company: "Ex-IIT Delhi Professor",
      bio: "Amit has published multiple papers on Neural Networks and computer vision. He simplifies advanced machine learning for students.",
      courses: "15 Courses",
      students: "95k+ Students",
      avatar: "AV"
    },
    {
      id: 4,
      name: "Siddharth Mehta",
      role: "Principal Product Manager",
      company: "Ex-Amazon, Director of PM",
      bio: "Siddharth has launched major consumer products. He teaches product development strategy, roadmap execution, and Agile dynamics.",
      courses: "8 Courses",
      students: "42k+ Students",
      avatar: "SM"
    },
    {
      id: 5,
      name: "Vikram Malhotra",
      role: "Algorithms & DSA Expert",
      company: "Ex-Microsoft Tech Lead",
      bio: "Vikram is a competitive coding champion. He helps learners master complex data structures and nail FAANG recruitment cycles.",
      courses: "10 Courses",
      students: "65k+ Students",
      avatar: "VM"
    }
  ];

  return (
    <div className="page-container">
      {/* Page Header */}
      <div className="page-header">
        <h1>Meet Our Expert Instructors</h1>
        <p>Learn directly from industry staff engineers, lead product designers, and academic researchers.</p>
      </div>

      <section className="section-padding">
        <div className="container">
          <div className="instructors-grid">
            {instructorsList.map((inst) => (
              <div className="instructor-card" key={inst.id}>
                <div className="instructor-img">
                  {inst.avatar}
                </div>
                <h3 className="instructor-name">{inst.name}</h3>
                <span className="instructor-role">{inst.role}</span>
                <div style={{ fontSize: '12px', fontWeight: '700', color: 'var(--text-muted)', marginBottom: '14px', backgroundColor: 'var(--light)', padding: '4px 10px', borderRadius: '4px', display: 'inline-block' }}>
                  {inst.company}
                </div>
                <p className="instructor-bio">{inst.bio}</p>
                <div className="instructor-stats">
                  <span>📚 {inst.courses}</span>
                  <span>👥 {inst.students}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
