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
      <h2>Now</h2>
      <ul>
        <li>In the second year of my MSc in Applied Mathematics @ TU Delft. I am looking for interesting
          subjects to take in my last semester, an interesting thesis topic, and an interesting PhD direction to pursue.
        </li>
        <li>I am currently doing my internship at VORtech, with the Rijkswaterstaat on modelling cross-current at Ijmuiden with a neural network.</li>
        <li>I believe that we passed peak data relevance some time ago, and that future models will draw most 
          of their training signal from some kind of reinforcement learning or self-distillation. 
          Look at <a href="https://github.com/deepseek-ai/DeepSeek-R1/blob/main/DeepSeek_R1.pdf" target="_blank" rel="noopener noreferrer">DeepSeek.</a></li> 
      </ul>

      <h2>Thinking about what to do next. Some ideas:</h2>
      <ul className="now-list">
        <li>Begin focusing on the implementation layer of my research. I love research, but I find also joy in coding, but I never did it very much. 
          Open-source is the way to go, and learning has never been easier with AI.</li>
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