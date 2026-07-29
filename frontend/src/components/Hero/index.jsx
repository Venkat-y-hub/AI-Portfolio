import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { personalInfo } from "../../data/personalInfo";
import { PrimaryButton, SecondaryButton } from "../Buttons";
import "./Hero.css";

const Hero = () => {
  const stats = [
    { value: "8+", label: "Projects Completed" },
    { value: "15+", label: "Technologies" },
    { value: "10+", label: "Certifications" },
    { value: "2+", label: "Years Experience" }
  ];

  return (
    <section className="hero-section">
      <div className="hero-background">
        <div className="bg-gradient-orb orb-1"></div>
        <div className="bg-gradient-orb orb-2"></div>
        <div className="floating-particles">
          {[...Array(12)].map((_, i) => (
            <div key={i} className={`particle particle-${i + 1}`}></div>
          ))}
        </div>
      </div>

      <div className="hero-container">
        {/* Left column: Text content */}
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="hero-greeting">Hello, I'm</span>
          <h1 className="hero-name">{personalInfo.name}</h1>
          
          <div className="hero-roles">
            <span className="role-prefix">I am a </span>
            <TypeAnimation
              sequence={[
                "Machine Learning Engineer",
                2000,
                "AI Engineer",
                2000,
                "Generative AI Developer",
                2000,
                "Data Analyst",
                2000,
              ]}
              wrapper="span"
              cursor={true}
              repeat={Infinity}
              className="typing-role"
            />
          </div>

          <p className="hero-subtitle">{personalInfo.subtitle}</p>

          <div className="hero-cta">
            <Link to="/projects">
              <PrimaryButton>View Projects</PrimaryButton>
            </Link>
            <a href={personalInfo.resumeUrl} target="_blank" rel="noopener noreferrer">
              <SecondaryButton>Download Resume</SecondaryButton>
            </a>
            <Link to="/contact">
              <SecondaryButton>Contact Me</SecondaryButton>
            </Link>
          </div>
        </motion.div>

        {/* Right column: Image with glowing border */}
        <motion.div
          className="hero-image-wrapper"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        >
          <div className="profile-glowing-border animate-gradient"></div>
          <div className="profile-image-container">
            <img
              src={personalInfo.profileImageUrl || "/profile.jpeg"}
              alt={personalInfo.name}
              className="profile-img"
            />
          </div>
        </motion.div>
      </div>

      {/* Stats container */}
      <motion.div
        className="hero-stats-row container"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
      >
        {stats.map((stat, i) => (
          <div key={i} className="stat-card glass-card">
            <h3 className="stat-value">{stat.value}</h3>
            <p className="stat-label">{stat.label}</p>
          </div>
        ))}
      </motion.div>
    </section>
  );
};

export default Hero;
