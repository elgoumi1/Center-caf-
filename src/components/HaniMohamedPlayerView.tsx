import React, { useState } from 'react';
import {
  ArrowLeft,
  ExternalLink,
  Play,
  PlayCircle,
} from 'lucide-react';
import { useMarketplace } from '../context/MarketplaceContext';
import {
  HANI_MOHAMED_CHANNEL_NAME,
  HANI_MOHAMED_CHANNEL_URL,
  HANI_MOHAMED_COPY,
  HANI_MOHAMED_VIDEOS,
} from '../data/reciterHaniMohamed';

export const HaniMohamedPlayerView: React.FC = () => {
  const { locale, navigate } = useMarketplace();
  const copy = HANI_MOHAMED_COPY[locale] ?? HANI_MOHAMED_COPY.en;

  const [activeIndex, setActiveIndex] = useState(0);
  const activeVideo = HANI_MOHAMED_VIDEOS[activeIndex] ?? HANI_MOHAMED_VIDEOS[0];

  return (
    <section className="max-w-[1120px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      <button
        type="button"
        onClick={() => navigate('home')}
        className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#5C4332] hover:text-[#9A6B2F] mb-5 cursor-pointer"
      >
        <ArrowLeft className={`w-4 h-4 ${locale === 'ar' ? 'rotate-180' : ''}`} aria-hidden="true" />
        <span>{copy.backHomeLabel}</span>
      </button>

      {/* Featured Video Player Card */}
      <div className="bg-gradient-to-br from-[#2B160A] via-[#3F2211] to-[#241208] text-[#FAF3E8] rounded-2xl border border-[#5A341C] shadow-xl p-4 sm:p-6 lg:p-7">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
          <div className="flex items-start gap-3.5 min-w-0">
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#D9A13B]/20 border border-[#D9A13B]/45 flex items-center justify-center shrink-0">
              <PlayCircle className="w-6 h-6 sm:w-7 sm:h-7 text-[#F2C35B]" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] uppercase tracking-[0.15em] font-bold text-[#ECC476]">
                {copy.badgeLabel}
              </p>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-white mt-0.5 leading-tight">
                {copy.pageTitle}
              </h1>
              <p className="text-[13px] sm:text-[13.5px] text-[#E6D6BF] mt-1 max-w-2xl leading-relaxed">
                {copy.subtitle}
              </p>
            </div>
          </div>

          <a
            href={HANI_MOHAMED_CHANNEL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-[#D9A13B] hover:bg-[#F2C35B] text-[#241208] text-[12.5px] font-bold shrink-0 self-start sm:self-center transition-colors"
          >
            <span>{copy.visitChannel}</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Responsive 16:9 YouTube Embed */}
        <div className="w-full aspect-video rounded-xl overflow-hidden bg-black border border-[#6A4023]/60 shadow-inner">
          <iframe
            key={activeVideo.youtubeId}
            src={activeVideo.embedUrl}
            title={locale === 'ar' ? activeVideo.videoTitleAr : activeVideo.videoTitleEn}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            className="w-full h-full border-0"
          />
        </div>

        {/* Active Video Details Bar */}
        <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[11px] uppercase tracking-wider text-[#ECC476] font-semibold">
              {copy.nowPlayingLabel} · #{activeVideo.surahNumber} · {activeVideo.duration}
            </p>
            <h2 className="text-[16px] sm:text-[18px] font-bold text-white leading-snug mt-0.5">
              {locale === 'ar' ? activeVideo.videoTitleAr : activeVideo.videoTitleEn}
            </h2>
            <p className="text-[12px] text-[#D8C1A2] mt-0.5">
              {HANI_MOHAMED_CHANNEL_NAME}
            </p>
          </div>

          <a
            href={activeVideo.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-[#3A2011] hover:bg-[#522D17] border border-[#6E4426] text-white text-[12.5px] font-semibold shrink-0 transition-colors"
          >
            <span>{copy.watchOnYouTube}</span>
            <ExternalLink className="w-3.5 h-3.5 text-[#F2C35B]" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* 3 Video Cards Grid */}
      <div className="mt-6">
        <div className="flex items-center justify-between mb-3.5 px-1">
          <h2 className="font-sans font-extrabold text-[17px] sm:text-[19px] text-[#241208]">
            {copy.playlistHeading}
          </h2>
          <span className="text-[12.5px] font-semibold text-[#6E5442] tabular-nums">
            {HANI_MOHAMED_VIDEOS.length} {copy.videoCountSuffix}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {HANI_MOHAMED_VIDEOS.map((video, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={video.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`group text-start rounded-xl overflow-hidden bg-[#FFFBF5] border transition-all cursor-pointer flex flex-col ${
                  isActive
                    ? 'border-[#C89238] ring-2 ring-[#C89238]/35 shadow-lg'
                    : 'border-[#E2D2BA] hover:border-[#B8863B] shadow-sm hover:shadow-md'
                }`}
              >
                <div className="relative w-full aspect-video bg-[#1E0E05] overflow-hidden">
                  <img
                    src={video.thumbnailUrl}
                    alt={locale === 'ar' ? video.videoTitleAr : video.videoTitleEn}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-black/20 group-hover:bg-black/30 flex items-center justify-center transition-colors"
                  >
                    <span
                      className={`w-12 h-12 rounded-full flex items-center justify-center shadow-lg transition-transform group-hover:scale-110 ${
                        isActive
                          ? 'bg-[#E5B047] text-[#241208]'
                          : 'bg-[#241208]/85 text-white'
                      }`}
                    >
                      <Play className="w-5 h-5 fill-current ms-0.5" aria-hidden="true" />
                    </span>
                  </div>
                  <span
                    dir="ltr"
                    className="absolute bottom-2 end-2 px-1.5 py-0.5 rounded bg-black/80 text-white text-[11px] font-bold tabular-nums"
                  >
                    {video.duration}
                  </span>
                </div>

                <div className="p-3.5 flex-1 flex flex-col justify-between gap-2">
                  <div>
                    <p className="text-[11px] font-bold text-[#9A6B2F] uppercase tracking-wider">
                      #{video.surahNumber} · {isActive ? copy.nowPlayingLabel : locale === 'ar' ? video.titleEn : video.titleAr}
                    </p>
                    <h3 className="text-[14.5px] font-extrabold text-[#241208] leading-snug mt-0.5 line-clamp-2">
                      {locale === 'ar' ? video.titleAr : video.titleEn}
                    </h3>
                    <p className="text-[12px] text-[#6E5442] mt-1 line-clamp-2 leading-relaxed">
                      {locale === 'ar' ? video.videoTitleAr : video.videoTitleEn}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
