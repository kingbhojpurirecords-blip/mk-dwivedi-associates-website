import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, Play, Youtube } from 'lucide-react';
import { YOUTUBE_CONFIG } from '../data/firmData';
import {
  fetchConfiguredYouTubeVideos,
  type YouTubeVideoItem,
} from '../lib/youtubeService';

interface YouTubeChannelSectionProps {
  compact?: boolean;
}

export function YouTubeChannelSection({ compact = false }: YouTubeChannelSectionProps) {
  const [videos, setVideos] = useState<YouTubeVideoItem[]>([]);
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    fetchConfiguredYouTubeVideos().then((items) => {
      if (active) {
        setVideos(items);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const currentEmbedSrc = activeVideoId
    ? `https://www.youtube.com/embed/${activeVideoId}?rel=0`
    : YOUTUBE_CONFIG.uploadsEmbedUrl;

  return (
    <div className="space-y-10">
      {/* Channel Banner & Live Player Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left: Channel Branding & Subscribe CTA */}
        <div className="lg:col-span-5 rounded-2xl bg-white border border-[#D7E8FA] p-7 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3.5 mb-5">
              <div className="w-12 h-12 rounded-xl bg-[#E5F4E9] border border-[#D5EBDD] text-[#27864D] flex items-center justify-center shrink-0">
                <Youtube className="w-6 h-6" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-semibold text-[#27864D]">Official YouTube Channel</p>
                <h3 className="font-serif text-xl font-bold text-[#163451] leading-snug">
                  M.K. Dwivedi &amp; Associates
                </h3>
              </div>
            </div>

            <p className="text-sm sm:text-base text-[#355370] leading-relaxed">
              {YOUTUBE_CONFIG.channelDescription}
            </p>

            <div className="mt-5 p-4 rounded-xl bg-[#E5F0FC]/60 border border-[#D7E8FA] text-xs text-[#163451] space-y-1">
              <p className="font-semibold">Channel ID: {YOUTUBE_CONFIG.channelId}</p>
              <p className="text-[#355370]">
                Public videos uploaded to our official YouTube channel appear directly in the
                embedded channel player alongside direct YouTube watch links.
              </p>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href={YOUTUBE_CONFIG.channelUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#27864D] hover:bg-[#1F6F3F] rounded-xl transition-colors shadow-xs whitespace-nowrap"
            >
              <Youtube className="w-4 h-4" aria-hidden="true" />
              Subscribe to Channel
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>

            {compact && (
              <Link
                to="/youtube"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-3 text-sm font-semibold text-[#163451] bg-[#E5F0FC] hover:bg-[#D7E8FA] rounded-xl transition-colors whitespace-nowrap"
              >
                Explore Video Hub
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            )}
          </div>
        </div>

        {/* Right: Embedded Real Channel Uploads Player */}
        <div className="lg:col-span-7 rounded-2xl bg-white border border-[#D7E8FA] p-4 sm:p-5 shadow-xs flex flex-col justify-between">
          <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-[#E5F0FC] border border-[#D7E8FA]">
            <iframe
              src={currentEmbedSrc}
              title={YOUTUBE_CONFIG.channelTitle}
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              className="w-full h-full border-0"
            />
          </div>

          <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#4A6785]">
            <span>
              {activeVideoId
                ? 'Playing selected channel video.'
                : 'Embedded live playlist of official public uploads from channel UCu6oirfwKQwGNp3NNgmSbnQ.'}
            </span>
            <a
              href={YOUTUBE_CONFIG.channelUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-[#27864D] hover:text-[#1F6F3F] whitespace-nowrap shrink-0"
            >
              Watch on YouTube
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Configured Real Public Video Cards (Rendered only when real video IDs are supplied) */}
      {videos.length > 0 && (
        <div>
          <div className="flex items-center justify-between gap-4 mb-5">
            <h3 className="font-serif text-2xl font-bold text-[#163451]">
              Featured Channel Videos
            </h3>
            {activeVideoId && (
              <button
                type="button"
                onClick={() => setActiveVideoId(null)}
                className="text-xs font-semibold text-[#27864D] hover:text-[#1F6F3F] cursor-pointer"
              >
                Reset to Channel Playlist
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {videos.map((video) => (
              <article
                key={video.id}
                className="bg-white rounded-2xl border border-[#D7E8FA] overflow-hidden shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-video bg-[#E5F0FC] overflow-hidden">
                    <img
                      src={video.thumbnailUrl}
                      alt={video.title}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => setActiveVideoId(video.id)}
                      aria-label={`Play ${video.title}`}
                      className="absolute inset-0 flex items-center justify-center bg-[#163451]/30 hover:bg-[#163451]/45 transition-colors cursor-pointer"
                    >
                      <span className="w-12 h-12 rounded-full bg-[#27864D] text-white flex items-center justify-center shadow-md">
                        <Play className="w-5 h-5 fill-current ml-0.5" aria-hidden="true" />
                      </span>
                    </button>
                  </div>

                  <div className="p-5">
                    <h4 className="font-serif text-base font-bold text-[#163451] leading-snug">
                      {video.title}
                    </h4>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-2 flex items-center justify-between gap-3 border-t border-[#E5F0FC]">
                  <button
                    type="button"
                    onClick={() => setActiveVideoId(video.id)}
                    className="text-xs font-semibold text-[#163451] hover:text-[#27864D] cursor-pointer"
                  >
                    Play Here
                  </button>
                  <a
                    href={video.watchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#27864D] hover:text-[#1F6F3F]"
                  >
                    Watch on YouTube
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {/* Video Topic Categories */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
          <div>
            <p className="text-xs font-semibold text-[#27864D]">Channel Focus Areas</p>
            <h3 className="font-serif text-2xl font-bold text-[#163451] mt-0.5">
              Legal Awareness, GST, Taxation &amp; Business Topics
            </h3>
          </div>
          <a
            href={YOUTUBE_CONFIG.channelUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs sm:text-sm font-semibold text-[#27864D] hover:text-[#1F6F3F] inline-flex items-center gap-1 whitespace-nowrap"
          >
            Browse All Videos on YouTube
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {YOUTUBE_CONFIG.categories.map((topic, idx) => (
            <article
              key={topic.id}
              className={`rounded-2xl p-6 border flex flex-col justify-between ${
                idx % 2 === 0
                  ? 'bg-[#E5F4E9]/65 border-[#D5EBDD]'
                  : 'bg-[#E5F0FC]/65 border-[#D7E8FA]'
              }`}
            >
              <div>
                <h4 className="font-serif text-lg font-bold text-[#163451]">{topic.title}</h4>
                <p className="text-xs sm:text-sm text-[#355370] leading-relaxed mt-2">
                  {topic.description}
                </p>
              </div>
              <div className="mt-5 pt-3 border-t border-white/80 flex items-center justify-between gap-2 text-xs font-semibold">
                <Link
                  to={topic.relatedServicePath}
                  className="text-[#163451] hover:text-[#27864D] transition-colors"
                >
                  Related Services
                </Link>
                <a
                  href={YOUTUBE_CONFIG.channelUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#27864D] hover:text-[#1F6F3F] inline-flex items-center gap-1"
                >
                  Channel
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
