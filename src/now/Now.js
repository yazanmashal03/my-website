// Now.js
import React from "react";
import "./Now.css";
import { Helmet } from "react-helmet";

const Now = () => {
  return (
    <div className="now-page">
      <Helmet>
        <title>Yazan Mash'Al</title>
      </Helmet>
      <h1>Now</h1>
      <ul>
        <li>In the second year of my MSc in Applied Mathematics @ TU Delft. I am looking for interesting
          subjects to take in my last semester, an interesting thesis topic, and an interesting PhD direction to pursue.
        </li>
        <li>I am currently doing my internship at VORtech, with the Rijkswaterstaat on modelling cross-current at Ijmuiden with a neural network.</li>
        <li>I am currently looking for interesting MSc thesis topics. My interests range from causality, ML, concertration bounds, to analysis of neural networks.</li>
      </ul>
    </div>
  );
};

export default Now;