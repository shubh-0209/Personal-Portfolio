"use client";
import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import "./projects.css";
import Navbar from "../../components/Navbar";
import "../globals.css";

const projects = [
  {
    title: "Quiz Management System",
    description:
      "A full-featured platform to create, manage, and attempt quizzes. Admins can add questions, manage users, and track results.",
    tech: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
    img: "/images/qms.jpg",
    link: "#",
  },
  {
    title: "E-Commerce Website",
    description:
      "An online shopping platform built with MERN stack, featuring authentication, cart management, and admin dashboard.",
    tech: ["MongoDB", "Express.js", "React", "Node.js"],
    img: "/images/ecommerce.jpg",
    link: "#",
  },
  {
    title: "Personal Portfolio",
    description:
      "A modern responsive portfolio to showcase my projects, skills, and achievements, built using Next.js.",
    tech: ["Next.js", "CSS", "Framer Motion"],
    img: "/images/portfolio.png",
    link: "#",
  },
];

export default function Projects() {
  return (
    <>
    <Navbar />
    <section className="projects-container">
      <motion.h1
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="projects-title"
      >
        My Projects
      </motion.h1>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            className="project-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            viewport={{ once: true }}
          >
            <div className="project-image-wrapper">
              <Image
                src={project.img}
                alt={project.title}
                width={400}
                height={250}
                className="project-image"
              />
            </div>
            <div className="project-content">
              <h2>{project.title}</h2>
              <p>{project.description}</p>
              <div className="tech-stack">
                {project.tech.map((t, i) => (
                  <span key={i}>{t}</span>
                ))}
              </div>
              <motion.a
                href={project.link}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="view-btn"
              > 
                View Project
              </motion.a>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
    </>
  );
}
