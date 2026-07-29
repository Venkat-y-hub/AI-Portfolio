import React, { useState } from "react";
import { motion } from "framer-motion";
import { personalInfo } from "../../data/personalInfo";
import { education } from "../../data/education";
import { experience } from "../../data/experience";
import { FaGraduationCap, FaBriefcase, FaUser } from "react-icons/fa";
import "./About.css";

const About = () => {
  const [activeTab, setActiveTab] = useState("profile");

  const tabContent = {
    profile: (
      <motion.div
        key="profile"
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -15 }}
        transition={{ duration: 0.4 }}
        className="tab-pane"
      >
        <h3>Career Objective</h3>
        <p className="career-objective">
          To leverage my expertise in Machine Learning and Generative AI to design and deploy high-performance, intelligent systems that solve real-world industry problems while maintaining clean, scalable software architecture.
        </p>
        <h3>Professional Bio</h3>
        <p>{personalInfo.about}</p>
        <div className="personal-details-grid">
          <div className="detail-item">
            <strong>Location:</strong> <span>{personalInfo.location}</span>
          </div>
          <div className="detail-item">
            <strong>Email:</strong> <span>{personalInfo.email}</span>
          </div>
          <div className="detail-item">
            <strong>Specialization:</strong> <span>GenAI, Deep Learning, Predictive Modeling</span>
          </div>
        </div>
      </motion.div>
    ),
    education: (
      <motion.div
        key="education"
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -15 }}
        transition={{ duration: 0.4 }}
        className="tab-pane"
      >
        {education.map((edu) => (
          <div key={edu.id} className="about-card education-card glass-card">
            <div className="card-header">
              <FaGraduationCap className="card-icon" />
              <div>
                <h4>{edu.degree}</h4>
                <h5>{edu.institution}</h5>
              </div>
            </div>
            <span className="card-duration">{edu.duration}</span>
            <p className="card-grade"><strong>{edu.grade}</strong></p>
            <p>{edu.description}</p>
          </div>
        ))}
      </motion.div>
    ),
    experience: (
      <motion.div
        key="experience"
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -15 }}
        transition={{ duration: 0.4 }}
        className="tab-pane"
      >
        {experience.map((exp) => (
          <div key={exp.id} className="about-card experience-card glass-card">
            <div className="card-header">
              <FaBriefcase className="card-icon" />
              <div>
                <h4>{exp.role}</h4>
                <h5>{exp.company}</h5>
              </div>
            </div>
            <span className="card-duration">{exp.duration}</span>
            <p>{exp.description}</p>
            <div className="card-tags">
              {exp.skills.map((skill, index) => (
                <span key={index} className="tech-tag">{skill}</span>
              ))}
            </div>
          </div>
        ))}
      </motion.div>
    ),
  };

  return (
    <section className="about-section" id="about">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        
        <div className="about-grid">
          {/* Left panel: Tab headers */}
          <div className="about-tabs-container">
            <button
              className={`about-tab-btn ${activeTab === "profile" ? "active" : ""}`}
              onClick={() => setActiveTab("profile")}
            >
              <FaUser /> Profile Details
            </button>
            <button
              className={`about-tab-btn ${activeTab === "experience" ? "active" : ""}`}
              onClick={() => setActiveTab("experience")}
            >
              <FaBriefcase /> Work History
            </button>
            <button
              className={`about-tab-btn ${activeTab === "education" ? "active" : ""}`}
              onClick={() => setActiveTab("education")}
            >
              <FaGraduationCap /> Education
            </button>
          </div>

          {/* Right panel: Tab content */}
          <div className="about-tab-content glass-card">
            {tabContent[activeTab]}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
