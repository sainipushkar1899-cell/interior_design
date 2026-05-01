"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";

// Project 1 images
const project1Images = [
  "/temp_projects/project_1/P_1_1.png",
  "/temp_projects/project_1/P_1_2.png",
  "/temp_projects/project_1/P_1_3.png",
];

// Project 2 images
const project2Images = [
  "/temp_projects/project_2/P_2_1.png",
  "/temp_projects/project_2/P_2_2.png",
];

interface ProjectCardProps {
  title: string;
  location: string;
  images: string[];
  index: number;
  isInView: boolean;
}

function ProjectCard({ title, location, images, index, isInView }: ProjectCardProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Auto-cycle through images every 6 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % images.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 80 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 80 }}
      transition={{ duration: 1.2, delay: index * 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="relative w-full max-w-2xl overflow-hidden bg-black/20 backdrop-blur-sm"
    >
      {/* Image Container with Ken Burns Effect */}
      <div className="relative aspect-[16/10] w-full overflow-hidden">
        {images.map((src, idx) => (
          <div
            key={src}
            className="absolute inset-0"
            style={{
              opacity: currentImageIndex === idx ? 1 : 0,
              transition: "opacity 1.5s ease-in-out",
              zIndex: currentImageIndex === idx ? 1 : 0,
            }}
          >
            <div
              className="h-full w-full bg-cover bg-center"
              style={{
                backgroundImage: `url(${src})`,
                transform: currentImageIndex === idx ? "scale(1.1)" : "scale(1)",
                transition: "transform 6s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
              }}
            />
          </div>
        ))}

        {/* Subtle dark overlay for text readability */}
        <div className="absolute inset-0 bg-black/10" />
      </div>

      {/* Project Info */}
      <div className="bg-black/30 px-8 py-6 text-center backdrop-blur-sm">
        <motion.h3
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, delay: index * 0.3 + 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-2xl font-light tracking-wide text-white md:text-3xl"
        >
          {title}
        </motion.h3>
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.8, delay: index * 0.3 + 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="mt-2 font-sans text-xs uppercase tracking-[0.2em] text-white/60"
        >
          {location}
        </motion.p>

        {/* Image indicators */}
        <div className="mt-4 flex justify-center gap-2">
          {images.map((_, idx) => (
            <div
              key={idx}
              className={`h-[2px] transition-all duration-500 ${
                currentImageIndex === idx ? "w-8 bg-white/80" : "w-4 bg-white/30"
              }`}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef(null);
  const isInView = useInView(contentRef, { once: true, margin: "-100px" });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "center center"],
  });

  // Subtle scale effect on scroll
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.02]);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden"
    >
      {/* Background Image with Dark Tint */}
      <motion.div
        style={{ scale }}
        className="absolute inset-0"
      >
        <div
          className="h-full w-full bg-cover bg-center"
          style={{
            backgroundImage: "url(/work.png)",
          }}
        />
        {/* Dark tint overlay */}
        <div
          className="absolute inset-0"
          style={{
            backgroundColor: "rgba(0, 0, 0, 0.4)",
          }}
        />
        {/* Subtle vignette */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.3) 100%)",
          }}
        />
      </motion.div>

      {/* Content */}
      <div
        ref={contentRef}
        className="relative z-10 flex w-full flex-col items-center gap-16 px-6 py-24"
      >
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="text-center"
        >
          <motion.span
            initial={{ width: 0 }}
            animate={isInView ? { width: "60px" } : { width: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mb-6 block h-[1px] bg-gradient-to-r from-transparent via-white/50 to-transparent"
          />
          <h2 className="font-display text-3xl font-light tracking-wide text-white md:text-5xl">
            Selected Works
          </h2>
          <motion.span
            initial={{ width: 0 }}
            animate={isInView ? { width: "60px" } : { width: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-6 block h-[1px] bg-gradient-to-r from-transparent via-white/50 to-transparent"
          />
        </motion.div>

        {/* Project Cards */}
        <div className="flex flex-col items-center gap-16">
          <ProjectCard
            title="Residence Altair"
            location="Mumbai, India"
            images={project1Images}
            index={0}
            isInView={isInView}
          />

          <ProjectCard
            title="Villa Serenity"
            location="Goa, India"
            images={project2Images}
            index={1}
            isInView={isInView}
          />
        </div>
      </div>
    </section>
  );
}
