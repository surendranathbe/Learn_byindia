import React from 'react';
import './Pages.css';

export default function Categories() {
  const categoriesList = [
    {
      id: 1,
      title: "Software Development",
      count: "148 Courses",
      desc: "Master coding languages like JavaScript, Python, Java, Go, and framework technologies like React, Next.js, and Node.js.",
      icon: (
        <svg width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
          <polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>
        </svg>
      )
    },
    {
      id: 2,
      title: "UI/UX & Graphic Design",
      count: "82 Courses",
      desc: "Learn wireframing, typography, prototyping, Figma tools, motion design, design systems, and visual identity branding.",
      icon: (
        <svg width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
          <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z"/>
          <path d="M12 18C15.3137 18 18 15.3137 18 12C18 8.68629 15.3137 6 12 6C8.68629 6 6 8.68629 6 12C6 15.3137 8.68629 18 12 18Z"/>
          <path d="M12 14C13.1046 14 14 13.1046 14 12C14 10.8954 13.1046 10 12 10C10.8954 10 10 10.8954 10 12C10 13.1046 10.8954 14 12 14Z"/>
        </svg>
      )
    },
    {
      id: 3,
      title: "Data Science, AI & ML",
      count: "95 Courses",
      desc: "Dive deep into Machine Learning models, Deep Learning architectures, PyTorch, TensorFlow, Pandas, SQL, and LLMs.",
      icon: (
        <svg width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
          <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
          <polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/>
        </svg>
      )
    },
    {
      id: 4,
      title: "Business & Management",
      count: "64 Courses",
      desc: "Acquire leadership qualities, Agile methodologies, Product Management framework, Financial Analytics, and Strategy.",
      icon: (
        <svg width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
          <rect x="2" y="7" width="20" height="14" rx="2" ry="2"/>
          <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
        </svg>
      )
    },
    {
      id: 5,
      title: "Cybersecurity & DevOps",
      count: "50 Courses",
      desc: "Secure software architectures, explore Docker, Kubernetes, AWS configurations, CI/CD pipelines, and ethical hacking.",
      icon: (
        <svg width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
          <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
          <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
        </svg>
      )
    },
    {
      id: 6,
      title: "Digital Marketing",
      count: "44 Courses",
      desc: "Learn SEO optimization, PPC Google Ads campaign creation, Social Media management, copywriting, and email marketing pipelines.",
      icon: (
        <svg width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
          <path d="M12 20h9M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>
        </svg>
      )
    }
  ];

  return (
    <div className="page-container">
      {/* Page Header */}
      <div className="page-header">
        <h1>Course Categories</h1>
        <p>Choose from our specialized learning paths to deep dive into your preferred industry domain.</p>
      </div>

      <section className="section-padding">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '30px' }}>
            {categoriesList.map((cat) => (
              <div className="category-card" key={cat.id}>
                <div className="category-icon">
                  {cat.icon}
                </div>
                <h3 className="category-title">{cat.title}</h3>
                <span className="category-count">{cat.count}</span>
                <p style={{ fontSize: '14px', color: 'var(--text-muted)', marginTop: '16px', lineHeight: '1.6' }}>
                  {cat.desc}
                </p>
                <button style={{ marginTop: '24px', fontSize: '13px', fontWeight: '700', color: 'var(--primary)', borderBottom: '2px solid transparent', paddingBottom: '2px' }} className="hover-underline">
                  Browse Catalog →
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
