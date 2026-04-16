import React from 'react';
import { FaGithub } from 'react-icons/fa';
import { FiExternalLink } from 'react-icons/fi';
import './Projects.css';

const projects = [
  {
    id: 1,
    title: 'AI Interview Coach',
    description: 'A responsive coaching app that gives structured interview simulations and smart feedback loops.',
    technologies: ['React', 'Node.js', 'OpenAI API'],
    github: 'https://github.com/Imercenary27',
    live: '#'
  },
  {
    id: 2,
    title: 'Portfolio Analytics Dashboard',
    description: 'A clean KPI dashboard with real-time filtering and beautiful data storytelling for stakeholders.',
    technologies: ['React', 'Chart.js', 'Express'],
    github: 'https://github.com/Imercenary27',
    live: '#'
  },
  {
    id: 3,
    title: 'Campus Placement Portal',
    description: 'A full-stack platform to streamline applications, interview tracking, and recruiter collaboration.',
    technologies: ['MongoDB', 'React', 'Node.js'],
    github: 'https://github.com/Imercenary27',
    live: '#'
  }
];

const Projects = () => {
  return (
    <div className="projects-container">
      <div className="section-heading">
        <p className="eyebrow">Featured Work</p>
        <h2>Projects</h2>
      </div>
      <div className="projects-grid">
        {projects.map((project) => (
          <article key={project.id} className="project-card">
            <div className="project-content">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="project-tech">
                {project.technologies.map((tech) => (
                  <span key={tech} className="tech-tag">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
            <div className="project-links">
              <a href={project.github} target="_blank" rel="noreferrer" className="project-link muted-link">
                <FaGithub /> Code
              </a>
              <a href={project.live} className="project-link accent-link">
                <FiExternalLink /> Live
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export default Projects;
