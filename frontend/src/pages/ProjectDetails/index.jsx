import React from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt, FaArrowLeft, FaDatabase, FaCogs } from "react-icons/fa";
import Layout from "../../layouts";
import { projects } from "../../data/projects";
import "./ProjectDetails.css";

const ProjectDetails = () => {
  const { id } = useParams();
  const project = projects.find((p) => p.id === id);

  if (!project) {
    return (
      <Layout>
        <div className="container" style={{ padding: "100px 1.5rem", textAlign: "center" }}>
          <h2>Project Not Found</h2>
          <p>The project you are looking for does not exist.</p>
          <Link to="/projects" style={{ color: "var(--accent)", fontWeight: "600" }}>Back to Projects</Link>
        </div>
      </Layout>
    );
  }

  const { title, details, technologies, githubUrl, liveUrl } = project;

  return (
    <Layout>
      <section className="project-details-section">
        {/* Banner Section */}
        <div className="project-banner" style={{ backgroundImage: `linear-gradient(to bottom, rgba(8,6,13,0.3), rgba(8,6,13,0.9)), url(${details.bannerUrl})` }}>
          <div className="banner-content container">
            <Link to="/projects" className="back-link">
              <FaArrowLeft /> Back to Projects
            </Link>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              {title}
            </motion.h1>
            <div className="banner-links">
              {githubUrl && (
                <a href={githubUrl} target="_blank" rel="noopener noreferrer" className="banner-link-btn">
                  <FaGithub /> GitHub Code
                </a>
              )}
              {liveUrl && (
                <a href={liveUrl} target="_blank" rel="noopener noreferrer" className="banner-link-btn primary-style">
                  <FaExternalLinkAlt /> Live Demo
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Details Grid */}
        <div className="details-container container">
          <div className="details-main-flow">
            {/* Overview */}
            <div className="details-card glass-card">
              <h3>Overview</h3>
              <p>{details.overview}</p>
            </div>

            {/* Problem Statement */}
            <div className="details-card glass-card">
              <h3>Problem Statement</h3>
              <p>{details.problemStatement}</p>
            </div>

            {/* Workflow / Steps */}
            <div className="details-card glass-card">
              <h3>Workflow & Execution Pipeline</h3>
              <ol className="workflow-list">
                {details.workflow.map((step, idx) => (
                  <li key={idx}>
                    <span className="step-num">{idx + 1}</span>
                    <p>{step}</p>
                  </li>
                ))}
              </ol>
            </div>

            {/* Screenshots / Demos */}
            {details.screenshots && details.screenshots.length > 0 && (
              <div className="details-card glass-card">
                <h3>Visual Demonstration</h3>
                <div className="screenshots-gallery">
                  {details.screenshots.map((shot, idx) => (
                    <img key={idx} src={shot} alt={`${title} screenshot`} className="project-screenshot" />
                  ))}
                </div>
              </div>
            )}

            {/* Future Scope */}
            <div className="details-card glass-card">
              <h3>Future Scope</h3>
              <p>{details.futureScope}</p>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="details-sidebar">
            {/* Tech Stack */}
            <div className="sidebar-card glass-card">
              <h3><FaCogs /> Technologies Used</h3>
              <div className="sidebar-tech-chips">
                {technologies.map((tech, idx) => (
                  <span key={idx} className="sidebar-tech-chip">{tech}</span>
                ))}
              </div>
            </div>

            {/* Dataset Info */}
            <div className="sidebar-card glass-card">
              <h3><FaDatabase /> Ingested Dataset</h3>
              <p>{details.dataset}</p>
            </div>

            {/* Key Features */}
            <div className="sidebar-card glass-card">
              <h3>Key Features</h3>
              <ul className="features-list">
                {details.features.map((feat, idx) => (
                  <li key={idx}>{feat}</li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </Layout>
  );
};

export default ProjectDetails;
