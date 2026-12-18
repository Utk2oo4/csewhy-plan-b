import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { FAQ_ITEMS } from '@/src/data/planbData';

export const FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? '' : id));
  };

  return (
    <section id="faqs" className="scroll-mt-20 py-16 sm:py-20 bg-[#F9F9F9] border-b border-[#E6E3DA]">
      <div className="max-w-[880px] mx-auto px-4 sm:px-6">
        <div className="text-center max-w-[660px] mx-auto">
          <p className="text-[13px] font-semibold text-[#555555]">Frequently Asked Questions</p>
          <h2 className="mt-2 font-display font-extrabold text-[clamp(1.85rem,3vw,2.6rem)] leading-[1.15] tracking-tight text-[#111111] [text-wrap:balance]">
            Your Plan B questions,{' '}
            <span className="bg-[#FFD52F] px-2 py-0.5 rounded-[8px]">answered</span>
          </h2>
          <p className="mt-3 text-[15px] sm:text-[16px] leading-[1.65] text-[#444444]">
            Clear answers about joining the Public Policy Fellowship alongside Civil Services preparation, curriculum outputs, and career pathways.
          </p>
        </div>

        {/* Exact CSEWhy Accordion Pattern in Plan B Yellow & Black */}
        <div className="mt-10 space-y-3.5">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={`rounded-[16px] border transition-colors bg-white ${
                  isOpen ? 'border-[#111111]' : 'border-[#E6E3DA]'
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  onClick={() => toggleItem(item.id)}
                  className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] rounded-[16px]"
                >
                  <span className="font-display font-bold text-[16px] sm:text-[17px] text-[#111111]">
                    {item.question}
                  </span>
                  <span
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                      isOpen
                        ? 'bg-[#FFD52F] text-[#111111]'
                        : 'bg-[#FFF4C2] text-[#111111]'
                    }`}
                    aria-hidden="true"
                  >
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </span>
                </button>

                {isOpen && (
                  <div
                    id={`faq-panel-${item.id}`}
                    className="px-6 pb-5 pt-0 text-[14px] sm:text-[15px] leading-[1.7] text-[#444444]"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
