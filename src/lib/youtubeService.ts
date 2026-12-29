import { YOUTUBE_CONFIG } from '../data/firmData';

export interface YouTubeVideoItem {
  id: string;
  title: string;
  watchUrl: string;
  embedUrl: string;
  thumbnailUrl: string;
  authorName?: string;
}

const VALID_YT_ID = /^[A-Za-z0-9_-]{11}$/;

/**
 * Reads real public YouTube video IDs configured via VITE_YOUTUBE_VIDEO_IDS
 * (comma-separated 11-character IDs from channel UCu6oirfwKQwGNp3NNgmSbnQ).
 * Never fabricates video titles, subscriber counts, or view counts.
 */
export function getConfiguredYouTubeVideoIds(): string[] {
  const raw = (import.meta.env.VITE_YOUTUBE_VIDEO_IDS as string | undefined) ?? '';
  return raw
    .split(',')
    .map((id) => id.trim())
    .filter((id) => VALID_YT_ID.test(id));
}

/**
 * Fetches real public metadata (title, author, thumbnail) for each configured YouTube
 * video ID via YouTube's official public oEmbed endpoint.
 */
export async function fetchConfiguredYouTubeVideos(): Promise<YouTubeVideoItem[]> {
  const ids = getConfiguredYouTubeVideoIds();
  if (ids.length === 0) return [];

  const results = await Promise.all(
    ids.map(async (id): Promise<YouTubeVideoItem> => {
      const watchUrl = `https://www.youtube.com/watch?v=${id}`;
      const embedUrl = `https://www.youtube.com/embed/${id}?rel=0`;
      const fallbackThumb = `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;

      try {
        const res = await fetch(
          `https://www.youtube.com/oembed?url=${encodeURIComponent(watchUrl)}&format=json`,
        );
        if (res.ok) {
          const data = (await res.json()) as {
            title?: string;
            thumbnail_url?: string;
            author_name?: string;
          };
          return {
            id,
            title: data.title || 'Watch Video on YouTube',
            watchUrl,
            embedUrl,
            thumbnailUrl: data.thumbnail_url || fallbackThumb,
            authorName: data.author_name || YOUTUBE_CONFIG.channelTitle,
          };
        }
      } catch {
        // Fallback to direct YouTube thumbnail & link without inventing metadata
      }

      return {
        id,
        title: 'Official Channel Video',
        watchUrl,
        embedUrl,
        thumbnailUrl: fallbackThumb,
        authorName: YOUTUBE_CONFIG.channelTitle,
      };
    }),
  );

  return results;
}
