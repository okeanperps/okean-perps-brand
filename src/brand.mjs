/**
 * The Okean Perps mark: an open ring, the world-ocean that circles everything, around a single
 * wave. One colour, drawn on a 32-unit grid so it stays legible at 16 px. Copied from the web
 * app in okean-perps (app/src/lib/brand.ts), which stays the source of truth.
 */
export const MARK_VIEWBOX = "0 0 32 32";

/** The ring: radius 13.5 around the centre, open at the top right. Stroked, round ends. */
export const MARK_RING = "M28.69 11.38A13.5 13.5 0 1 1 22.75 4.31";
export const MARK_RING_WIDTH = 3;

/** The wave: the lower part of a radius-9 disc, under a crest on the left. Filled. */
export const MARK_WAVE =
  "M7.06 17C9.3 12.8 12.6 12.8 15 16.2S21.3 20.3 24.99 15.5A9 9 0 0 1 7.06 17Z";

/**
 * The two themes. background and mark are the brand colours; ink, muted and accentText are the
 * app's text colours in the same theme, for the wordmark and the banner's copy.
 */
export const BRAND_COLOURS = {
  dark: { background: "#0a0f19", mark: "#40c1bd", ink: "#f0eeeb", muted: "#a9aeb8", accentText: "#58d4d0" },
  light: { background: "#f8f7f4", mark: "#006967", ink: "#18181b", muted: "#525259", accentText: "#006967" },
};

/**
 * The wordmark beside the mark, in the app's proportions for a 28 px mark: DM Sans at 17.6 px,
 * 8 px from the mark. "Okean" bold and tight, "Perps" regular, a touch wider, in the muted ink.
 */
export const LOCKUP = {
  fontSize: 17.6 / 28,
  gap: 8 / 28,
  name: { text: "Okean", weight: 700, tracking: -0.025 },
  product: { text: "Perps", weight: 400, tracking: 0.02, space: 0.28 },
};

/** Clear space on every side of the mark or the lockup, as a share of the mark's height. */
export const CLEAR_SPACE = 0.25;
