"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

export default function ContactFooter() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef(null);
  const isInView = useInView(contentRef, { once: true, margin: "-100px" });

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-[#1a1a1d]"
    >
      {/* Content */}
      <div
        ref={contentRef}
        className="relative z-10 mx-auto max-w-4xl px-6 py-24 text-center"
      >
        {/* Main CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16"
        >
          <button className="group relative overflow-hidden bg-white px-12 py-5 font-sans text-sm uppercase tracking-wider text-[#1a1a1d] transition-all duration-500 hover:bg-white/90 hover:shadow-2xl">
            <span className="relative z-10">Begin Your Transformation</span>
            <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
          </button>
        </motion.div>

        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-6"
        >
          {/* Phone */}
          <div>
            <p className="font-sans text-xs uppercase tracking-[0.25em] text-white/40">
              Phone
            </p>
            <p className="mt-2 font-sans text-sm text-white/80">
              +91 98765 43210
            </p>
          </div>

          {/* Divider */}
          <div className="mx-auto my-8 h-[1px] w-24 bg-white/10" />

          {/* Email */}
          <div>
            <p className="font-sans text-xs uppercase tracking-[0.25em] text-white/40">
              Email
            </p>
            <a
              href="mailto:hello@interiorstudio.com"
              className="mt-2 font-sans text-sm text-white/80 transition-colors hover:text-white"
            >
              hello@interiorstudio.com
            </a>
          </div>

          {/* Divider */}
          <div className="mx-auto my-8 h-[1px] w-24 bg-white/10" />

          {/* Social Media */}
          <div>
            <p className="font-sans text-xs uppercase tracking-[0.25em] text-white/40">
              Follow Us
            </p>
            <div className="mt-4 flex justify-center gap-8">
              {["Instagram", "Pinterest", "LinkedIn", "Behance"].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="font-sans text-xs uppercase tracking-wider text-white/50 transition-colors hover:text-white/80"
                >
                  {social}
                </a>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Footer Copyright */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="mt-20"
        >
          <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-white/30">
            Interior Design Studio
          </p>
          <p className="mt-2 font-sans text-[10px] text-white/20">
            All rights reserved.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
