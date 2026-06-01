import { topicLabels, seriesLabels, levelLabels } from "@data/siteConfig";

export function formatDate(date: Date) {
  return new Intl.DateTimeFormat("cs-CZ", {
    day: "numeric",
    month: "long",
    year: "numeric"
  }).format(date);
}

export function topicLabel(slug: string) {
  return topicLabels[slug] || slug;
}

export function seriesLabel(slug: string) {
  return seriesLabels[slug] || slug;
}

export function levelLabel(slug: string) {
  return levelLabels[slug] || slug;
}

export function getYouTubeId(url?: string) {
  if (!url) return undefined;

  const patterns = [
    /youtube\.com\/watch\?v=([^&]+)/,
    /youtu\.be\/([^?&]+)/,
    /youtube\.com\/embed\/([^?&]+)/,
    /youtube\.com\/shorts\/([^?&]+)/
  ];

  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match?.[1]) return match[1];
  }

  return undefined;
}
