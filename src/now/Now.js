import React from "react";
import "./Now.css";
import { Helmet } from "react-helmet";

const items = [
  {
    title: "Master's final stretch",
    description:
      "I am in the second year of my MSc in Applied Mathematics at TU Delft and thinking carefully about my final courses, thesis direction, and long-term PhD trajectory.",
  },
  {
    title: "Applied modeling work",
    description:
      "I am doing an internship at VORtech with Rijkswaterstaat on modeling cross-current behavior at Ijmuiden using a neural network.",
  },
  {
    title: "Open questions",
    description:
      "Right now I am especially interested in causality, machine learning, concentration bounds, and the analysis of neural networks.",
  },
];

const Now = () => {
  return (
    <div className="now-page page-shell">
      <Helmet>
        <title>Now | Yazan Mash'Al</title>
      </Helmet>

      <section className="now-hero section-panel">
        <span className="eyebrow">Now</span>
        <h1 className="page-title">What currently has my attention.</h1>
        <p className="page-intro">
          This is the short version of what I am working on and thinking about at the moment.
        </p>
      </section>

      <section className="now-stream">
        {items.map((item, index) => (
          <article key={item.title} className="now-card section-panel">
            <span className="now-card__index">0{index + 1}</span>
            <div>
              <h2>{item.title}</h2>
              <p>{item.description}</p>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
};

export default Now;
