import "./Projects.css";
import ProjectCard from "./ProjectCard/ProjectCard";
import Ecommerce from "../../assets/project1.png";
import Ecommerce1 from "../../assets/project2.png";
import Game from "../../assets/game1.png";
import Game1 from "../../assets/game2.png";
import Portofolio from "../../assets/portofolio.png";
import DentalClinic from "../../assets/dental(1).png";
import DentalClinic1 from "../../assets/dental(2).png";
const projects = [
  {
    title: "E-Commerce Website",
    description:
      "A fully functional e-commerce platform built with HTML, CSS, and JavaScript, featuring dynamic product data fetching via API integration.",
    image: Ecommerce,
    technologies: ["HTML", "CSS", "JavaScript", "API Integration"],
  },
  {
    title: "E-Commerce Website for Client",
    description:
      "A custom-built e-commerce solution designed and developed for a client, featuring a complete online store for dress sales with modern UI/UX.",
    image: Ecommerce1,
    technologies: ["HTML", "CSS", "JavaScript", "Responsive Design"],
  },
  {
    title: "Pig Game",
    description:
      "An interactive dice game built with vanilla JavaScript, demonstrating advanced DOM manipulation and game logic implementation.",
    image: Game,
    technologies: ["JavaScript", "DOM Manipulation", "Game Logic"],
  },
  {
    title: "Guess the Number",
    description:
      "An engaging number guessing game built with JavaScript, showcasing interactive user experience design and algorithmic problem-solving.",
    image: Game1,
    technologies: ["JavaScript", "UX Design", "Algorithms"],
  },
  {
    title: "Portfolio Website",
    description:
      "A responsive portfolio website showcasing projects, skills, and experience as a front-end developer, built with React and modern web technologies.",
    image: Portofolio,
    technologies: ["React", "Vite", "CSS3", "React Router"],
  },
  {
    title: "Dental Clinic Website[CMS]",
    description:
      "A comprehensive dental clinic website built with React, featuring a content management system for easy updates and maintenance, designed to enhance user experience and accessibility.",
    images: [DentalClinic, DentalClinic1],
    technologies: ["React", "Tailwind CSS", "Firebase", "Vite"],
  },
];

const Projects = () => {
  return (
    <section id="projects" className="projects">
      <h2 className="section-title">My Projects</h2>
      <div className="projects-grid">
        {projects.map((project, index) => (
          <ProjectCard key={index} {...project} />
        ))}
      </div>
    </section>
  );
};

export default Projects;
