"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";

const reviews = [
  {
    quote: "Everything exudes a blend of modern creativity and comfort... from plush seating to ambient lighting, it's a wonderful experience.",
    author: "Sachin Raikwar",
  },
  {
    quote: "A world where style meets comfort. Our office design offers a warm, inviting atmosphere that makes every visit delightful.",
    author: "Devendra Kushwah",
  },
  {
    quote: "A wonderful decision. They understood our requirement for a simple yet unique minimalist interior without compromising on quality.",
    author: "Ojaswita Dubey",
  },
];

export default function Reviews() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef(null);
  const isInView = useInView(contentRef, { once: true, margin: "-150px" });
  const [currentReviewIndex, setCurrentReviewIndex] = useState(0);

  // Auto-cycle through reviews every 6 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentReviewIndex((prev) => (prev + 1) % reviews.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="reviews"
      ref={sectionRef}
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden"
    >
      {/* Background Image with Dark Overlay and Blur */}
      <div className="absolute inset-0">
        <div
          className="h-full w-full bg-cover bg-center"
          style={{
            backgroundImage: "url(/review_bg.png)",
            filter: "blur(8px)",
            transform: "scale(1.1)",
          }}
        />
        {/* Dark overlay */}
        <div
          className="absolute inset-0"
          style={{
            backgroundColor: "rgba(0, 0, 0, 0.6)",
          }}
        />
        {/* Subtle vignette */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.4) 100%)",
          }}
        />
      </div>

      {/* Content */}
      <div
        ref={contentRef}
        className="relative z-10 mx-auto max-w-5xl px-6 py-24 text-center"
      >
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16"
        >
          <p className="font-sans text-xs uppercase tracking-[0.3em] text-white/50">
            Client Words
          </p>
        </motion.div>

        {/* Reviews Carousel */}
        <div className="relative h-64 md:h-48">
          {reviews.map((review, idx) => (
            <motion.div
              key={review.author}
              initial={{ opacity: 0, y: 30 }}
              animate={{
                opacity: currentReviewIndex === idx ? 1 : 0,
                y: currentReviewIndex === idx ? 0 : 30,
                scale: currentReviewIndex === idx ? 1 : 0.98,
              }}
              transition={{
                duration: 1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`absolute inset-0 flex flex-col items-center justify-center ${
                currentReviewIndex === idx ? "pointer-events-auto" : "pointer-events-none"
              }`}
            >
              {/* Quote */}
              <blockquote
                className="font-display text-xl font-light leading-relaxed text-white md:text-3xl lg:text-4xl"
                style={{ textShadow: "0 2px 30px rgba(0,0,0,0.5)" }}
              >
                "{review.quote}"
              </blockquote>

              {/* Author */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={currentReviewIndex === idx ? { opacity: 1 } : { opacity: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="mt-8"
              >
                <div className="mx-auto mb-4 h-[1px] w-16 bg-white/30" />
                <p className="font-sans text-sm uppercase tracking-[0.2em] text-white/60">
                  {review.author}
                </p>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Review Indicators */}
        <div className="mt-12 flex justify-center gap-3">
          {reviews.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentReviewIndex(idx)}
              className={`h-[2px] transition-all duration-700 ${
                currentReviewIndex === idx
                  ? "w-12 bg-white/80"
                  : "w-6 bg-white/20 hover:bg-white/40"
              }`}
              aria-label={`Go to review ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
