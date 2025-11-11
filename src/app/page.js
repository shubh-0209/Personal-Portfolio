"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import Navbar from "../components/Navbar";
import SectionWrapper from "../components/SectionWrapper";
import "./globals.css";
import "./Home.css"; // 👈 Create this file

export default function Home() {
  const router = useRouter();

  return (
    <>
      <Navbar />
      <SectionWrapper id="home">
        <div className="hero">
          {/* Background Decorative Circles */}
          <div className="bg-circle circle1"></div>
          <div className="bg-circle circle2"></div>

          {/* Left Section */}
          <motion.div
            className="hero-left"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          >
            <h1 className="hero-title">
              Hi, I'm <span className="highlight">Shubhdeep</span>
            </h1>
            <p className="hero-subtitle">
              A passionate <span>Full-Stack Developer</span> who loves building
              elegant, scalable, and modern web experiences.
            </p>

            <motion.div
              className="cta-buttons"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <button
                className="btn-primary"
                onClick={() => router.push("/projects")}
              >
                View My Work
              </button>
              <button
                className="btn-outline"
                onClick={() => router.push("/contact")}
              >
                Contact Me
              </button>
            </motion.div>
          </motion.div>

          {/* Right Section */}
          <motion.div
            className="hero-right"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          >
            <motion.img
              src="/images/about.jpeg"
              alt="Developer portrait"
              className="profile-img"
              animate={{ y: [0, -10, 0] }}
              transition={{
                repeat: Infinity,
                duration: 3,
                ease: "easeInOut",
              }}
            />
            <motion.img
              src="/images/coding-bg.jpg"
              alt="Coding background"
              className="bg-img"
              initial={{ scale: 1.1 }}
              animate={{ scale: 1 }}
              transition={{ duration: 2 }}
            />
          </motion.div>
        </div>
      </SectionWrapper>
    </>
  );
}
