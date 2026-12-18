import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, BookOpen, Check, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import { PLANB_PROGRAMMES } from '@/src/data/planbData';

interface FellowshipSectionProps {
  onOpenBrochure: () => void;
  onOpenApply: (program?: string) => void;
}

export const FellowshipSection: React.FC<FellowshipSectionProps> = ({
  onOpenBrochure,
  onOpenApply,
}) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateScrollButtons = () => {
    const el = scrollContainerRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  };

  useEffect(() => {
    updateScrollButtons();
    window.addEventListener('resize', updateScrollButtons);
    return () => window.removeEventListener('resize', updateScrollButtons);
  }, []);

  const scrollTrack = (direction: 'left' | 'right') => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const step = Math.min(416, Math.max(300, Math.round(el.clientWidth * 0.75)));
    el.scrollBy({
      left: direction === 'left' ? -step : step,
      behavior: 'smooth',
    });
  };

  return (
    <section
      id="programmes"
      className="scroll-mt-20 py-16 sm:py-20 bg-[#F9F9F9] border-b border-[#E6E3DA]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="max-w-[700px]">
            <p className="text-[13px] font-semibold text-[#555555]">
              Plan B Programmes · Cohorts &amp; Skill Tracks
            </p>
            <h2 className="mt-2 font-display font-extrabold text-[clamp(1.85rem,3vw,2.65rem)] leading-[1.15] tracking-tight text-[#111111] [text-wrap:balance]">
              Programmes Built for Career Readiness
            </h2>
            <p className="mt-3 text-[16px] leading-[1.65] text-[#444444]">
              Choose from our flagship Public Policy Fellowship or complementary tracks in AI workflows, interview communication, and career orientation.
            </p>
          </div>

          <div className="flex items-center gap-2.5 shrink-0 self-start sm:self-end">
            <button
              type="button"
              onClick={() => scrollTrack('left')}
              disabled={!canScrollLeft}
              aria-label="Scroll programmes left"
              className="w-11 h-11 rounded-full border border-[#E6E3DA] bg-white hover:bg-[#FFD52F] disabled:opacity-40 disabled:hover:bg-white text-[#111111] flex items-center justify-center transition-colors cursor-pointer disabled:cursor-default"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollTrack('right')}
              disabled={!canScrollRight}
              aria-label="Scroll programmes right"
              className="w-11 h-11 rounded-full border border-[#E6E3DA] bg-white hover:bg-[#FFD52F] disabled:opacity-40 disabled:hover:bg-white text-[#111111] flex items-center justify-center transition-colors cursor-pointer disabled:cursor-default"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Horizontal Scrollable Programmes Track */}
        <div
          ref={scrollContainerRef}
          onScroll={updateScrollButtons}
          data-testid="programmes-scroll-track"
          className="mt-10 flex items-stretch gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4 [scrollbar-color:#111111_#EAE6DC] [scrollbar-width:thin]"
        >
          {PLANB_PROGRAMMES.map((prog) => {
            const isFlagship = Boolean(prog.isFlagship);
            return (
              <article
                key={prog.id}
                className={`w-[304px] sm:w-[356px] lg:w-[392px] shrink-0 snap-start rounded-[18px] p-5 sm:p-6 flex flex-col justify-between transition-colors ${
                  isFlagship
                    ? 'bg-[#FFFDF5] border-2 border-[#FFD52F]'
                    : 'bg-white border border-[#E6E3DA] hover:border-[#111111]/40'
                }`}
              >
                <div>
                  <div className="relative aspect-square w-full overflow-hidden rounded-[12px] bg-[#F7F5EF] border border-[#E6E3DA]">
                    <img
                      src={prog.image}
                      alt={prog.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {prog.tag && (
                    <span className="mt-4 inline-block bg-[#111111] text-[#FFD52F] font-display font-bold text-[11px] tracking-wide px-2.5 py-1 rounded-[6px] whitespace-nowrap">
                      {prog.tag}
                    </span>
                  )}

                  <p
                    className={`${
                      prog.tag ? 'mt-2.5' : 'mt-4'
                    } text-[12px] font-medium text-[#555555]`}
                  >
                    {prog.format}
                  </p>
                  <h3 className="mt-1 font-display font-bold text-[19px] leading-snug text-[#111111]">
                    {prog.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.6] text-[#555555]">
                    {prog.subtitle}
                  </p>

                  <ul className="mt-4 space-y-2">
                    {prog.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2 text-[13px] text-[#333333]">
                        <Check className="w-4 h-4 text-[#111111] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-[#E6E3DA]">
                  {isFlagship ? (
                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => onOpenApply(prog.title)}
                        className="inline-flex items-center justify-center gap-1.5 bg-[#FFD52F] hover:bg-[#F4C516] text-[#111111] font-display font-bold text-[13px] px-3 py-2.5 rounded-[10px] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <span>Apply</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={onOpenBrochure}
                        className="inline-flex items-center justify-center gap-1.5 bg-white hover:bg-[#111111] hover:text-white text-[#111111] font-display font-semibold text-[13px] px-3 py-2.5 rounded-[10px] border border-[#111111]/20 transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Brochure</span>
                      </button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => onOpenApply(prog.title)}
                        className="inline-flex items-center justify-center gap-1 bg-[#FFF4C2] hover:bg-[#FFD52F] text-[#111111] font-display font-bold text-[13px] px-3 py-2.5 rounded-[10px] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <span>Apply</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                      <a
                        href={prog.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center justify-center gap-1 bg-[#F7F5EF] hover:bg-[#111111] hover:text-white text-[#111111] font-display font-semibold text-[13px] px-3 py-2.5 rounded-[10px] transition-colors whitespace-nowrap"
                      >
                        <span>Details</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
