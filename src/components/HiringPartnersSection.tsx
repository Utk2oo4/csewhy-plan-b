import React from 'react';
import { ASSETS, HIRING_PARTNERS } from '@/src/data/planbData';

export const HiringPartnersSection: React.FC = () => {
  return (
    <section id="partners" className="scroll-mt-20 py-16 sm:py-20 bg-white border-b border-[#E6E3DA]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="text-center max-w-[700px] mx-auto">
          <p className="text-[13px] font-semibold text-[#555555]">
            Hiring &amp; Ecosystem Network
          </p>
          <h2 className="mt-2 font-display font-extrabold text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.15] tracking-tight text-[#111111] [text-wrap:balance]">
            Where Plan B Learners &amp; Fellows Work
          </h2>
          <p className="mt-3 text-[15px] sm:text-[16px] leading-[1.65] text-[#444444]">
            Our students and alumni contribute across public policy, education research, consulting, fintech, and mission-driven technology organizations.
          </p>
        </div>

        {/* Official Partner Logos Grid (CSEWhy-style crisp logo cards) */}
        <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {HIRING_PARTNERS.map((partner) => (
            <div
              key={partner.name}
              className="group bg-[#F9F9F9] hover:bg-white rounded-[14px] border border-[#E6E3DA] hover:border-[#111111]/35 p-5 flex flex-col items-center justify-center text-center transition-colors min-h-[126px]"
            >
              <div className="h-12 w-full flex items-center justify-center">
                <img
                  src={partner.logo}
                  alt={`${partner.name} logo`}
                  referrerPolicy="no-referrer"
                  className="max-h-10 max-w-[128px] w-auto object-contain grayscale-[25%] group-hover:grayscale-0 transition-all duration-200"
                />
              </div>
              <p className="mt-3 font-display font-semibold text-[13px] text-[#111111]">
                {partner.name}
              </p>
              <p className="text-[11px] text-[#666666]">{partner.sector}</p>
            </div>
          ))}

          {/* Incubator Card matching CSEWhy's IIM Bangalore Trust Card */}
          <div className="col-span-1 sm:col-span-2 md:col-span-3 lg:col-span-2 bg-[#111111] text-white rounded-[14px] p-5 flex flex-col sm:flex-row items-center sm:items-center text-center sm:text-left gap-3.5 sm:gap-4">
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-[10px] bg-white p-1.5 flex items-center justify-center shrink-0">
              <img
                src={ASSETS.iimBangaloreImg}
                alt="IIM Bangalore"
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <p className="text-[11px] font-semibold text-[#FFD52F]">Ecosystem Recognition</p>
              <p className="font-display font-bold text-[14px] sm:text-[15px] leading-snug text-white">
                Incubated at IIM Bangalore &amp; Backed by Google for Startups
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
