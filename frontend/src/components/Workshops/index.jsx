import React, { useState } from "react";
import { motion } from "framer-motion";
import { workshops } from "../../data/workshops";
import { certificates } from "../../data/certificates";
import { FaChalkboardTeacher, FaAward, FaExternalLinkAlt } from "react-icons/fa";
import "./Workshops.css";

const Workshops = () => {
  const [activeSubTab, setActiveSubTab] = useState("workshops");

  return (
    <section className="workshops-section" id="workshops">
      <div className="container">
        <h2 className="section-title">Workshops & Certifications</h2>
        <p className="workshops-subtitle">Sharing AI knowledge with the developer community and acquiring credentials.</p>

        {/* Sub-tab selection */}
        <div className="workshops-tabs">
          <button
            className={`tab-btn ${activeSubTab === "workshops" ? "active" : ""}`}
            onClick={() => setActiveSubTab("workshops")}
          >
            <FaChalkboardTeacher /> Conducted Workshops
          </button>
          <button
            className={`tab-btn ${activeSubTab === "certificates" ? "active" : ""}`}
            onClick={() => setActiveSubTab("certificates")}
          >
            <FaAward /> Professional Certificates
          </button>
        </div>

        {/* Display Content */}
        {activeSubTab === "workshops" ? (
          <div className="workshops-grid">
            {workshops.map((w, index) => (
              <motion.div
                key={w.id}
                className="workshop-card glass-card"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="workshop-header">
                  <FaChalkboardTeacher className="card-icon" />
                  <div>
                    <h3>{w.title}</h3>
                    <h4>{w.organizer}</h4>
                  </div>
                </div>
                <span className="card-date">{w.date}</span>
                <p>{w.description}</p>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="certificates-grid">
            {certificates.map((c, index) => (
              <motion.div
                key={c.id}
                className="certificate-card glass-card"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="certificate-header">
                  <FaAward className="card-icon" />
                  <div>
                    <h3>{c.title}</h3>
                    <h4>{c.issuer}</h4>
                  </div>
                </div>
                <div className="card-footer-info">
                  <span className="card-date">{c.date}</span>
                  {c.verificationUrl && (
                    <a href={c.verificationUrl} target="_blank" rel="noopener noreferrer" className="verify-link">
                      Verify <FaExternalLinkAlt />
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Workshops;
