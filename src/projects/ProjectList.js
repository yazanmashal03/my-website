import React from 'react';
import ProjectCard from '../projects/ProjectCard';
import '../projects/ProjectList.css';
import querio from "../assets/querio.jpg";
import mids from "../assets/mids.jpg";
import first from "../assets/first-principles.png";
import ijmuiden from "../assets/ijmuiden.jpg";
import hourglass from "../assets/hourglass.jpg"
import euler from "../assets/euler_portrait.png";
import { Helmet } from "react-helmet";

function ProjectList() {
  const projects = [
    {
      title: "Project Euler",
      description: "This is a repo where I solve Project Euler problems for fun.",
      imageUrl: euler,
      tags: ["Python"],
      backgroundColor: "gray",
      link: "https://github.com/yazanmashal03/project-euler"
    },
    {
      title: "Ijmuiden cross current estimation using machine learning ",
      imageUrl: ijmuiden,
      tags: ["Machine learning", "ADCP", "Delft3D"],
      backgroundColor: "gray",
      link: "https://yazanmashal03.github.io/ijmuiden_cross-current/"
    },
    {
      title: "Machine learning from first principles",
      description: "This repository is an inspiration from https://github.com/eriklindernoren/ML-From-Scratch, but the implementations are my own.",
      imageUrl: first,
      tags: ["Machine learning", "Tensorflow", "Numpy", "Pandas"],
      backgroundColor: "gray",
      link: "https://github.com/yazanmashal03/ml_from_scratch"
    },
    {
      title: "Querio",
      description: "Developed in collaboration with NextSelect specific features that facilitate the day-to-day operations of imec, one of Europe's leading chip manufacturing companies.",
      imageUrl: querio,
      tags: ["PHP", "MYSQL", "CSS", "Docker", "HTML"],
      backgroundColor: "gray",
      link: "https://querio.imec.be/"
    },
    {
        title: "MIDS",
        description: "Developed in collaboration with NextSelect specific features that facilitate the day-to-day operations of MASER, one of Europe's leading chip testing companies.",
        imageUrl: mids,
        tags: ["PHP", "MYSQL", "CSS", "Docker", "HTML"],
        backgroundColor: "gray",
        link: "https://mids.maser.nl/"
    },
    {
      title: "Drainer",
      description: "How much of your year is still left? This is a personal reminder to how much has passed, and how much more is left.",
      imageUrl: hourglass,
      tags: ["JavaScript"],
      backgroundColor: "gray",
      link: "https://yazanmashal.com/drainer"
  },
  ];

  return (
    <div className="project-list">
      <h1>Projects</h1>
      <Helmet>
        <title>Yazan Mash'Al</title>
      </Helmet>
      <div className="project-items-container">
        {projects.map((project, index) => (
          <ProjectCard 
            key={index} 
            title={project.title}
            description={project.description}
            imageUrl={project.imageUrl}
            tags={project.tags}
            backgroundColor={project.backgroundColor}
            link={project.link}
          />
        ))}
      </div>
    </div>
  );
}

export default ProjectList;
