/* Dots fly in → logo holds (a real pause) → curtain opens. */
export const ASSEMBLE_MS = 1900;
export const HOLD_MS = 1000;
export const EXIT_MS = 750;
export const INTRO_TOTAL_MS = ASSEMBLE_MS + HOLD_MS + EXIT_MS;

/* Plays on every fresh load of the home page (not on in-app navigation). Clicking skips it. */
function shouldPlay() {
  if (typeof window === 'undefined') return false;
  if (window.location.pathname !== '/') return false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  return true;
}

/* Decided once per page load, so other effects (e.g. the hero heading reveal) can wait for it. */
export const INTRO_PLAYS = shouldPlay();
const START = typeof performance !== 'undefined' ? performance.now() : 0;

/* Resolves when the dots have settled into the logo (the quiet "hold" — a safe moment for
   heavy work like building the WebGL globe), or immediately if the intro isn't playing. */
let markSettled: () => void = () => {};
export const introSettled: Promise<void> = INTRO_PLAYS
  ? new Promise((resolve) => { markSettled = resolve; })
  : Promise.resolve();
export function signalIntroSettled() { markSettled(); }

/** Milliseconds until the intro has cleared the screen (0 once it's gone or never played). */
export function introRemainingMs() {
  if (!INTRO_PLAYS) return 0;
  return Math.max(0, INTRO_TOTAL_MS - EXIT_MS / 2 - (performance.now() - START));
}
