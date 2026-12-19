import React, { useState } from 'react';
import { Navbar } from '@/src/components/Navbar';
import { HeroSection } from '@/src/components/HeroSection';
import { FellowshipSection } from '@/src/components/FellowshipSection';
import { HiringPartnersSection } from '@/src/components/HiringPartnersSection';
import { PlanBMindsetBand, WhyPlanBSection } from '@/src/components/WhyPlanBSection';
import { HowItWorksSection } from '@/src/components/HowItWorksSection';
import { FounderSection } from '@/src/components/FounderSection';
import { PotentialBannerSection } from '@/src/components/PotentialBannerSection';
import { StoriesSection } from '@/src/components/StoriesSection';
import { CommunitySection } from '@/src/components/CommunitySection';
import { ResourcesSection } from '@/src/components/ResourcesSection';
import { FaqSection } from '@/src/components/FaqSection';
import { FooterSection } from '@/src/components/FooterSection';
import {
  ApplyModal,
  BrochureModal,
  ResourceModal,
} from '@/src/components/Modals';
import {
  FELLOWSHIP_DELIVERABLES,
  FELLOWSHIP_MODULES,
  ResourceGuide,
} from '@/src/data/planbData';
import { buildBrochureDocument } from '@/src/utils/filters';

function triggerTextDownload(filename: string, content: string) {
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}

export default function App() {
  const [brochureOpen, setBrochureOpen] = useState(false);
  const [applyOpen, setApplyOpen] = useState(false);
  const [applyProgram, setApplyProgram] = useState('Public Policy Fellowship');
  const [selectedResource, setSelectedResource] = useState<ResourceGuide | null>(null);

  const handleOpenApply = (program = 'Public Policy Fellowship') => {
    setApplyProgram(program);
    setApplyOpen(true);
  };

  const handleDownloadBrochure = () => {
    const content = buildBrochureDocument({
      modules: FELLOWSHIP_MODULES,
      deliverables: FELLOWSHIP_DELIVERABLES,
    });
    triggerTextDownload('CSEWhy-PlanB-Public-Policy-Fellowship-Brochure.txt', content);
  };

  const handleDownloadGuide = (guide: ResourceGuide) => {
    const lines = [
      guide.title.toUpperCase(),
      `${guide.category} · ${guide.readTime}`,
      '==================================================',
      guide.summary,
      '',
      ...guide.sections.flatMap((s) => [
        s.heading,
        ...s.points.map((pt) => `- ${pt}`),
        '',
      ]),
      'Published by CSEWhy Plan B (whycse@gmail.com)',
    ];
    triggerTextDownload(`${guide.id}.txt`, lines.join('\n'));
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F9F9F9] text-[#111111]">
      <Navbar onOpenApply={() => handleOpenApply('Public Policy Fellowship')} />

      <main className="flex-1">
        {/* 1. Hero Section */}
        <HeroSection
          onOpenBrochure={() => setBrochureOpen(true)}
          onOpenApply={() => handleOpenApply('Public Policy Fellowship')}
        />

        {/* 2. Founder's Perspective (shifted directly below Hero) */}
        <FounderSection />

        {/* 2b. Full-Bleed Scroll Quote Banner */}
        <PotentialBannerSection />

        {/* 3. Plan B Programmes (Public Policy Fellowship tagged Flagship alongside other programmes) */}
        <FellowshipSection
          onOpenBrochure={() => setBrochureOpen(true)}
          onOpenApply={handleOpenApply}
        />

        {/* 4. Hiring Partners (placed before Why Plan B) */}
        <HiringPartnersSection />

        {/* 5. The Plan B Mindset */}
        <PlanBMindsetBand />

        {/* 6. Fellow Stories (shifted directly below The Plan B Mindset) */}
        <StoriesSection />

        {/* 7. Why Plan B */}
        <WhyPlanBSection onOpenApply={() => handleOpenApply('Public Policy Fellowship')} />

        {/* 8. How It Works: Apply, Learn, Build and Earn */}
        <HowItWorksSection />

        {/* 9. Community and Graduation Day */}
        <CommunitySection />

        {/* 10. Free Resources */}
        <ResourcesSection onSelectResource={setSelectedResource} />

        {/* 11. FAQs */}
        <FaqSection />
      </main>

      {/* 12. Final CTA and Footer */}
      <FooterSection
        onOpenApply={() => handleOpenApply('Public Policy Fellowship')}
        onOpenBrochure={() => setBrochureOpen(true)}
      />

      {/* Interactive Modals */}
      <BrochureModal
        open={brochureOpen}
        onClose={() => setBrochureOpen(false)}
        onDownload={handleDownloadBrochure}
        onApply={() => handleOpenApply('Public Policy Fellowship')}
      />

      <ResourceModal
        guide={selectedResource}
        onClose={() => setSelectedResource(null)}
        onDownloadGuide={handleDownloadGuide}
      />

      <ApplyModal
        open={applyOpen}
        defaultProgram={applyProgram}
        onClose={() => setApplyOpen(false)}
      />
    </div>
  );
}
