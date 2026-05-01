"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Hero from "@/components/Hero";
import Philosophy from "@/components/Philosophy";
import Projects from "@/components/Projects";
import Reviews from "@/components/Reviews";
import ContactFooter from "@/components/ContactFooter";

export default function Home() {
  const projectsRef = useRef<HTMLDivElement>(null);
  const reviewsRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress: projectsScroll } = useScroll({
    target: projectsRef,
    offset: ["start end", "end start"],
  });

  const { scrollYProgress: reviewsScroll } = useScroll({
    target: reviewsRef,
    offset: ["start end", "end start"],
  });

  // Smooth roll-in effect for Projects
  const projectsOpacity = useTransform(projectsScroll, [0, 0.2, 0.5, 1], [0, 0, 1, 1]);
  const projectsScale = useTransform(projectsScroll, [0, 0.3, 1], [0.95, 1, 1]);

  // Smooth roll-in effect for Reviews
  const reviewsOpacity = useTransform(reviewsScroll, [0, 0.2, 0.5, 1], [0, 0, 1, 1]);
  const reviewsScale = useTransform(reviewsScroll, [0, 0.3, 1], [0.95, 1, 1]);

  return (
    <main className="min-h-screen bg-primary-50">
      <Hero />
      <Philosophy />

      {/* Projects section with smooth roll-in transition */}
      <motion.div
        ref={projectsRef}
        style={{ opacity: projectsOpacity, scale: projectsScale }}
        className="relative"
      >
        <Projects />
      </motion.div>

      {/* Reviews section with smooth roll-in transition */}
      <motion.div
        ref={reviewsRef}
        style={{ opacity: reviewsOpacity, scale: reviewsScale }}
        className="relative"
      >
        <Reviews />
      </motion.div>

      {/* Contact Footer */}
      <ContactFooter />
    </main>
  );
}
