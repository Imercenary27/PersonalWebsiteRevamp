import React from 'react';
import Hello3D from './Hello3D';
import './Dashboard.css';
import Projects from './Projects';

const contacts = [
  { label: 'Email', value: 'rajatamate.dev@gmail.com', href: 'mailto:rajatamate.dev@gmail.com' },
  { label: 'LinkedIn', value: 'linkedin.com/in/rajat-amate', href: 'https://www.linkedin.com/in/rajat-amate' },
  { label: 'GitHub', value: 'github.com/Imercenary27', href: 'https://github.com/Imercenary27' }
];

const Dashboard = () => {
  return (
    <main className="dashboard">
      <section id="home" className="panel-section hero-shell">
        <Hello3D />
      </section>

      <section id="projects" className="panel-section projects-shell">
        <Projects />
      </section>

      <section id="contact" className="panel-section contact-shell">
        <div className="section-heading">
          <p className="eyebrow">Let&apos;s Build</p>
          <h2>Contact</h2>
        </div>
        <div className="contact-grid">
          {contacts.map((contact) => (
            <a key={contact.label} href={contact.href} target="_blank" rel="noreferrer" className="contact-card">
              <span className="contact-label">{contact.label}</span>
              <span className="contact-value">{contact.value}</span>
            </a>
          ))}
        </div>
      </section>
    </main>
  );
};

export default Dashboard;
