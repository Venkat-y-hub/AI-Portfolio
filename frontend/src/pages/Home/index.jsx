import React from "react";
import Layout from "../../layouts";
import Hero from "../../components/Hero";
import About from "../../components/About";
import Skills from "../../components/Skills";
import FeaturedProjects from "../../components/FeaturedProjects";
import Experience from "../../components/Experience";
import Workshops from "../../components/Workshops";
import GithubSection from "../../components/GithubSection";
import Contact from "../../components/Contact";

const Home = () => {
  return (
    <Layout>
      <Hero />
      <About />
      <Skills />
      <FeaturedProjects />
      <Experience />
      <Workshops />
      <GithubSection />
      <Contact />
    </Layout>
  );
};

export default Home;