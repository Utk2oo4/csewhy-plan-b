import React, { useEffect, useState } from 'react';
import { Check, Download, ExternalLink, X } from 'lucide-react';
import {
  FELLOWSHIP_DELIVERABLES,
  FELLOWSHIP_MODULES,
  ResourceGuide,
} from '@/src/data/planbData';
import { validateApplicationForm } from '@/src/utils/filters';

interface BrochureModalProps {
  open: boolean;
  onClose: () => void;
  onDownload: () => void;
  onApply: () => void;
}

export const BrochureModal: React.FC<BrochureModalProps> = ({
  open,
  onClose,
  onDownload,
  onApply,
}) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="brochure-modal-title"
    >
      <div className="bg-white rounded-[20px] border border-[#E6E3DA] max-w-[780px] w-full max-h-[88vh] flex flex-col overflow-hidden shadow-xl">
        <div className="px-6 py-5 border-b border-[#E6E3DA] flex items-center justify-between gap-4 bg-[#FFFDF5]">
          <div>
            <p className="text-[12px] font-semibold text-[#555555]">
              Official Program Brochure · 8 Weeks
            </p>
            <h2
              id="brochure-modal-title"
              className="font-display font-extrabold text-[21px] text-[#111111]"
            >
              Public Policy Fellowship Syllabus &amp; Outcomes
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close brochure modal"
            className="w-9 h-9 rounded-full border border-[#E6E3DA] bg-white hover:bg-[#FFD52F] text-[#111111] flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-6">
          <div className="bg-[#111111] text-white rounded-[14px] p-5 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-[12px] font-semibold text-[#FFD52F]">CSEWhy Plan B · Online Cohort</p>
              <p className="font-display font-bold text-[18px]">
                8 Weeks · 7 Modules · Live &amp; Portfolio-Based
              </p>
            </div>
            <button
              type="button"
              onClick={onDownload}
              className="inline-flex items-center gap-2 bg-[#FFD52F] hover:bg-[#F4C516] text-[#111111] font-display font-bold text-[13px] px-4 py-2.5 rounded-[10px] cursor-pointer"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>Download Brochure (.txt)</span>
            </button>
          </div>

          <div>
            <h3 className="font-display font-bold text-[16px] text-[#111111] mb-3">
              Key Deliverables
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {FELLOWSHIP_DELIVERABLES.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[13px] text-[#333333]">
                  <Check className="w-4 h-4 text-[#111111] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display font-bold text-[16px] text-[#111111] mb-3">
              Module-by-Module Syllabus
            </h3>
            <div className="space-y-4">
              {FELLOWSHIP_MODULES.map((mod) => (
                <div
                  key={mod.number}
                  className="p-4 rounded-[12px] border border-[#E6E3DA] bg-[#F9F9F9]"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="font-display font-bold text-[15px] text-[#111111]">
                      {mod.number}. {mod.title}
                    </h4>
                    <span className="text-[12px] font-medium text-[#555555]">{mod.weekRange}</span>
                  </div>
                  <p className="mt-1 text-[13px] text-[#444444]">{mod.summary}</p>
                  <ul className="mt-2.5 space-y-1 text-[12px] text-[#555555] list-disc pl-5">
                    {mod.topics.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                  <p className="mt-2 text-[12px] font-semibold text-[#111111]">
                    Deliverable: {mod.deliverable}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="px-6 py-4 border-t border-[#E6E3DA] bg-[#F7F5EF] flex flex-wrap items-center justify-between gap-3">
          <p className="text-[13px] text-[#555555]">
            Questions? Write to whycse@gmail.com
          </p>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-[13px] font-display font-semibold text-[#111111] rounded-[10px] hover:bg-white cursor-pointer"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onApply();
              }}
              className="px-5 py-2.5 bg-[#FFD52F] hover:bg-[#F4C516] text-[#111111] font-display font-bold text-[13px] rounded-[10px] cursor-pointer"
            >
              Apply for Cohort
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

interface ResourceModalProps {
  guide: ResourceGuide | null;
  onClose: () => void;
  onDownloadGuide: (guide: ResourceGuide) => void;
}

export const ResourceModal: React.FC<ResourceModalProps> = ({
  guide,
  onClose,
  onDownloadGuide,
}) => {
  if (!guide) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resource-modal-title"
    >
      <div className="bg-white rounded-[20px] border border-[#E6E3DA] max-w-[640px] w-full max-h-[86vh] flex flex-col overflow-hidden shadow-xl">
        <div className="px-6 py-5 border-b border-[#E6E3DA] flex items-start justify-between gap-4 bg-[#FFFDF5]">
          <div>
            <p className="text-[12px] font-medium text-[#555555]">
              {guide.category} · {guide.readTime}
            </p>
            <h2 id="resource-modal-title" className="mt-1 font-display font-extrabold text-[20px] text-[#111111]">
              {guide.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close resource guide"
            className="w-9 h-9 rounded-full border border-[#E6E3DA] bg-white hover:bg-[#FFD52F] text-[#111111] flex items-center justify-center cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-5">
          <p className="text-[14px] leading-[1.65] text-[#444444]">{guide.summary}</p>
          {guide.sections.map((sec) => (
            <div key={sec.heading} className="space-y-2.5">
              <h3 className="font-display font-bold text-[16px] text-[#111111]">{sec.heading}</h3>
              <ul className="space-y-2 text-[14px] leading-[1.6] text-[#333333] list-disc pl-5">
                {sec.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="px-6 py-4 border-t border-[#E6E3DA] bg-[#F7F5EF] flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-[13px] font-display font-semibold text-[#111111] rounded-[10px] hover:bg-white cursor-pointer"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => onDownloadGuide(guide)}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#FFD52F] hover:bg-[#F4C516] text-[#111111] font-display font-bold text-[13px] rounded-[10px] cursor-pointer"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>Download Guide</span>
          </button>
        </div>
      </div>
    </div>
  );
};

interface ApplyModalProps {
  open: boolean;
  defaultProgram: string;
  onClose: () => void;
}

export const ApplyModal: React.FC<ApplyModalProps> = ({
  open,
  defaultProgram,
  onClose,
}) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [background, setBackground] = useState('');
  const [interest, setInterest] = useState(defaultProgram);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (open) {
      setInterest(defaultProgram);
    }
  }, [open, defaultProgram]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = validateApplicationForm({ fullName, email, phone, background, interest });
    if (!res.valid) {
      setErrors(res.errors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setErrors({});
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="apply-modal-title"
    >
      <div className="bg-white rounded-[20px] border border-[#E6E3DA] max-w-[540px] w-full overflow-hidden shadow-xl">
        <div className="px-6 py-5 border-b border-[#E6E3DA] flex items-center justify-between gap-4 bg-[#FFFDF5]">
          <div>
            <p className="text-[12px] font-semibold text-[#555555]">CSEWhy Plan B Admissions</p>
            <h2 id="apply-modal-title" className="font-display font-extrabold text-[20px] text-[#111111]">
              Apply for the Upcoming Cohort
            </h2>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Close application modal"
            className="w-9 h-9 rounded-full border border-[#E6E3DA] bg-white hover:bg-[#FFD52F] text-[#111111] flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {submitted ? (
          <div className="p-8 text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-[#FFD52F] text-[#111111] flex items-center justify-center mx-auto">
              <Check className="w-6 h-6" strokeWidth={2.5} aria-hidden="true" />
            </div>
            <h3 className="font-display font-extrabold text-[22px] text-[#111111]">
              Application Inquiry Recorded
            </h3>
            <p className="text-[14px] leading-[1.65] text-[#444444]">
              Thank you, <span className="font-semibold text-[#111111]">{fullName}</span>. Your cohort inquiry for <span className="font-semibold text-[#111111]">{interest}</span> is confirmed. You can also complete direct enrollment on the official CSEWhy portal.
            </p>
            <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
              <a
                href="https://www.csewhy.com/planb/public-policy-fellowship"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-[#FFD52F] hover:bg-[#F4C516] text-[#111111] font-display font-bold text-[14px] px-5 py-2.5 rounded-[10px]"
              >
                <span>Proceed to Official Enrollment</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={resetAndClose}
                className="px-4 py-2.5 text-[14px] font-display font-semibold text-[#111111] border border-[#E6E3DA] rounded-[10px] cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="p-6 space-y-4">
            <div>
              <label htmlFor="apply-name" className="block text-[13px] font-semibold text-[#111111] mb-1">
                Full Name
              </label>
              <input
                id="apply-name"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Enter your full name"
                className="w-full bg-[#F9F9F9] border border-[#E6E3DA] focus:border-[#111111] rounded-[10px] px-3.5 py-2.5 text-[14px] outline-none"
              />
              {errors.fullName && (
                <p className="mt-1 text-[12px] text-[#B91C1C] font-medium">{errors.fullName}</p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="apply-email" className="block text-[13px] font-semibold text-[#111111] mb-1">
                  Email Address
                </label>
                <input
                  id="apply-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full bg-[#F9F9F9] border border-[#E6E3DA] focus:border-[#111111] rounded-[10px] px-3.5 py-2.5 text-[14px] outline-none"
                />
                {errors.email && (
                  <p className="mt-1 text-[12px] text-[#B91C1C] font-medium">{errors.email}</p>
                )}
              </div>

              <div>
                <label htmlFor="apply-phone" className="block text-[13px] font-semibold text-[#111111] mb-1">
                  Phone Number
                </label>
                <input
                  id="apply-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="w-full bg-[#F9F9F9] border border-[#E6E3DA] focus:border-[#111111] rounded-[10px] px-3.5 py-2.5 text-[14px] outline-none"
                />
                {errors.phone && (
                  <p className="mt-1 text-[12px] text-[#B91C1C] font-medium">{errors.phone}</p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="apply-stage" className="block text-[13px] font-semibold text-[#111111] mb-1">
                Current Preparation / Career Stage
              </label>
              <select
                id="apply-stage"
                value={background}
                onChange={(e) => setBackground(e.target.value)}
                className="w-full bg-[#F9F9F9] border border-[#E6E3DA] focus:border-[#111111] rounded-[10px] px-3.5 py-2.5 text-[14px] outline-none"
              >
                <option value="">Select your current stage</option>
                <option value="UPSC Aspirant (Early Stage)">UPSC Aspirant (Early Stage)</option>
                <option value="UPSC Aspirant (2+ Attempts)">UPSC Aspirant (2+ Attempts)</option>
                <option value="Transitioning to Public Policy">Transitioning to Public Policy</option>
                <option value="Graduate / Working Professional">Graduate / Working Professional</option>
              </select>
              {errors.background && (
                <p className="mt-1 text-[12px] text-[#B91C1C] font-medium">{errors.background}</p>
              )}
            </div>

            <div>
              <label htmlFor="apply-program" className="block text-[13px] font-semibold text-[#111111] mb-1">
                Programme Interest
              </label>
              <select
                id="apply-program"
                value={interest}
                onChange={(e) => setInterest(e.target.value)}
                className="w-full bg-[#F9F9F9] border border-[#E6E3DA] focus:border-[#111111] rounded-[10px] px-3.5 py-2.5 text-[14px] outline-none"
              >
                <option value="Public Policy Fellowship">Public Policy Fellowship</option>
                <option value="Public Policy Career Masterclass">Public Policy Career Masterclass</option>
                <option value="AI Creator Fellowship">AI Creator Fellowship</option>
                <option value="Personality Development Program">Personality Development Program</option>
              </select>
            </div>

            <div className="pt-2 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={resetAndClose}
                className="px-4 py-2.5 text-[13px] font-display font-semibold text-[#111111] rounded-[10px] hover:bg-[#F7F5EF] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 bg-[#FFD52F] hover:bg-[#F4C516] text-[#111111] font-display font-bold text-[14px] rounded-[10px] cursor-pointer"
              >
                Submit Inquiry
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
