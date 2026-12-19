import React from 'react';
import { FOUNDER_PROFILE } from '@/src/data/planbData';

export const FounderSection: React.FC = () => {
  return (
    <section id="founder" className="scroll-mt-20 py-16 sm:py-20 bg-white border-b border-[#E6E3DA]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="bg-white rounded-[20px] border border-[#E6E3DA] p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Authentic Founder Photograph */}
            <div className="lg:col-span-5">
              <div className="max-w-[400px] mx-auto w-full">
                <div className="relative rounded-[18px] overflow-hidden bg-[#F7F5EF] border border-[#E6E3DA] aspect-[3/4]">
                  <img
                    src={FOUNDER_PROFILE.image}
                    alt={`${FOUNDER_PROFILE.name}, ${FOUNDER_PROFILE.role}`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div className="mt-4 text-center">
                  <p className="font-display font-bold text-[18px] text-[#111111]">
                    {FOUNDER_PROFILE.name}
                  </p>
                  <p className="mt-0.5 text-[13px] leading-[1.55] text-[#555555]">
                    {FOUNDER_PROFILE.role} · {FOUNDER_PROFILE.credentials[0]}
                  </p>
                  <p className="mt-1 text-[12px] leading-[1.5] text-[#555555] flex flex-wrap sm:flex-nowrap items-center justify-center gap-x-1.5">
                    <span className="whitespace-nowrap">{FOUNDER_PROFILE.credentials[1]}</span>
                    <span aria-hidden="true">·</span>
                    <span className="whitespace-nowrap">{FOUNDER_PROFILE.credentials[2]}</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Founder's Perspective Editorial Column */}
            <div className="lg:col-span-7 space-y-5">
              <p className="text-[13px] font-semibold text-[#555555]">
                About CSE Plan B
              </p>
              <h2 className="font-display font-extrabold text-[clamp(1.65rem,2.7vw,2.35rem)] leading-[1.18] tracking-tight text-[#111111] [text-wrap:balance]">
                {FOUNDER_PROFILE.headline}
              </h2>

              <div className="space-y-4 text-[15px] leading-[1.7] text-[#444444]">
                {FOUNDER_PROFILE.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>

              <blockquote className="pt-4 border-t border-[#E6E3DA] font-display font-bold text-[18px] sm:text-[20px] text-[#111111]">
                {FOUNDER_PROFILE.quote}
              </blockquote>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
