import React, { useEffect, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, FileText } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ASSETS, HERO_HIGHLIGHTS } from '@/src/data/planbData';

interface HeroSectionProps {
  onOpenBrochure: () => void;
  onOpenApply: () => void;
}

const SHOWCASE_SLIDES = [
  {
    id: 'fellowship',
    kicker: 'Flagship Cohort · 8 Weeks',
    title: 'Public Policy Fellowship',
    description:
      'Turn your UPSC polity, economics, and governance knowledge into policy briefs, parliamentary research packs, and an employable portfolio.',
    image: ASSETS.policyFellowshipImg,
    alt: 'Public Policy Fellowship cover showing policy brief and Indian Parliament backdrop',
    objectFit: 'object-cover object-top',
  },
  {
    id: 'community',
    kicker: 'Live Mentorship · Cohort Network',
    title: 'Learn With Practitioners',
    description:
      'Weekly live classes, peer feedback, and direct mentorship designed around an aspirant’s preparation schedule.',
    image: ASSETS.communityGroupImg,
    alt: 'CSEWhy cohort members and mentors gathered together',
    objectFit: 'object-cover object-center',
  },
  {
    id: 'pathways',
    kicker: 'Careers · Research · Impact',
    title: 'A Dignified Parallel Path',
    description:
      'Prepare confidently for fellowships, think tanks, CSR teams, and legislative research roles without putting your future on hold.',
    image: ASSETS.heroBg,
    alt: 'Aspirant holding Public Policy study material beside institutional columns',
    objectFit: 'object-cover object-center',
  },
];

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenBrochure, onOpenApply }) => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const current = SHOWCASE_SLIDES[activeSlide];

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev === SHOWCASE_SLIDES.length - 1 ? 0 : prev + 1));
    }, 1500);
    return () => window.clearInterval(timer);
  }, [isPaused, activeSlide]);

  const handlePrev = () => {
    setActiveSlide((prev) => (prev === 0 ? SHOWCASE_SLIDES.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveSlide((prev) => (prev === SHOWCASE_SLIDES.length - 1 ? 0 : prev + 1));
  };

  return (
    <section
      id="hero"
      className="scroll-mt-20 relative overflow-hidden bg-gradient-to-b from-[#FFFDF5] via-[#FFF9E2]/60 to-[#F9F9F9] pt-10 pb-16 sm:pt-14 sm:pb-20 border-b border-[#E6E3DA]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Two-column CSEWhy-style Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-6 space-y-6">
            <p className="text-[13px] font-semibold tracking-wide text-[#555555]">
              CSEWhy Plan B · Public Policy Fellowship &amp; Career Pathways
            </p>

            <h1 className="font-display font-extrabold text-[clamp(2.25rem,4.1vw,3.65rem)] leading-[1.08] tracking-[-0.03em] text-[#111111] [text-wrap:balance]">
              India’s 1st{' '}
              <span className="inline-block bg-[#FFD52F] text-[#111111] px-2.5 py-0.5 rounded-[10px]">
                online school
              </span>{' '}
              for aspirants
            </h1>

            <p className="text-[16px] sm:text-[17px] leading-[1.68] text-[#444444] max-w-[560px]">
              Build a real-world career alongside your exam preparation—with guaranteed placement opportunities, direct hiring partner access, live practitioner-led cohorts, and verifiable portfolios.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <a
                href="#programmes"
                className="inline-flex items-center gap-2.5 bg-[#FFD52F] hover:bg-[#F4C516] text-[#111111] font-display font-bold text-[15px] px-7 py-4 rounded-[14px] border border-[#111111]/10 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
              >
                <span>Explore Plan B Programmes</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onOpenBrochure}
                className="inline-flex items-center gap-2 bg-white hover:bg-[#F7F5EF] text-[#111111] font-display font-semibold text-[15px] px-6 py-4 rounded-[14px] border border-[#111111]/20 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
              >
                <FileText className="w-4 h-4" aria-hidden="true" />
                <span>Download Brochure</span>
              </button>
            </div>

            {/* Institutional Recognition Strip (clean aligned credentials) */}
            <div className="pt-2 flex flex-wrap items-center gap-x-4 gap-y-2.5 text-[13px] text-[#555555]">
              <div className="flex items-center gap-2">
                <img
                  src={ASSETS.iimBangaloreImg}
                  alt="IIM Bangalore"
                  referrerPolicy="no-referrer"
                  className="h-6 w-auto object-contain"
                />
                <span className="font-medium text-[#111111]">Incubated at IIM Bangalore</span>
              </div>
              <span aria-hidden="true" className="hidden sm:inline text-[#BDB8AA]">
                ·
              </span>
              <span className="font-medium text-[#111111]">Backed by Google for Startups</span>
            </div>
          </div>

          {/* Right Interactive Showcase Carousel (CSEWhy.com signature Hero Stage) */}
          <div className="lg:col-span-6">
            <div
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              onFocusCapture={() => setIsPaused(true)}
              onBlurCapture={() => setIsPaused(false)}
              className="relative bg-white rounded-[20px] border border-[#E6E3DA] p-4 sm:p-5 shadow-sm"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[14px] bg-[#F7F5EF]">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.img
                    key={current.id}
                    src={current.image}
                    alt={current.alt}
                    referrerPolicy="no-referrer"
                    initial={prefersReducedMotion ? false : { opacity: 0.4, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0.4, x: -24 }}
                    transition={{ duration: 0.3, ease: 'easeOut' }}
                    className={`w-full h-full ${current.objectFit}`}
                  />
                </AnimatePresence>
              </div>

              <div className="mt-4 flex items-start justify-between gap-4">
                <div>
                  <p className="text-[12px] font-medium text-[#555555]">{current.kicker}</p>
                  <h2 className="mt-0.5 font-display font-bold text-[20px] text-[#111111]">
                    {current.title}
                  </h2>
                  <p className="mt-1 text-[14px] leading-[1.55] text-[#555555]">
                    {current.description}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0 pt-1">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous showcase slide"
                    className="w-10 h-10 rounded-full border border-[#E6E3DA] bg-white hover:bg-[#FFD52F] text-[#111111] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next showcase slide"
                    className="w-10 h-10 rounded-full border border-[#E6E3DA] bg-white hover:bg-[#FFD52F] text-[#111111] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Slide Indicator Dots */}
              <div className="mt-4 flex items-center justify-center gap-2" role="tablist" aria-label="Hero showcase slides">
                {SHOWCASE_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeSlide}
                    aria-label={`Show slide ${idx + 1}: ${slide.title}`}
                    onClick={() => setActiveSlide(idx)}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      idx === activeSlide
                        ? 'w-7 bg-[#111111]'
                        : 'w-2 bg-[#D6D2C7] hover:bg-[#9E9A8E]'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Highlights Card Below Hero Split (CSEWhy.com pattern) */}
        <div className="mt-12 bg-white rounded-[18px] border border-[#E6E3DA] shadow-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E6E3DA]">
            {HERO_HIGHLIGHTS.map((item) => (
              <div key={item.value} className="px-6 py-5 flex flex-col justify-center">
                <span className="font-display font-extrabold text-[22px] sm:text-[24px] tracking-tight text-[#111111] tabular-nums">
                  {item.value}
                </span>
                <span className="mt-0.5 text-[13px] font-medium text-[#555555]">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
