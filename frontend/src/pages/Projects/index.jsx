import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaSearch, FaTimes } from "react-icons/fa";
import Layout from "../../layouts";
import { projects } from "../../data/projects";
import ProjectCard from "../../components/ProjectCard";
import "./ProjectsPage.css";

const Projects = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const categories = [
    { id: "all", label: "All Projects" },
    { id: "generative ai", label: "Generative AI" },
    { id: "machine learning", label: "Machine Learning" },
    { id: "data analytics", label: "Data Analytics" },
    { id: "web apps", label: "Web Apps" }
  ];

  const getProjectCategory = (project) => {
    const techs = project.technologies.map(t => t.toLowerCase());
    if (techs.some(t => ["langchain", "gemini api", "openai api", "chromadb", "transformers", "huggingface"].includes(t))) {
      return "generative ai";
    }
    if (techs.some(t => ["pytorch", "tensorflow", "scikit-learn", "xgboost", "opencv", "keras"].includes(t))) {
      return "machine learning";
    }
    if (techs.some(t => ["power bi", "sql", "pandas", "postgresql"].includes(t))) {
      return "data analytics";
    }
    return "web apps";
  };

  const filteredProjects = projects.filter((project) => {
    const categoryMatches = selectedCategory === "all" || getProjectCategory(project) === selectedCategory;
    
    const searchLower = searchQuery.toLowerCase();
    const titleMatches = project.title.toLowerCase().includes(searchLower);
    const descMatches = project.shortDescription.toLowerCase().includes(searchLower);
    const techMatches = project.technologies.some(t => t.toLowerCase().includes(searchLower));
    const searchMatches = searchQuery === "" || titleMatches || descMatches || techMatches;

    return categoryMatches && searchMatches;
  });

  return (
    <Layout>
      <section className="projects-page-section">
        <div className="container">
          <h1 className="page-title">Technical Projects</h1>
          <p className="page-subtitle">Detailed log of architectural models, AI platforms, and analytics dashboards.</p>
          
          {/* Search and Filter Row */}
          <div className="filter-search-container glass-card">
            {/* Search Input */}
            <div className="search-bar-wrapper">
              <FaSearch className="search-icon" />
              <input
                type="text"
                placeholder="Search projects by title, description or technology..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input"
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery("")} className="clear-search-btn" aria-label="Clear Search">
                  <FaTimes />
                </button>
              )}
            </div>

            {/* Category Chips */}
            <div className="filter-chips-wrapper">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`filter-chip-btn ${selectedCategory === cat.id ? "active" : ""}`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* Projects Grid with Framer Motion AnimatePresence */}
          <motion.div className="projects-page-grid" layout>
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                >
                  <ProjectCard project={project} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {filteredProjects.length === 0 && (
            <motion.div
              className="no-results-card glass-card"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <h3>No matching projects found</h3>
              <p>Try adjusting your search filters or queries to locate target architectures.</p>
            </motion.div>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default Projects;
