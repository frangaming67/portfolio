import type { Media } from "@/content/types";

/**
 * srcset for a project screenshot: every wide screenshot in public/projects has
 * an 800px copy beside it (name-800.webp), so phones never load the 2000px file.
 * Phone-frame screenshots (780px) have no copy and get no srcset.
 */
export function srcSet(media: Pick<Media, "src" | "width" | "frame">): string | undefined {
  if (media.frame === "phone" || media.width <= 800) return undefined;
  return `${media.src.replace(/\.webp$/, "-800.webp")} 800w, ${media.src} ${media.width}w`;
}
