import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

const LEGACY_IMAGE_RE = /^(\/images\/(?:project-\d+|profile))\.(?:png|jpe?g)$/i;

/**
 * Rewrites legacy local .png/.jpg/.jpeg paths in /images/ to their .webp equivalents.
 */
export function normalizeImageUrl(url?: string | null): string {
  if (!url) return "";
  return url.trim().replace(LEGACY_IMAGE_RE, "$1.webp");
}

/**
 * Normalizes `image` and `images` fields on a project record (e.g. from Firestore or cache).
 */
export function normalizeProjectImages<T extends { image?: string; images?: string[] }>(project: T): T {
  const image = project.image ? normalizeImageUrl(project.image) : project.image;
  const images = Array.isArray(project.images)
    ? project.images.map((img) => normalizeImageUrl(img))
    : project.images;
  return { ...project, image, images };
}
