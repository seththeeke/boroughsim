/*
 * The one content wrapper every page in the primary workspace uses, so the
 * header and content keep the same width and padding as you click between
 * pages — fills the workspace rather than centering in a max-width column.
 */
export const PAGE_CONTENT_CLASSES = "relative w-full px-6 py-10";

/** The grid glow's mask: SHORT fades out at 45% of the page height, TALL at 55%. */
export type PageGlow = "SHORT" | "TALL";

/** The Admin hub's aurora blobs, shared by every page under it. */
export const ADMIN_AURORA_BLOBS: readonly string[] = [
  "animate-aurora-1 -top-32 -left-32 h-[32rem] w-[32rem] bg-emerald-600/30",
  "animate-aurora-2 top-1/3 -right-24 h-[28rem] w-[28rem] bg-cyan-600/30",
];

/** The gradient stops of every Admin sub-page's title. */
export const ADMIN_TITLE_GRADIENT = "from-hue-emerald via-hue-cyan to-hue-violet";
