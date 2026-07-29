import React from "react";
import { motion } from "framer-motion";
import { experience } from "../../data/experience";
import { FaBriefcase } from "react-icons/fa";
import "./Experience.css";

const Experience = () => {
  return (
    <section className="experience-section" id="experience">
      <div className="container">
        <h2 className="section-title">Professional Experience</h2>
        <p className="experience-subtitle">My professional roadmap in machine learning engineering and data analytics.</p>

        <div className="timeline-container">
          <div className="timeline-line"></div>

          {experience.map((exp, index) => (
            <motion.div
              key={exp.id}
              className={`timeline-item ${index % 2 === 0 ? "left" : "right"}`}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, ease: "easeOut" }}
            >
              <div className="timeline-badge">
                <FaBriefcase />
              </div>
              
              <div className="timeline-content glass-card">
                <span className="timeline-date">{exp.duration}</span>
                <h3 className="timeline-role">{exp.role}</h3>
                <h4 className="timeline-company">{exp.company}</h4>
                <p className="timeline-description">{exp.description}</p>
                
                <div className="timeline-tags">
                  {exp.skills.map((skill, sIndex) => (
                    <span key={sIndex} className="timeline-tag">{skill}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
