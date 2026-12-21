import { env } from './env';

/**
 * TMDB image sizes we use. TMDB serves each image at fixed widths;
 * picking a size close to the on-screen size saves data and memory.
 */
export const ImageSize = {
  posterSmall: 'w342',
  posterLarge: 'w500',
  backdrop: 'w780',
  backdropLarge: 'w1280',
  profile: 'w185', // cast photos
} as const;

export type ImageSizeValue = (typeof ImageSize)[keyof typeof ImageSize];

/** Full image URL, or null when TMDB has no image (the UI then shows a placeholder). */
export function tmdbImageUrl(
  path: string | null | undefined,
  size: ImageSizeValue,
): string | null {
  return path ? `${env.tmdbImageBaseUrl}/${size}${path}` : null;
}
