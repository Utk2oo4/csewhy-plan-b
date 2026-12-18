import React from 'react';
import { Check, Minus, ArrowRight } from 'lucide-react';
import { FIT_CHECKLIST, TARGET_PERSONAS, WHY_PILLARS } from '@/src/data/planbData';

interface WhyPlanBSectionProps {
  onOpenApply: () => void;
}

export const PlanBMindsetBand: React.FC = () => {
  return (
    <section id="planb-mindset" className="scroll-mt-20 bg-[#111111] text-white py-14 sm:py-16">
      <div className="max-w-[960px] mx-auto px-4 sm:px-6 text-center">
        <p className="text-[12px] font-semibold tracking-wider uppercase text-[#FFD52F]">
          The Plan B Mindset
        </p>
        <blockquote className="mt-4 font-display font-bold text-[clamp(1.65rem,3vw,2.5rem)] leading-[1.22] tracking-tight text-white [text-wrap:balance]">
          “A longer exam journey should never mean putting your entire career on hold.”
        </blockquote>
        <p className="mt-4 text-[15px] text-[#CFCBC0] max-w-[600px] mx-auto">
          Plan B is not about giving up on Civil Services. It is about converting years of rigorous study into real-world policy skills and professional dignity.
        </p>
      </div>
    </section>
  );
};

export const WhyPlanBSection: React.FC<WhyPlanBSectionProps> = ({ onOpenApply }) => {
  return (
    <section id="why-planb" className="scroll-mt-20 bg-[#F7F5EF] border-b border-[#E6E3DA]">
      {/* Why Plan B Core Pillars & Persona Fit */}
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-16 sm:py-20">
        <div className="max-w-[720px]">
          <p className="text-[13px] font-semibold text-[#555555]">Why Plan B Matters</p>
          <h2 className="mt-2 font-display font-extrabold text-[clamp(1.85rem,3vw,2.6rem)] leading-[1.15] tracking-tight text-[#111111] [text-wrap:balance]">
            Your UPSC preparation can open{' '}
            <span className="bg-[#FFD52F] px-2 py-0.5 rounded-[8px]">more than one door.</span>
          </h2>
          <p className="mt-3 text-[16px] leading-[1.65] text-[#444444]">
            Aspirants invest years building rare depth in governance, economics, law, and structured reasoning. Yet exam cycles are unpredictable—Plan B ensures those skills pay dividends in the real economy.
          </p>
        </div>

        {/* 3 Numbered Pillars */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {WHY_PILLARS.map((pillar) => (
            <div
              key={pillar.number}
              className="bg-white rounded-[16px] border border-[#E6E3DA] p-6"
            >
              <span className="inline-block font-display font-bold text-[13px] bg-[#FFD52F] text-[#111111] px-2.5 py-1 rounded-md tabular-nums">
                {pillar.number}
              </span>
              <h3 className="mt-4 font-display font-bold text-[19px] text-[#111111]">
                {pillar.title}
              </h3>
              <p className="mt-2 text-[14px] leading-[1.65] text-[#555555]">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>

        {/* Who Plan B Is For */}
        <div className="mt-14">
          <h3 className="font-display font-bold text-[22px] text-[#111111]">
            Who the Fellowship Is Built For
          </h3>
          <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-6">
            {TARGET_PERSONAS.map((persona) => (
              <div
                key={persona.title}
                className="bg-white rounded-[16px] border border-[#E6E3DA] p-6"
              >
                <h4 className="font-display font-bold text-[17px] text-[#111111]">
                  {persona.title}
                </h4>
                <p className="mt-2 text-[14px] leading-[1.6] text-[#555555]">
                  {persona.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Two-Column Honest Fit Checklist */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-[16px] border-2 border-[#FFD52F] p-6 sm:p-7">
            <h3 className="font-display font-bold text-[19px] text-[#111111]">
              Plan B is right for you if…
            </h3>
            <ul className="mt-5 space-y-3.5">
              {FIT_CHECKLIST.rightForYou.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[14px] leading-[1.6] text-[#333333]">
                  <span className="mt-0.5 w-5 h-5 rounded-full bg-[#FFD52F] text-[#111111] flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5" strokeWidth={2.5} aria-hidden="true" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-[16px] border border-[#E6E3DA] p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <h3 className="font-display font-bold text-[19px] text-[#111111]">
                Plan B may wait if…
              </h3>
              <ul className="mt-5 space-y-3.5">
                {FIT_CHECKLIST.notPriority.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[14px] leading-[1.6] text-[#555555]">
                    <span className="mt-0.5 w-5 h-5 rounded-full bg-[#F1EFE7] text-[#555555] flex items-center justify-center shrink-0">
                      <Minus className="w-3.5 h-3.5" strokeWidth={2.5} aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 pt-5 border-t border-[#E6E3DA] flex flex-wrap items-center justify-between gap-4">
              <p className="text-[13px] font-medium text-[#444444]">
                Ready to keep more career doors open?
              </p>
              <button
                type="button"
                onClick={onOpenApply}
                className="inline-flex items-center gap-2 bg-[#111111] hover:bg-[#2A2A2A] text-[#FFD52F] font-display font-bold text-[13px] px-4 py-2.5 rounded-[10px] transition-colors cursor-pointer"
              >
                <span>Join Next Cohort</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
