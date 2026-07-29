import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FaGithub, FaStar, FaCodeBranch, FaUsers, FaFolder } from "react-icons/fa";
import { githubService } from "../../services/githubService";
import Loader from "../Loader";
import "./GithubSection.css";

const GithubSection = () => {
  const [profile, setProfile] = useState(null);
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const username = "venkat-y";

  useEffect(() => {
    const fetchGithubData = async () => {
      try {
        setLoading(true);
        const profileData = await githubService.getUserProfile(username);
        const reposData = await githubService.getUserRepos(username);
        setProfile(profileData);
        
        // Filter out forks, sort by stars, and display top 4
        const filteredRepos = reposData
          .filter(repo => !repo.fork)
          .sort((a, b) => b.stargazers_count - a.stargazers_count)
          .slice(0, 4);
        setRepos(filteredRepos);
      } catch (err) {
        console.error(err);
        setError("Could not load GitHub stats.");
      } finally {
        setLoading(false);
      }
    };

    fetchGithubData();
  }, []);

  if (loading) {
    return <Loader />;
  }

  if (error || !profile) {
    return (
      <section className="github-section">
        <div className="container">
          <h2 className="section-title">GitHub Contributions</h2>
          <div className="error-card glass-card">
            <FaGithub className="github-error-icon" />
            <h3>GitHub Integration Preview</h3>
            <p>Connect with me on GitHub to view my open source code, repositories and active contributions.</p>
            <a href="https://github.com/venkat-y" target="_blank" rel="noopener noreferrer" className="github-btn-link">
              Visit Profile
            </a>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="github-section">
      <div className="container">
        <h2 className="section-title">GitHub Contributions</h2>
        <p className="github-subtitle">Tracking development velocity, active projects, and contribution logs.</p>

        <div className="github-grid">
          {/* Profile Card */}
          <motion.div
            className="github-profile-card glass-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="profile-header-info">
              <img src={profile.avatar_url} alt={profile.login} className="github-avatar" />
              <div>
                <h3>{profile.name || profile.login}</h3>
                <a href={profile.html_url} target="_blank" rel="noopener noreferrer" className="github-handle">
                  @{profile.login}
                </a>
                <p className="github-bio">{profile.bio || "Machine Learning & Generative AI Engineer."}</p>
              </div>
            </div>

            <div className="profile-stats-grid">
              <div className="stat-box">
                <FaUsers />
                <h4>Followers</h4>
                <span>{profile.followers}</span>
              </div>
              <div className="stat-box">
                <FaFolder />
                <h4>Public Repos</h4>
                <span>{profile.public_repos}</span>
              </div>
            </div>

            <a href={profile.html_url} target="_blank" rel="noopener noreferrer" className="github-profile-link">
              <FaGithub /> View full GitHub profile
            </a>
          </motion.div>

          {/* Repos Grid */}
          <div className="github-repos-col">
            <h3>Top Repositories</h3>
            <div className="repos-list-grid">
              {repos.map((repo, idx) => (
                <motion.div
                  key={repo.id}
                  className="repo-card glass-card"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                >
                  <div className="repo-header-info">
                    <h4><a href={repo.html_url} target="_blank" rel="noopener noreferrer">{repo.name}</a></h4>
                    <span className="repo-lang-tag">{repo.language || "Python"}</span>
                  </div>
                  <p className="repo-description">{repo.description || "No description provided."}</p>
                  
                  <div className="repo-footer-stats">
                    <span><FaStar /> {repo.stargazers_count} stars</span>
                    <span><FaCodeBranch /> {repo.forks_count} forks</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Contribution Graph */}
        <motion.div
          className="github-chart-card glass-card"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h3>Contribution Activity</h3>
          <div className="github-chart-wrapper">
            <img
              src={`https://ghchart.rshah.org/5c3eb8/${profile.login}`}
              alt="GitHub Contributions Chart"
              className="github-chart-img"
              onError={(e) => {
                e.target.style.display = 'none';
              }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default GithubSection;
