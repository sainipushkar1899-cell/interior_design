"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";

export default function Philosophy() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Parallax effect for video
  const videoY = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);
  const scaleOnScroll = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.95, 1, 1, 1.05]);

  // Refs for individual element animations
  const titleRef = useRef(null);
  const isTitleInView = useInView(titleRef, { once: true, margin: "-100px" });

  const subtitleRef = useRef(null);
  const isSubtitleInView = useInView(subtitleRef, { once: true, margin: "-50px" });

  const contentRef = useRef(null);
  const isContentInView = useInView(contentRef, { once: true, margin: "0px" });

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 0.9;
    }
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden"
    >
      {/* Video Background - Original colors, no dark overlay */}
      <motion.div
        style={{ y: videoY, scale: scaleOnScroll }}
        className="absolute inset-0 h-full w-full"
      >
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-cover"
          style={{
            imageRendering: "-webkit-optimize-contrast",
            filter: "contrast(1.02) saturate(1)",
          }}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          onLoadedData={() => setIsVideoLoaded(true)}
        >
          <source src="/body.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </motion.div>

      {/* Subtle vignette for depth - very light */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at center, transparent 60%, rgba(0,0,0,0.15) 100%)",
        }}
      />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-5xl px-6 py-24 text-center">
        {/* Main Title - Old Money reveal animation */}
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 60 }}
          animate={isTitleInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8"
        >
          <motion.span
            initial={{ width: 0 }}
            animate={isTitleInView ? { width: "80px" } : { width: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mb-6 block h-[1px] bg-gradient-to-r from-transparent via-white/60 to-transparent"
          />
          <h2 className="font-display text-4xl font-light tracking-wide text-white md:text-6xl lg:text-7xl drop-shadow-xl"
              style={{ textShadow: "0 2px 40px rgba(0,0,0,0.4)" }}>
            Our Philosophy
          </h2>
          <motion.span
            initial={{ width: 0 }}
            animate={isTitleInView ? { width: "80px" } : { width: 0 }}
            transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-6 block h-[1px] bg-gradient-to-r from-transparent via-white/60 to-transparent"
          />
        </motion.div>

        {/* Subtitle */}
        <motion.div
          ref={subtitleRef}
          initial={{ opacity: 0, y: 40 }}
          animate={isSubtitleInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12"
        >
          <p className="font-sans text-sm uppercase tracking-[0.25em] text-white/80 drop-shadow-md"
             style={{ textShadow: "0 1px 15px rgba(0,0,0,0.3)" }}>
            Timeless Design · Meticulous Craftsmanship
          </p>
        </motion.div>

        {/* Content Grid */}
        <motion.div
          ref={contentRef}
          initial={{ opacity: 0, y: 50 }}
          animate={isContentInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 1.2, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="grid gap-12 md:grid-cols-3"
        >
          {/* Column 1 */}
          <div className="text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isContentInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.8, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="mb-4 flex justify-center"
            >
              <div className="h-12 w-[1px] bg-white/50" />
            </motion.div>
            <h3 className="font-display text-xl text-white md:text-2xl drop-shadow-lg">
              Essence
            </h3>
            <p className="mt-4 font-sans text-sm leading-relaxed text-white/80 md:text-base drop-shadow">
              We believe that true luxury lies in the details. Every curve,
              every texture, every shadow is intentionally crafted to create
              spaces that breathe with life and character.
            </p>
          </div>

          {/* Column 2 */}
          <div className="text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isContentInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.8, delay: 1, ease: [0.22, 1, 0.36, 1] }}
              className="mb-4 flex justify-center"
            >
              <div className="h-12 w-[1px] bg-white/50" />
            </motion.div>
            <h3 className="font-display text-xl text-white md:text-2xl drop-shadow-lg">
              Vision
            </h3>
            <p className="mt-4 font-sans text-sm leading-relaxed text-white/80 md:text-base drop-shadow">
              Our vision transcends trends. We create interiors that stand
              the test of time—where classical elegance meets contemporary
              sophistication in perfect harmony.
            </p>
          </div>

          {/* Column 3 */}
          <div className="text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isContentInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.8, delay: 1.2, ease: [0.22, 1, 0.36, 1] }}
              className="mb-4 flex justify-center"
            >
              <div className="h-12 w-[1px] bg-white/50" />
            </motion.div>
            <h3 className="font-display text-xl text-white md:text-2xl drop-shadow-lg">
              Craft
            </h3>
            <p className="mt-4 font-sans text-sm leading-relaxed text-white/80 md:text-base drop-shadow">
              Mastery meets passion in every project. We collaborate with
              artisans, craftsmen, and designers who share our unwavering
              commitment to excellence.
            </p>
          </div>
        </motion.div>

        {/* Quote Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isContentInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 1.5, delay: 1.6, ease: [0.22, 1, 0.36, 1] }}
          className="mt-20"
        >
          <blockquote className="font-display text-lg italic text-white/90 md:text-2xl drop-shadow-xl"
                      style={{ textShadow: "0 2px 30px rgba(0,0,0,0.4)" }}>
            "Design is not just what it looks like and feels like.
            <span className="block mt-2">Design is how it works."</span>
          </blockquote>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isContentInView ? { scaleX: 1 } : { scaleX: 0 }}
            transition={{ duration: 1, delay: 2, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-6 h-[1px] w-24 bg-white/50 origin-center"
          />
        </motion.div>
      </div>
    </section>
  );
}
