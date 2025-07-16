import React from "react";
import { Helmet } from "react-helmet";
import "./Tutoring.css";

function Tutoring() {
  return (
    <div className="tutoring-container">
      <Helmet>
        <title>IB & General Tutoring | Yazan Mash'Al</title>
        <meta name="description" content="Personalized tutoring in Math, Physics, Business, History, English, and Arabic by Yazan Mash'Al (BSc Mathematics & CS, MSc Applied Math). 3+ years experience. Problem-solving focused." />
        <meta name="keywords" content="Tutoring, Mathematics, Physics, Business, History, English, Arabic, Yazan Mash'Al, UTwente, TU Delft, Applied Math, Problem Solving" />
        <link rel="canonical" href="https://yazanmashal.com/tutoring" />
      </Helmet>
      <h1>Tutoring by Yazan Mash'Al</h1>
      <p>Hi! I offer online and in-person (Delft) tutoring sessions. I have 3+ years of experience helping students excel in a variety of subjects, and I can help you reach your academic goals.</p>
      <section>
        <h3>About me</h3>
        <p>I am currently pursuing an MSc in Applied Mathematics at TU Delft (2024-2026). I hold a BSc in Mathematics & Computer Science from the University of Twente (2021-2024). Since graduating, I have tutored students in all the subjects I studied: Mathematics, Physics, Business, History, English, and Arabic.</p>
      </section>
      <section>
        <h3>My teaching style</h3>
        <p>I emphasize problem-solving and deep understanding in my teaching. Each session is tailored to the student's needs, focusing on breaking down complex concepts and encouraging students to solve problems independently, while providing support and guidance as needed.</p>
      </section>
      <section>
        <h3>Contact me and book a lesson!</h3>
        <p>Email: <a href="mailto:info@yazanmashal.com">info@yazanmashal.com</a></p>
      </section>
    </div>
  );
}

export default Tutoring;
