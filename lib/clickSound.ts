import { COVER } from "./constants";

/**
 * Plays the lock click. Uses the configured sample when present; otherwise
 * synthesises a short metallic tick with Web Audio so no asset is required.
 * Must be called from a user gesture. Failures are silent by design.
 */
export function playLockClick(sampleSrc?: string): void {
  if (typeof window === "undefined") return;

  if (sampleSrc) {
    new Audio(sampleSrc).play().catch(() => undefined);
    return;
  }

  const Ctx = window.AudioContext;
  if (!Ctx) return;
  const ctx = new Ctx();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "square";
  osc.frequency.value = COVER.clickHz;
  // Sharp attack then fast exponential decay reads as a "click", not a beep.
  gain.gain.setValueAtTime(COVER.clickGain, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + COVER.clickS);
  osc.connect(gain).connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + COVER.clickS);
  osc.onended = () => void ctx.close();
}
