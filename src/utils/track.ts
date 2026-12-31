import type { Track } from "../music/types.js";

export function trackFromUrl(rawUrl: string, requestedBy: string): Track {
  const parsed = new URL(rawUrl);
  if (!["http:", "https:"].includes(parsed.protocol)) throw new Error("Only HTTP and HTTPS audio URLs are supported.");
  return { title: decodeURIComponent(parsed.pathname.split("/").pop() || "Audio track"), url: parsed.toString(), requestedBy };
}
export function isLikelyAudioUrl(url: string): boolean {
  return /\.(mp3|m4a|aac|ogg|opus|wav|flac|webm)(\?.*)?$/i.test(url);
}
