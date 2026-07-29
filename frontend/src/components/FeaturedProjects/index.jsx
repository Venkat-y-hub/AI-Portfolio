import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { projects } from "../../data/projects";
import ProjectCard from "../ProjectCard";
import { PrimaryButton } from "../Buttons";
import "./FeaturedProjects.css";

const FeaturedProjects = () => {
  const featured = projects.filter((project) => project.isFeatured);

  return (
    <section className="featured-projects-section" id="projects">
      <div className="container">
        <h2 className="section-title">Featured Projects</h2>
        <p className="featured-subtitle">A curated selection of machine learning architectures, RAG pipelines, and intelligent tools.</p>

        <div className="projects-grid">
          {featured.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </div>

        <div className="view-all-container">
          <Link to="/projects">
            <PrimaryButton>View All Projects</PrimaryButton>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProjects;
