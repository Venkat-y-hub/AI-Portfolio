import React from "react";
import { motion } from "framer-motion";
import { skills } from "../../data/skills";
import { FaJava, FaDatabase, FaDocker, FaGithub, FaBrain, FaRobot, FaCode, FaChartBar } from "react-icons/fa";
import { SiPython, SiTensorflow, SiScikitlearn, SiOpencv } from "react-icons/si";
import "./Skills.css";

const iconMap = {
  "Python": <SiPython />,
  "Java": <FaJava />,
  "SQL": <FaDatabase />,
  "TensorFlow": <SiTensorflow />,
  "Scikit-learn": <SiScikitlearn />,
  "OpenCV": <SiOpencv />,
  "Git & GitHub": <FaGithub />,
  "Docker": <FaDocker />,
  "Power BI": <FaChartBar />,
  "LangChain": <FaBrain />,
  "FAISS": <FaDatabase />,
  "LLMs (Prompting & Tuning)": <FaRobot />,
  "Transformers (HuggingFace)": <FaBrain />,
  "Gemini API": <FaRobot />
};

const defaultIcon = <FaCode />;

const Skills = () => {
  return (
    <section className="skills-section" id="skills">
      <div className="container">
        <h2 className="section-title">Technical Expertise</h2>
        
        <div className="skills-grid">
          {skills.map((category, catIndex) => (
            <motion.div 
              key={catIndex} 
              className="skills-category-card glass-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: catIndex * 0.1 }}
            >
              <h3>{category.category}</h3>
              
              <div className="skills-items-list">
                {category.items.map((skill, itemIndex) => (
                  <div key={itemIndex} className="skill-progress-wrapper">
                    <div className="skill-label-info">
                      <span className="skill-icon-name">
                        {iconMap[skill.name] || defaultIcon}
                        {skill.name}
                      </span>
                      <span className="skill-percent">{skill.level}%</span>
                    </div>
                    
                    <div className="skill-bar-background">
                      <motion.div
                        className="skill-bar-fill animate-gradient"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: "easeOut", delay: itemIndex * 0.05 }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
