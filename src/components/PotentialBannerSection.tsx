import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ASSETS } from '@/src/data/planbData';

export const PotentialBannerSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Gentle scroll-linked drift and scale on the quote text and backdrop
  const textY = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ? [0, 0] : [36, -36]);
  const textScale = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    prefersReducedMotion ? [1, 1, 1] : [0.96, 1.02, 0.98],
  );
  const textOpacity = useTransform(
    scrollYProgress,
    [0, 0.25, 0.75, 1],
    prefersReducedMotion ? [1, 1, 1, 1] : [0.75, 1, 1, 0.8],
  );
  const bgY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? ['0%', '0%'] : ['-5%', '5%'],
  );

  return (
    <section
      ref={sectionRef}
      id="potential-banner"
      className="scroll-mt-20 relative overflow-hidden border-b border-[#E6E3DA] min-h-[380px] sm:min-h-[440px] lg:min-h-[500px] flex items-center justify-center"
    >
      {/* Background Image with subtle scroll parallax */}
      <motion.div
        aria-hidden="true"
        style={{ y: bgY }}
        className="absolute inset-0 -inset-y-8 pointer-events-none"
      >
        <img
          src={ASSETS.rashtrapatiBhavanBannerImg}
          alt=""
          className="w-full h-full object-cover object-center scale-105"
        />
      </motion.div>

      {/* Atmospheric contrast overlay so the quote stays crisp over daylight architecture */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#111111]/60 via-[#111111]/55 to-[#111111]/75"
      />

      {/* Scroll-responsive Quote Content */}
      <div className="relative z-10 max-w-[960px] mx-auto px-4 sm:px-6 py-16 sm:py-20 text-center">
        <motion.div style={{ y: textY, scale: textScale, opacity: textOpacity }}>
          <span className="inline-block bg-[#FFD52F] text-[#111111] font-display font-bold text-[11px] sm:text-[12px] tracking-wider uppercase px-3.5 py-1 rounded-full shadow-xs">
            Beyond One Exam
          </span>

          <blockquote className="mt-5 font-display font-extrabold text-[clamp(1.65rem,3.3vw,2.85rem)] leading-[1.2] tracking-tight text-white [text-wrap:balance] drop-shadow-sm">
            “UPSC tests your potential for one career. The world needs it for{' '}
            <span className="text-[#FFD52F]">a thousand more</span>”
          </blockquote>
        </motion.div>
      </div>
    </section>
  );
};
