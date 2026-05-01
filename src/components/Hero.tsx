"use client";

import { motion } from "framer-motion";
import { useRef, useEffect, useState } from "react";

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 0.8;
    }
  }, []);

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Video Background with enhanced quality */}
      <div className="absolute inset-0 bg-black">
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-cover"
          style={{
            // Enhanced video rendering for better quality
            imageRendering: "-webkit-optimize-contrast",
            filter: "contrast(1.05) saturate(1.02)",
          }}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          onLoadedData={() => setIsVideoLoaded(true)}
        >
          <source src="/i_am_building_a_website_and_fo.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>

      {/* Subtle vignette effect - only corners, not sides */}
      {/* This enhances focus on center content without blurring edges */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.35) 100%)",
        }}
      />

      {/* Dark overlay for text readability */}
      <div className="absolute inset-0 bg-black/30" />

      {/* Hero Content */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl"
        >
          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="mb-4 font-sans text-sm uppercase tracking-[0.3em] text-primary-200"
          >
            Interior Design Studio
          </motion.p>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-5xl font-light leading-tight text-white md:text-7xl lg:text-8xl"
            style={{
              textShadow: "0 2px 40px rgba(0,0,0,0.5)",
            }}
          >
            Crafting Spaces,<br />
            <span className="font-normal">Curating Dreams</span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto mt-6 max-w-xl font-sans text-lg text-primary-200 md:text-xl"
            style={{
              textShadow: "0 1px 20px rgba(0,0,0,0.4)",
            }}
          >
            Where sophisticated design meets timeless elegance.
            We transform houses into extraordinary homes.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center"
          >
            <button className="group relative overflow-hidden rounded-none bg-white px-8 py-4 font-sans text-sm uppercase tracking-wider text-primary-900 transition-all duration-300 hover:bg-primary-100">
              <span className="relative z-10">View Our Work</span>
            </button>
            <button className="group relative overflow-hidden border border-white/60 bg-transparent px-8 py-4 font-sans text-sm uppercase tracking-wider text-white transition-all duration-300 hover:border-white hover:bg-white/10">
              <span className="relative z-10">Get in Touch</span>
            </button>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2"
        >
          <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-white/60">
            Scroll
          </span>
          <div className="h-12 w-[1px] bg-gradient-to-b from-white/60 to-transparent" />
        </motion.div>
      </motion.div>
    </section>
  );
}
