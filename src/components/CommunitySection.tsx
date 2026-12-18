import React from 'react';
import { COMMUNITY_HIGHLIGHTS } from '@/src/data/planbData';

export const CommunitySection: React.FC = () => {
  return (
    <section id="community" className="scroll-mt-20 py-16 sm:py-20 bg-[#F9F9F9] border-b border-[#E6E3DA]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="max-w-[680px]">
          <p className="text-[13px] font-semibold text-[#555555]">Community &amp; Graduation Day</p>
          <h2 className="mt-2 font-display font-extrabold text-[clamp(1.85rem,3vw,2.6rem)] leading-[1.15] tracking-tight text-[#111111] [text-wrap:balance]">
            Cohort Gatherings, Reviews &amp; Graduation Milestones
          </h2>
          <p className="mt-3 text-[16px] leading-[1.65] text-[#444444]">
            Preparing for competitive exams can feel isolating. Plan B brings aspirants together into an active peer community focused on research output and mutual growth.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {COMMUNITY_HIGHLIGHTS.map((item) => (
            <figure
              key={item.id}
              className="bg-white rounded-[18px] border border-[#E6E3DA] overflow-hidden flex flex-col"
            >
              <div className="aspect-[4/3] w-full bg-[#F7F5EF] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <figcaption className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-[12px] font-semibold text-[#555555]">{item.tag}</p>
                  <h3 className="mt-1.5 font-display font-bold text-[18px] text-[#111111]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.6] text-[#555555]">
                    {item.caption}
                  </p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};
