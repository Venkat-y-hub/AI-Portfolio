import React from "react";
import Layout from "../../layouts";
import { personalInfo } from "../../data/personalInfo";
import { education } from "../../data/education";
import { experience } from "../../data/experience";
import { skills } from "../../data/skills";
import { PrimaryButton } from "../../components/Buttons";
import { FaDownload, FaEnvelope, FaPhone, FaMapMarkerAlt } from "react-icons/fa";
import "./ResumePage.css";

const Resume = () => {
  return (
    <Layout>
      <section className="resume-page-section">
        <div className="container">
          <div className="resume-header-row">
            <div>
              <h1 className="resume-title">Curriculum Vitae</h1>
              <p className="resume-subtitle">Professional experience and skill credentials of Venkat Y.</p>
            </div>
            <a href={personalInfo.resumeUrl} download="Venkat_Y_Resume.pdf">
              <PrimaryButton>
                <FaDownload /> Download PDF
              </PrimaryButton>
            </a>
          </div>

          <div className="resume-sheet glass-card">
            {/* Header info */}
            <div className="sheet-header">
              <h2>{personalInfo.name}</h2>
              <h3>{personalInfo.title}</h3>
              <div className="sheet-contact-grid">
                <span><FaEnvelope /> {personalInfo.email}</span>
                <span><FaPhone /> {personalInfo.phone}</span>
                <span><FaMapMarkerAlt /> {personalInfo.location}</span>
              </div>
            </div>

            {/* Main content */}
            <div className="sheet-body">
              <div className="sheet-main-col">
                {/* Work Experience */}
                <div className="sheet-section">
                  <h3 className="sheet-section-title">Work Experience</h3>
                  {experience.map((exp) => (
                    <div key={exp.id} className="sheet-item">
                      <div className="item-header">
                        <h4>{exp.role}</h4>
                        <span className="item-date">{exp.duration}</span>
                      </div>
                      <h5>{exp.company}</h5>
                      <p>{exp.description}</p>
                    </div>
                  ))}
                </div>

                {/* Education */}
                <div className="sheet-section">
                  <h3 className="sheet-section-title">Education</h3>
                  {education.map((edu) => (
                    <div key={edu.id} className="sheet-item">
                      <div className="item-header">
                        <h4>{edu.degree}</h4>
                        <span className="item-date">{edu.duration}</span>
                      </div>
                      <h5>{edu.institution}</h5>
                      <p><strong>{edu.grade}</strong> — {edu.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="sheet-side-col">
                {/* Skills */}
                <div className="sheet-section">
                  <h3 className="sheet-section-title">Skills</h3>
                  {skills.map((cat, idx) => (
                    <div key={idx} className="sheet-skill-category">
                      <h4>{cat.category}</h4>
                      <div className="sheet-skill-tags">
                        {cat.items.map((item, iIdx) => (
                          <span key={iIdx} className="sheet-skill-tag">{item.name}</span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Resume;
