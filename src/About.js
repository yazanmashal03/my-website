import React from "react";
import profilePicture from "./assets/profile-picture.jpg";
import "./About.css";

function About() {
  return (
    <section className="profile">
      <img 
        src={profilePicture} 
        alt="Yazan Mash'Al" 
        className="profile-picture"
      />
      <h1>Yazan Mash'Al</h1>
      <div className="social-icons">
        <a href="https://www.linkedin.com/in/yazan-mash-al-236a88220/" target="_blank" rel="noopener noreferrer" className="social-icon">
          <i className="fab fa-linkedin"></i>
        </a>
        <a href="https://github.com/yazanmashal03" target="_blank" rel="noopener noreferrer" className="social-icon">
          <i className="fab fa-github"></i>
        </a>
        <a href="https://medium.com/@YazanMashal" target="_blank" rel="noopener noreferrer" className="social-icon">
          <i className="fab fa-medium"></i>
        </a>
        <a href="https://www.kaggle.com/yazanmashal" target="_blank" rel="noopener noreferrer" className="social-icon">
          <i className="fab fa-kaggle"></i>
        </a>
        <a href="https://twitter.com/yazanmashal03" target="_blank" rel="noopener noreferrer" className="social-icon">
          <i className="fab fa-twitter"></i>
        </a>
      </div>
      <p>Hi, I'm Yazan!</p>
      <p className="about-text">
        Since I was a kid, I loved mathematics. I want to explore how it can be applied within technology and the real world.
      </p>
      <p className="about-text">
        In addition to that, I'm also an aspiring scientist with the hopes of joining a PhD program after finishing my MSc in Applied Mathematics @ Delft. My research interests revolve around NLP, XAI, and AI/ML.
      </p>
      <p className="about-text">
        Besides technology, I'm also interested in finance & economy, fitness & health, psychology, and philosophy. I enjoy reading, anything and everything. You can look at my Medium, and goodreads for more on my readings. 
        I strive to become the best version of myself and to keep learning about the complex mechanisms of our own nature and the world that surrounds us.
      </p>
    </section>
  );
}

export default About;
