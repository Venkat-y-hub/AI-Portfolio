import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";
import { personalInfo } from "../../data/personalInfo";
import ThemeToggle from "../ThemeToggle";
import "./Navbar.css";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  const isActive = (path) => location.pathname === path;

  return (
    <header className={`navbar-header ${scrolled ? "scrolled" : ""}`}>
      <div className="navbar-container">
        <Link to="/" className="navbar-logo" onClick={closeMenu}>
          <span className="logo-bracket">&lt;</span>
          <span className="logo-text">{personalInfo.name}</span>
          <span className="logo-bracket">/&gt;</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="desktop-nav">
          <ul className="nav-links">
            <li>
              <Link to="/" className={`nav-link ${isActive("/") ? "active" : ""}`}>
                Home
              </Link>
            </li>
            <li>
              <Link to="/about" className={`nav-link ${isActive("/about") ? "active" : ""}`}>
                About
              </Link>
            </li>
            <li>
              <Link to="/projects" className={`nav-link ${isActive("/projects") ? "active" : ""}`}>
                Projects
              </Link>
            </li>
            <li>
              <Link to="/resume" className={`nav-link ${isActive("/resume") ? "active" : ""}`}>
                Resume
              </Link>
            </li>
            <li>
              <Link to="/contact" className={`nav-link ${isActive("/contact") ? "active" : ""}`}>
                Contact
              </Link>
            </li>
          </ul>

          <div className="nav-actions">
            <ThemeToggle />
            <a href={personalInfo.resumeUrl} className="resume-btn" target="_blank" rel="noopener noreferrer">
              Resume
            </a>
          </div>
        </nav>

        {/* Mobile Navigation Trigger */}
        <div className="mobile-actions">
          <ThemeToggle />
          <button className="mobile-menu-toggle" onClick={toggleMenu} aria-label="Toggle menu">
            {isOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div className={`mobile-drawer ${isOpen ? "open" : ""}`}>
        <nav className="mobile-nav">
          <ul className="mobile-links">
            <li>
              <Link to="/" className={`mobile-link ${isActive("/") ? "active" : ""}`} onClick={closeMenu}>
                Home
              </Link>
            </li>
            <li>
              <Link to="/about" className={`mobile-link ${isActive("/about") ? "active" : ""}`} onClick={closeMenu}>
                About
              </Link>
            </li>
            <li>
              <Link to="/projects" className={`mobile-link ${isActive("/projects") ? "active" : ""}`} onClick={closeMenu}>
                Projects
              </Link>
            </li>
            <li>
              <Link to="/resume" className={`mobile-link ${isActive("/resume") ? "active" : ""}`} onClick={closeMenu}>
                Resume
              </Link>
            </li>
            <li>
              <Link to="/contact" className={`mobile-link ${isActive("/contact") ? "active" : ""}`} onClick={closeMenu}>
                Contact
              </Link>
            </li>
            <li>
              <a href={personalInfo.resumeUrl} className="mobile-resume-btn" target="_blank" rel="noopener noreferrer" onClick={closeMenu}>
                Resume
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
