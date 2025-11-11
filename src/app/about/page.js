"use client";

import { motion } from "framer-motion";
import Navbar from "../../components/Navbar";
import SectionWrapper from "../../components/SectionWrapper";
import "../globals.css";
import "./about.css";

export default function About() {
  return (
    <>
      <Navbar />
      <SectionWrapper id="about">
        <div className="about-container">
          {/* Left: Profile Image */}
          <motion.div
            className="about-image"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          >
            <img src="/images/about.jpeg" alt="Shubhdeep Profile" />
          </motion.div>

          {/* Right: About Text */}
          <motion.div
            className="about-text"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          >
            <h1>About Me</h1>
            <p>
              I'm <span className="highlight">Shubhdeep</span>, a passionate{" "}
              <strong>Full-Stack Developer</strong> who enjoys designing and
              building clean, user-focused web applications. I love blending
              creativity with logic — crafting experiences that are both
              beautiful and functional.
            </p>

            <p>
              I’m experienced in <strong>frontend and backend technologies</strong>, and I constantly
              strive to learn new tools to improve performance, scalability, and
              design aesthetics. I believe every line of code should make an
              impact.
            </p>

            <motion.a
              href="/resume.pdf"
              className="btn-primary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              download
            >
              Download Resume
            </motion.a>
          </motion.div>
        </div>

        {/* Skills Section */}
        <motion.div
          className="skills-section"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          <h2>Technologies I Work With</h2>
          <div className="skills-grid">
            {[
              { name: "HTML", icon: "🌐" },
              { name: "CSS", icon: "🎨" },
              { name: "JavaScript", icon: "⚡" },
              { name: "React", icon: "⚛️" },
              { name: "Next.js", icon: "🚀" },
              { name: "Node.js", icon: "🟢" },
              { name: "PHP", icon: "🐘" },
              { name: "MySQL", icon: "🗄️" },
              { name: "MongoDB", icon: "🍃" },
            ].map((skill, i) => (
              <motion.div
                key={i}
                className="skill-card"
                whileHover={{
                  scale: 1.1,
                  boxShadow: "0 0 25px rgba(56, 189, 248, 0.6)",
                }}
              >
                <span className="skill-icon">{skill.icon}</span>
                <p>{skill.name}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </SectionWrapper>
    </>
  );
}
