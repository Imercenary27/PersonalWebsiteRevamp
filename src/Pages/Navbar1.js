import React, { useEffect, useState } from 'react';
import { FaHome, FaEnvelope, FaProjectDiagram } from 'react-icons/fa';
import { HiSparkles } from 'react-icons/hi2';
import './Navbar.css';

const navItems = [
  { href: '#home', label: 'Home', icon: <FaHome className="nav-icon" /> },
  { href: '#projects', label: 'Projects', icon: <FaProjectDiagram className="nav-icon" /> },
  { href: '#contact', label: 'Contact', icon: <FaEnvelope className="nav-icon" /> }
];

const Navbar1 = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <a href="#home" className="brand-link">
        <span className="brand-chip">
          <HiSparkles />
        </span>
        <span className="brand-text">Rajat Amate</span>
      </a>
      <ul className="nav-links">
        {navItems.map((item) => (
          <li key={item.href}>
            <a href={item.href} className="nav-link">
              {item.icon}
              <span>{item.label}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navbar1;
