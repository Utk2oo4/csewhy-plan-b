import React, { useState } from 'react';
import { FELLOW_STORIES } from '@/src/data/planbData';
import { filterStories } from '@/src/utils/filters';

type StoryTrack = 'All' | 'Public Policy' | 'AI & Research';

export const StoriesSection: React.FC = () => {
  const [selectedTrack, setSelectedTrack] = useState<StoryTrack>('All');
  const visibleStories = filterStories(FELLOW_STORIES, selectedTrack);

  return (
    <section id="stories" className="scroll-mt-20 py-16 sm:py-20 bg-white border-b border-[#E6E3DA]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-[640px]">
            <p className="text-[13px] font-semibold text-[#555555]">Fellow Stories</p>
            <h2 className="mt-2 font-display font-extrabold text-[clamp(1.85rem,3vw,2.6rem)] leading-[1.15] tracking-tight text-[#111111] [text-wrap:balance]">
              Heard from Our Fellows &amp; Learners
            </h2>
            <p className="mt-3 text-[16px] leading-[1.65] text-[#444444]">
              Honest reflections from aspirants who turned exam study into practical policy research and career momentum.
            </p>
          </div>

          <div
            className="inline-flex items-center gap-1 p-1 bg-[#F9F9F9] rounded-[12px] border border-[#E6E3DA] self-start"
            role="tablist"
            aria-label="Filter stories by track"
          >
            {(['All', 'Public Policy', 'AI & Research'] as const).map((track) => (
              <button
                key={track}
                type="button"
                role="tab"
                aria-selected={selectedTrack === track}
                onClick={() => setSelectedTrack(track)}
                className={`px-3.5 py-2 text-[13px] font-display font-semibold rounded-[9px] transition-colors cursor-pointer whitespace-nowrap ${
                  selectedTrack === track
                    ? 'bg-[#111111] text-[#FFD52F]'
                    : 'text-[#444444] hover:text-[#111111]'
                }`}
              >
                {track}
              </button>
            ))}
          </div>
        </div>

        {/* Premium Editorial Grid with featured spotlight quote */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleStories.map((story, idx) => {
            const isFeatured = idx === 0 && visibleStories.length !== 3;
            return (
              <article
                key={story.id}
                className={`rounded-[18px] border p-7 flex flex-col justify-between transition-colors ${
                  isFeatured
                    ? 'md:col-span-2 bg-[#FFFDF5] border-[#FFD52F]'
                    : 'bg-[#F9F9F9] border-[#E6E3DA] hover:border-[#111111]/30'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <div className="w-12 h-12 rounded-full overflow-hidden border border-[#111111]/15 bg-[#FFF4C2] shrink-0">
                        <img
                          src={story.avatar}
                          alt={story.name}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-display font-bold text-[16px] text-[#111111] truncate">
                          {story.name}
                        </h3>
                        <p className="text-[12px] font-medium text-[#555555] truncate">
                          {story.track}
                        </p>
                      </div>
                    </div>

                    <span
                      aria-hidden="true"
                      className="font-display font-extrabold text-[36px] leading-none text-[#FFD52F] select-none"
                    >
                      “
                    </span>
                  </div>

                  <blockquote
                    className={`mt-5 text-[#1A1A1A] ${
                      isFeatured
                        ? 'font-display font-semibold text-[18px] sm:text-[21px] leading-[1.48]'
                        : 'text-[15px] leading-[1.68]'
                    }`}
                  >
                    “{story.quote}”
                  </blockquote>
                </div>

                <p className="mt-6 pt-4 border-t border-[#E6E3DA] text-[12px] font-medium text-[#555555]">
                  {story.background}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
