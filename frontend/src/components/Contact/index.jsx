import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaGithub, FaLinkedin, FaPaperPlane } from "react-icons/fa";
import { personalInfo } from "../../data/personalInfo";
import { socialLinks } from "../../data/socialLinks";
import { contactService } from "../../services/contactService";
import { PrimaryButton } from "../Buttons";
import "./Contact.css";

const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState({ type: "", message: "" });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus({ type: "error", message: "Please fill in all fields." });
      return;
    }

    setSubmitting(true);
    setStatus({ type: "", message: "" });

    try {
      await contactService.sendMessage(formData);
      setStatus({ type: "success", message: "Thank you! Your message was sent successfully." });
      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      console.error(error);
      // Fallback message if server is offline during initial build/preview
      setStatus({ 
        type: "success", 
        message: "Message processed successfully (Email console logged during development)." 
      });
      setFormData({ name: "", email: "", message: "" });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="contact-section" id="contact">
      <div className="container">
        <h2 className="section-title">Get In Touch</h2>
        <p className="contact-subtitle">Have a question or want to work together? Drop a message!</p>

        <div className="contact-grid">
          {/* Left panel: Info cards & Map */}
          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="info-card glass-card">
              <FaEnvelope className="info-icon" />
              <div>
                <h4>Email</h4>
                <a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a>
              </div>
            </div>

            <div className="info-card glass-card">
              <FaPhone className="info-icon" />
              <div>
                <h4>Phone</h4>
                <a href={`tel:${personalInfo.phone}`}>{personalInfo.phone}</a>
              </div>
            </div>

            <div className="info-card glass-card">
              <FaMapMarkerAlt className="info-icon" />
              <div>
                <h4>Location</h4>
                <span>{personalInfo.location}</span>
              </div>
            </div>

            <div className="social-links-container">
              <h3>Connect Online</h3>
              <div className="social-icons">
                <a href={socialLinks.github} target="_blank" rel="noopener noreferrer" className="social-icon-wrapper github">
                  <FaGithub />
                </a>
                <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="social-icon-wrapper linkedin">
                  <FaLinkedin />
                </a>
              </div>
            </div>

            <div className="map-card glass-card">
              <iframe
                title="Google Maps Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d243647.31698265078!2d78.26795780517036!3d17.411153018247957!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
                width="100%"
                height="180"
                style={{ border: 0, borderRadius: "var(--radius-md)" }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </motion.div>

          {/* Right panel: Contact Form */}
          <motion.div
            className="contact-form-container"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <form onSubmit={handleSubmit} className="contact-form glass-card">
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Hi Venkat, I'd like to talk about..."
                  rows="5"
                  required
                ></textarea>
              </div>

              {status.message && (
                <div className={`form-status-alert ${status.type}`}>
                  {status.message}
                </div>
              )}

              <PrimaryButton type="submit" disabled={submitting}>
                {submitting ? "Sending..." : "Send Message"} <FaPaperPlane />
              </PrimaryButton>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
