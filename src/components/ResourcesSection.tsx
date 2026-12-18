import React from 'react';
import { BookOpen, ArrowRight } from 'lucide-react';
import { FREE_RESOURCES, ResourceGuide } from '@/src/data/planbData';

interface ResourcesSectionProps {
  onSelectResource: (guide: ResourceGuide) => void;
}

export const ResourcesSection: React.FC<ResourcesSectionProps> = ({ onSelectResource }) => {
  return (
    <section id="resources" className="scroll-mt-20 py-16 sm:py-20 bg-white border-b border-[#E6E3DA]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="max-w-[680px]">
          <p className="text-[13px] font-semibold text-[#555555]">Free Resources</p>
          <h2 className="mt-2 font-display font-extrabold text-[clamp(1.85rem,3vw,2.6rem)] leading-[1.15] tracking-tight text-[#111111] [text-wrap:balance]">
            Open Guides &amp; Policy Writing Templates
          </h2>
          <p className="mt-3 text-[16px] leading-[1.65] text-[#444444]">
            Start applying structured public policy frameworks immediately with free starter guides, resume checklists, and legislative research templates.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {FREE_RESOURCES.map((guide) => (
            <article
              key={guide.id}
              className="bg-[#F9F9F9] rounded-[16px] border border-[#E6E3DA] hover:border-[#111111]/40 p-6 flex flex-col justify-between transition-colors"
            >
              <div>
                <div className="w-10 h-10 rounded-[10px] bg-[#FFF4C2] text-[#111111] flex items-center justify-center">
                  <BookOpen className="w-5 h-5" aria-hidden="true" />
                </div>
                <p className="mt-4 text-[12px] font-medium text-[#555555]">
                  {guide.category} · {guide.readTime}
                </p>
                <h3 className="mt-1.5 font-display font-bold text-[18px] leading-snug text-[#111111]">
                  {guide.title}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.6] text-[#555555]">
                  {guide.summary}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onSelectResource(guide)}
                className="mt-6 w-full inline-flex items-center justify-center gap-2 bg-[#F7F5EF] hover:bg-[#FFD52F] text-[#111111] font-display font-semibold text-[13px] px-4 py-2.5 rounded-[10px] transition-colors cursor-pointer"
              >
                <span>Open &amp; Download</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
