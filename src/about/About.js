import React, { useState } from "react";
import { Link } from "react-router-dom";
import profilePicture from "../assets/profile-picture.jpg";
import "./About.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faBook, faEnvelope, faGraduationCap, faStar } from "@fortawesome/free-solid-svg-icons";
import { faGithub, faLinkedin, faXTwitter } from "@fortawesome/free-brands-svg-icons";
import { Helmet } from "react-helmet";

const hobbies = [
  {
    number: "01",
    label: "Reading",
    accomplishment: "I read anything and everything. Ask me for my Goodreads if you are interested :)",
  },
  {
    number: "02",
    label: "Language learning (Dutch)",
    accomplishment: "Completed up to Intermediate II (Dutch B1) with the Delftse methode.",
  },
  {
    number: "03",
    label: "Running",
    accomplishment: "Ran the marathon here.",
    link: "https://uitslagen.nl/uitslag?id=2025113009236",
    linkLabel: "here",
  },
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

const awards = [
  {
    title: "Illiad Intensive ML Program",
    description: "Selected for the Illiad intensive machine learning program in San Francisco, with a $5,000 stipend.",
  },
];

const recentNews = [
  "01/02/2026 - Started my thesis on the meanfield analysis of dropout neural networks.",
  "01/06/2025 - Started my internship at VORtech with a project at the Rijkswaterstaat"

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
    label: "Email",
    icon: faEnvelope,
    href: "mailto:yazanmashal03@gmail.com",
  },
];

function About() {
  const [expandedHobby, setExpandedHobby] = useState(null);

  const toggleHobby = (label) => {
    setExpandedHobby((current) => (current === label ? null : label));
  };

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
            <span className="eyebrow">Hobbys</span>
            <div className="stats-list">
              {hobbies.map((hobby) => (
                <div
                  key={hobby.label}
                  className={`stat-card stat-card--expandable${expandedHobby === hobby.label ? " is-open" : ""}`}
                >
                  <button
                    type="button"
                    className="stat-card__button"
                    onClick={() => toggleHobby(hobby.label)}
                    aria-expanded={expandedHobby === hobby.label}
                  >
                    <div className="stat-card__summary">
                      <strong>{hobby.number}</strong>
                      <span>{hobby.label}</span>
                    </div>
                    <span className="stat-card__toggle" aria-hidden="true">
                      {expandedHobby === hobby.label ? "−" : "+"}
                    </span>
                  </button>

                  {expandedHobby === hobby.label && (
                    <p className="stat-card__detail">
                      {hobby.link ? (
                        <>
                          Ran the marathon{" "}
                          <a href={hobby.link} target="_blank" rel="noopener noreferrer">
                            {hobby.linkLabel}
                          </a>
                          .
                        </>
                      ) : (
                        hobby.accomplishment
                      )}
                    </p>
                  )}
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

      <section className="recent-news section-panel" aria-labelledby="awards-heading">
        <div className="section-heading">
          <span className="eyebrow">Recognition</span>
          <h2 id="awards-heading">Awards</h2>
        </div>
        <div className="recent-news__list-wrap recent-news__list-wrap--auto-height">
          <ul className="recent-news__list">
            {awards.map((award) => (
              <li key={award.title}>{award.description}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="recent-news section-panel">
        <div className="section-heading">
          <span className="eyebrow">Recent news</span>
          <h2>What&apos;s new</h2>
        </div>
        <div className="recent-news__list-wrap recent-news__list-wrap--auto-height">
          <ul className="recent-news__list">
            {recentNews.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}

export default About;
