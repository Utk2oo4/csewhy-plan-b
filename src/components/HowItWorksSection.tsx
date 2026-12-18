import React from 'react';
import { HOW_IT_WORKS_STEPS } from '@/src/data/planbData';

export const HowItWorksSection: React.FC = () => {
  return (
    <section id="how-it-works" className="scroll-mt-20 py-16 sm:py-20 bg-[#F9F9F9] border-b border-[#E6E3DA]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="max-w-[680px]">
          <p className="text-[13px] font-semibold text-[#555555]">How It Works</p>
          <h2 className="mt-2 font-display font-extrabold text-[clamp(1.85rem,3vw,2.6rem)] leading-[1.15] tracking-tight text-[#111111] [text-wrap:balance]">
            Apply, Learn, Build, and Earn
          </h2>
          <p className="mt-3 text-[16px] leading-[1.65] text-[#444444]">
            A structured 8-week progression engineered to move you from exam theory to publishable policy outputs and real career applications.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {HOW_IT_WORKS_STEPS.map((item) => (
            <div
              key={item.step}
              className="bg-white rounded-[16px] border border-[#E6E3DA] p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-[10px] bg-[#111111] text-[#FFD52F] font-display font-bold text-[14px] tabular-nums">
                    {item.step}
                  </span>
                  <span className="font-display font-extrabold text-[15px] text-[#111111] bg-[#FFD52F] px-3 py-1 rounded-md">
                    {item.verb}
                  </span>
                </div>
                <h3 className="mt-5 font-display font-bold text-[18px] text-[#111111]">
                  {item.title}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.65] text-[#555555]">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
