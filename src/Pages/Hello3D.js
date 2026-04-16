import React from 'react';
import { FiArrowUpRight } from 'react-icons/fi';
import profileImage from '../images/profileimage.png';
import './Hello3D.css';

const stats = [
  { label: 'Years building', value: '3+' },
  { label: 'Projects shipped', value: '18' },
  { label: 'Primary stack', value: 'React / Node' }
];

const Hello3D = () => {
  return (
    <div className="hero-layout">
      <div className="hero-left">
        <p className="eyebrow">Software Engineer</p>
        <h1>Minimal design. Material depth. Real products.</h1>
        <p className="hero-description">
          I design and build polished web experiences with a clean, modern UI language and a strong focus on usable,
          scalable frontend architecture.
        </p>

        <div className="hero-cta-group">
          <a href="#projects" className="cta primary-cta">
            Explore Projects <FiArrowUpRight />
          </a>
          <a href="#contact" className="cta secondary-cta">
            Contact Me
          </a>
        </div>

        <div className="stat-grid">
          {stats.map((item) => (
            <article key={item.label} className="stat-card">
              <p>{item.label}</p>
              <h3>{item.value}</h3>
            </article>
          ))}
        </div>
      </div>

      <div className="hero-right">
        <div className="profile-card">
          <img src={profileImage} alt="Rajat Amate" className="profile-image" />
          <div className="profile-meta">
            <h3>Rajat Amate</h3>
            <p>Frontend & Full Stack Developer</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hello3D;
