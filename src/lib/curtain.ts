import { flags } from "@/lib/flags";

/**
 * Tells page content when the full-screen curtain (Preloader on first load,
 * PageTransitionProvider between pages) starts lifting, so an entrance animation isn't
 * spent while it is still covered.
 *
 * Starts covered only when the Preloader is on: its curtain is server-rendered over the
 * first paint. Without it the first page is visible straight away.
 */
let isCovered: boolean = flags.showPreloader;
const waiting = new Set<() => void>();

export function curtainClosing() {
  isCovered = true;
}

export function curtainLifting() {
  isCovered = false;
  const callbacks = [...waiting];
  waiting.clear();
  callbacks.forEach((callback) => callback());
}

export function isCurtainCovered() {
  return isCovered;
}

/** Runs `callback` as soon as the page is visible: now, or when the curtain next lifts.
 *  Returns an unsubscribe function. */
export function whenCurtainLifts(callback: () => void) {
  if (!isCovered) {
    callback();
    return () => {};
  }
  waiting.add(callback);
  return () => {
    waiting.delete(callback);
  };
}
