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

      <h2>Recent posts:</h2>
      <ul className="now-list">
        <li><a href="https://yazanmashal.medium.com/why-i-am-writing-again-f02bcd0a6b31" target="_blank" rel="noopener noreferrer">Why I am writing (again)</a></li>
        <li><a href="https://medium.com/@YazanMashal/exploring-the-infinite-the-fascinating-world-of-infinity-in-mathematics-d6e1c1209f4" target="_blank" rel="noopener noreferrer">Exploring the Infinite: The Fascinating World of Infinity in Mathematics</a></li>
      </ul>
    </div>
  );
};

export default Now;