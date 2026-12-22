/** Companion routes double as cover file names in `public/covers`. */
export const COVERS = ['/shdc', '/hls'] as const;

export const smallCover = (companion: string) => `/covers${companion}.webp`;

/** The home page shows covers larger, so high-density screens get the 640px file. */
export const largeCover = (companion: string) => ({
  src: `/covers${companion}-640.webp`,
  srcset: `/covers${companion}.webp 320w, /covers${companion}-640.webp 640w`,
  sizes: '(min-width: 632px) 270px, calc(50vw - 30px)',
});
