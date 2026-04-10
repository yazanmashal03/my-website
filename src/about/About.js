import React from "react";
import { Link } from "react-router-dom";
import profilePicture from "../assets/profile-picture.jpg";
import "./About.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faBook, faGraduationCap, faStar } from "@fortawesome/free-solid-svg-icons";
import { faGithub, faLinkedin, faGoogleScholar, faXTwitter } from "@fortawesome/free-brands-svg-icons";
import { Helmet } from "react-helmet";

const profileStats = [
  { value: "2x", label: "BSc degrees completed", detail: "Mathematics and computer science" },
  { value: "2026", label: "MSc finish", detail: "Applied Mathematics at TU Delft" },
  { value: "3", label: "Main themes", detail: "Stochastics, learning theory, neural networks" },
];

const focusAreas = [
  {
    title: "Research",
    description: "I am building toward a PhD path focused on stochastic analysis, statistical learning, and the theory of neural networks.",
  },
  {
    title: "Engineering",
    description: "I like turning ideas into usable systems, especially when math, modeling, and software need to meet in one place.",
  },
  {
    title: "Writing",
    description: "I use this site to collect work, projects, and the themes I am thinking through in public.",
  },
];

const highlights = [
  "MSc student in Applied Mathematics at TU Delft",
  "Interested in stochastics, mean-field analysis, and machine learning theory",
  "Also drawn to neuroscience, philosophy, finance, and endurance training",
];

const timeline = [
  {
    period: "2024 to 2026",
    title: "MSc Applied Mathematics",
    place: "TU Delft, Netherlands",
  },
  {
    period: "2021 to 2024",
    title: "Double BSc in Mathematics and Computer Science",
    place: "University of Twente, Netherlands",
  },
];

const socialLinks = [
  {
    label: "GitHub",
    icon: faGithub,
    href: "https://github.com/yazanmashal03",
  },
  {
    label: "LinkedIn",
    icon: faLinkedin,
    href: "https://www.linkedin.com/in/yazan-mash-al-236a88220/",
  },
  {
    label: "X",
    icon: faXTwitter,
    href: "https://twitter.com/yazanmashal03",
  },
  {
    label: "Scholar",
    icon: faGoogleScholar,
    href: "mailto:y.mashal@student.tudelft.nl",
  },
];

function About() {
  return (
    <div className="about-page page-shell">
      <Helmet>
        <title>Yazan Mash'Al</title>
      </Helmet>

      <section className="hero section-panel">
        <div className="hero__copy">
          <span className="eyebrow">Personal site</span>
          <h1 className="display-title">Mathematics, machine learning, and rigorous curiosity.</h1>
          <p className="lead">
            I am Yazan Mash&apos;Al, a MSc student in Applied Mathematics at TU Delft. I care most about ideas at the intersection
            of theory and practice.
          </p>

          <div className="hero__actions">
            <Link className="btn btn-primary" to="/research">
              Explore research
              <FontAwesomeIcon icon={faArrowRight} />
            </Link>
            <Link className="btn btn-secondary" to="/projects">
              See projects
            </Link>
          </div>

          <ul className="hero__pills">
            {highlights.map((item) => (
              <li key={item} className="pill">
                <FontAwesomeIcon icon={faStar} />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <aside className="hero__profile">
          <div className="portrait-card">
            <div className="portrait-card__image-wrap">
              <img src={profilePicture} alt="Yazan Mash'Al" className="profile-image" />
            </div>

            <div className="portrait-card__meta">
              <p className="portrait-card__role">MSc Applied Mathematics</p>
              <h2>Yazan Mash'Al</h2>
              <p className="portrait-card__institution">TU Delft</p>
            </div>

            <div className="social-links">
              {socialLinks.map((link) => (
                <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer" aria-label={link.label}>
                  <FontAwesomeIcon icon={link.icon} className="social-icon" />
                </a>
              ))}
            </div>
          </div>
        </aside>
      </section>

      <section className="about-grid">
        <div className="about-grid__main section-panel">
          <div className="section-heading">
            <span className="eyebrow">About</span>
            <h2>What I am building toward</h2>
          </div>
          <p>
            I am an aspiring scientist with the goal of joining a PhD program after finishing my
            master&apos;s. My research interests are at the intersection of theoretical and applied stochastics, statistical
            machine learning, and the analysis of neural networks.
          </p>
          <p>
            Outside research and engineering, I enjoy running, neuroscience, psychology,
            philosophy, and finance. I read everything from Dostoevsky to C.S. Lewis (my favorite author).
          </p>

          <div className="focus-grid">
            {focusAreas.map((area) => (
              <article key={area.title} className="focus-card">
                <h3>{area.title}</h3>
                <p>{area.description}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="about-grid__side">
          <div className="stats-panel section-panel">
            <span className="eyebrow">Snapshot</span>
            <div className="stats-list">
              {profileStats.map((stat) => (
                <div key={stat.label} className="stat-card">
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                  <p>{stat.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="timeline-panel section-panel">
            <span className="eyebrow">Academic path</span>
            <div className="timeline-list">
              {timeline.map((item) => (
                <div key={item.title} className="timeline-item">
                  <div className="timeline-item__icon">
                    <FontAwesomeIcon icon={faGraduationCap} />
                  </div>
                  <div>
                    <p className="timeline-item__period">{item.period}</p>
                    <h3>{item.title}</h3>
                    <p>{item.place}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="interest-band section-panel">
        <div className="section-heading">
          <span className="eyebrow">Research interests</span>
          <h2>The problems I keep returning to</h2>
        </div>
        <div className="interest-list">
          <div className="interest-pill">
            <FontAwesomeIcon icon={faBook} />
            <span>Statistical machine learning</span>
          </div>
          <div className="interest-pill">
            <FontAwesomeIcon icon={faBook} />
            <span>Mean-field analysis</span>
          </div>
          <div className="interest-pill">
            <FontAwesomeIcon icon={faBook} />
            <span>Theory of neural networks</span>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;
