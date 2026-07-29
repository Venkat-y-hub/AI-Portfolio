import React from "react";
import { Link } from "react-router-dom";
import Layout from "../../layouts";
import { PrimaryButton } from "../../components/Buttons";
import "./NotFound.css";

const NotFound = () => {
  return (
    <Layout>
      <section className="not-found-section container">
        <div className="not-found-card glass-card">
          <h1>404</h1>
          <h2>Page Not Found</h2>
          <p>The path you followed does not contain any cognitive structures. Let's redirect back to the home node.</p>
          <Link to="/">
            <PrimaryButton>Go back Home</PrimaryButton>
          </Link>
        </div>
      </section>
    </Layout>
  );
};

export default NotFound;
