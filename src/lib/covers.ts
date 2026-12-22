/** Companion routes double as cover file names in `public/covers`. */
export const COVERS = ['/shdc', '/hls'] as const;

// Each file is exactly twice its displayed width (128px and 270px), so high-density
// screens show it without resampling the small cover text.
export const smallCover = (companion: string) => `/covers${companion}-256.webp`;
export const largeCover = (companion: string) => `/covers${companion}-540.webp`;
