import React from 'react';
import { ArrowRight, FileText, Mail, MapPin, Phone } from 'lucide-react';
import { ASSETS } from '@/src/data/planbData';

interface FooterSectionProps {
  onOpenApply: () => void;
  onOpenBrochure: () => void;
}

export const FooterSection: React.FC<FooterSectionProps> = ({
  onOpenApply,
  onOpenBrochure,
}) => {
  return (
    <>
      {/* Final CTA Banner */}
      <section id="apply" className="scroll-mt-20 py-16 sm:py-20 bg-[#FFD52F] text-[#111111]">
        <div className="max-w-[1040px] mx-auto px-4 sm:px-6 text-center">
          <p className="text-[13px] font-bold tracking-wide uppercase text-[#111111]/80">
            Next Cohort Applications Open
          </p>
          <h2 className="mt-2 font-display font-extrabold text-[clamp(1.9rem,3.4vw,2.9rem)] leading-[1.12] tracking-tight text-[#111111] [text-wrap:balance]">
            Turn Your Preparation Into a Verifiable Policy Career
          </h2>
          <p className="mt-4 text-[16px] leading-[1.65] text-[#222222] max-w-[640px] mx-auto">
            Join the 8-week Public Policy Fellowship, build your Parliamentary Research Pack and Policy Hiring Kit, and step confidently into career opportunities.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={onOpenApply}
              className="inline-flex items-center gap-2 bg-[#111111] hover:bg-[#242424] text-[#FFD52F] font-display font-bold text-[15px] px-7 py-4 rounded-[14px] transition-colors cursor-pointer"
            >
              <span>Apply for the Next Cohort</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onOpenBrochure}
              className="inline-flex items-center gap-2 bg-white hover:bg-[#F7F5EF] text-[#111111] font-display font-bold text-[15px] px-6 py-4 rounded-[14px] transition-colors cursor-pointer"
            >
              <FileText className="w-4 h-4" aria-hidden="true" />
              <span>Preview Full Brochure</span>
            </button>
          </div>
        </div>
      </section>

      {/* CSEWhy-Style Dark Obsidian Footer with Skyline SVG Backdrop (Plan B Black & Yellow) */}
      <footer className="relative overflow-hidden bg-[#111111] text-[#D8D4C8] pt-16 pb-10">
        {/* Authentic CSEWhy Monuments Skyline Silhouette */}
        <img
          src={ASSETS.footerSkylineSvg}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="pointer-events-none select-none absolute bottom-12 left-1/2 -translate-x-1/2 w-[1240px] max-w-none opacity-[0.08] invert"
        />

        <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
            {/* Brand Column */}
            <div className="lg:col-span-4 space-y-4">
              <a
                href="#hero"
                className="inline-flex items-center bg-white px-3.5 py-2 rounded-[10px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFD52F]"
              >
                <img
                  src={ASSETS.csePlanBLogo}
                  alt="CSE PlanB — Upskill, Learn, Earn"
                  className="h-10 w-auto object-contain"
                />
              </a>
              <p className="text-[14px] leading-[1.7] text-[#B8B4A8] max-w-[320px]">
                Building practical career skills, policy research portfolios, and verified professional pathways for Civil Services aspirants.
              </p>
              <div className="pt-1 flex flex-wrap gap-2.5">
                <a
                  href="https://www.csewhy.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center px-3.5 py-2 rounded-[10px] border border-white/15 bg-white/5 hover:bg-white/10 text-[12px] font-medium text-white transition-colors"
                >
                  Visit CSEWhy.com
                </a>
                <a
                  href="https://www.csewhy.com/planb/public-policy-fellowship"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center px-3.5 py-2 rounded-[10px] border border-[#FFD52F]/40 bg-[#FFD52F]/10 hover:bg-[#FFD52F]/20 text-[12px] font-medium text-[#FFD52F] transition-colors"
                >
                  Fellowship Portal
                </a>
              </div>
            </div>

            {/* Plan B Navigation Column */}
            <div className="lg:col-span-3">
              <p className="font-display font-bold text-[12px] tracking-wider uppercase text-white">
                Plan B Sections
              </p>
              <ul className="mt-4 space-y-2.5 text-[14px]">
                <li>
                  <a href="#founder" className="hover:text-[#FFD52F] transition-colors">
                    Founder’s Perspective
                  </a>
                </li>
                <li>
                  <a href="#programmes" className="hover:text-[#FFD52F] transition-colors">
                    Plan B Programmes
                  </a>
                </li>
                <li>
                  <a href="#partners" className="hover:text-[#FFD52F] transition-colors">
                    Hiring Partners
                  </a>
                </li>
                <li>
                  <a href="#stories" className="hover:text-[#FFD52F] transition-colors">
                    Fellow Stories
                  </a>
                </li>
                <li>
                  <a href="#why-planb" className="hover:text-[#FFD52F] transition-colors">
                    Why Plan B
                  </a>
                </li>
              </ul>
            </div>

            {/* Career & Resources Column */}
            <div className="lg:col-span-2">
              <p className="font-display font-bold text-[12px] tracking-wider uppercase text-white">
                Resources
              </p>
              <ul className="mt-4 space-y-2.5 text-[14px]">
                <li>
                  <a href="#community" className="hover:text-[#FFD52F] transition-colors">
                    Community &amp; Graduation
                  </a>
                </li>
                <li>
                  <a href="#resources" className="hover:text-[#FFD52F] transition-colors">
                    Free Guides
                  </a>
                </li>
                <li>
                  <a href="#faqs" className="hover:text-[#FFD52F] transition-colors">
                    Program FAQs
                  </a>
                </li>
              </ul>
            </div>

            {/* Official Contact Column (No Telegram IDs or DM instructions) */}
            <div className="lg:col-span-3">
              <p className="font-display font-bold text-[12px] tracking-wider uppercase text-white">
                Contact Us
              </p>
              <ul className="mt-4 space-y-3 text-[14px]">
                <li>
                  <a
                    href="mailto:whycse@gmail.com"
                    className="inline-flex items-center gap-2.5 hover:text-[#FFD52F] transition-colors"
                  >
                    <Mail className="w-4 h-4 text-[#FFD52F]" aria-hidden="true" />
                    <span>whycse@gmail.com</span>
                  </a>
                </li>
                <li>
                  <a
                    href="tel:+917011596808"
                    className="inline-flex items-center gap-2.5 hover:text-[#FFD52F] transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#FFD52F]" aria-hidden="true" />
                    <span>+91 70115 96808</span>
                  </a>
                </li>
                <li className="inline-flex items-center gap-2.5 text-[#B8B4A8]">
                  <MapPin className="w-4 h-4 text-[#FFD52F]" aria-hidden="true" />
                  <span>New Delhi, India</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Legal Row */}
          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[12px] text-[#9A968B]">
            <div>
              <p>© 2026 CSEWhy Plan B. All rights reserved.</p>
              <p className="mt-0.5">
                BBV MEDIATECH PRIVATE LIMITED · CIN U70200DL2023PTC418789 · New Delhi, India
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-5">
              <a
                href="https://www.csewhy.com/legal/privacy-policy"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white transition-colors"
              >
                Privacy Policy
              </a>
              <a
                href="https://www.csewhy.com/legal/terms-and-conditions"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white transition-colors"
              >
                Terms of Service
              </a>
              <a
                href="https://www.csewhy.com/legal/refund-policy"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white transition-colors"
              >
                Refund Policy
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};
