"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { AudioTrack } from "@/data/content";
import { AUDIO } from "@/lib/constants";

export type AudioStatus = "idle" | "playing" | "paused" | "unavailable";

/**
 * Background-music engine for a playlist.
 *
 * - Nothing loads until `start()`, which must run inside a user gesture
 *   (the lock click or the play button).
 * - Fades in over AUDIO.fadeInMs to the chosen volume.
 * - Plays the playlist in order and wraps around; a single track loops.
 * - Mute + volume live in React state only (session-long, no web storage).
 */
export function useAudio(playlist: AudioTrack[]) {
  const elRef = useRef<HTMLAudioElement | null>(null);
  const fadeRef = useRef<number | null>(null);
  const mutedRef = useRef(false);
  const volumeRef = useRef<number>(AUDIO.defaultVolume);
  const indexRef = useRef(0);

  const [status, setStatus] = useState<AudioStatus>("idle");
  const [muted, setMuted] = useState(false);
  const [volume, setVolumeState] = useState<number>(AUDIO.defaultVolume);
  const [index, setIndex] = useState(0);

  const clearFade = () => {
    if (fadeRef.current) window.clearInterval(fadeRef.current);
    fadeRef.current = null;
  };

  useEffect(
    () => () => {
      clearFade();
      elRef.current?.pause();
      elRef.current = null;
    },
    [],
  );

  const audibleVolume = () => (mutedRef.current ? 0 : volumeRef.current);

  const fadeTo = useCallback((target: number, durationMs: number) => {
    const el = elRef.current;
    if (!el) return;
    clearFade();
    const steps = Math.max(1, durationMs / AUDIO.fadeStepMs);
    const delta = (target - el.volume) / steps;
    if (delta === 0) return;
    fadeRef.current = window.setInterval(() => {
      const next = el.volume + delta;
      const done = delta > 0 ? next >= target : next <= target;
      el.volume = done ? target : Math.min(1, Math.max(0, next));
      if (done) clearFade();
    }, AUDIO.fadeStepMs);
  }, []);

  /** Loads track `i` into the shared element and plays it, fading in. */
  const playTrack = useCallback(
    (i: number, fadeMs: number) => {
      const track = playlist[i];
      const el = elRef.current;
      if (!track || !el) return;
      indexRef.current = i;
      setIndex(i);
      el.src = track.src;
      el.loop = playlist.length === 1;
      el.volume = 0;
      el.play().then(
        () => {
          setStatus("playing");
          fadeTo(audibleVolume(), fadeMs);
        },
        // Missing file or blocked autoplay: fail quietly, the toggle shows it.
        () => setStatus("unavailable"),
      );
    },
    [fadeTo, playlist],
  );

  const start = useCallback(() => {
    if (elRef.current || playlist.length === 0) return;
    const el = new Audio();
    el.preload = "auto";
    el.addEventListener("ended", () => {
      if (playlist.length > 1)
        playTrack((indexRef.current + 1) % playlist.length, AUDIO.trackFadeMs);
    });
    elRef.current = el;
    playTrack(0, AUDIO.fadeInMs);
  }, [playTrack, playlist.length]);

  const toggleMute = useCallback(() => {
    if (!elRef.current) {
      // First interaction might be the button itself (e.g. deep-linked visit).
      mutedRef.current = false;
      setMuted(false);
      start();
      return;
    }
    const next = !mutedRef.current;
    mutedRef.current = next;
    setMuted(next);
    fadeTo(audibleVolume(), AUDIO.muteFadeMs);
  }, [fadeTo, start]);

  const setVolume = useCallback((v: number) => {
    volumeRef.current = v;
    setVolumeState(v);
    clearFade();
    if (elRef.current) elRef.current.volume = audibleVolume();
  }, []);

  const step = useCallback(
    (dir: 1 | -1) => {
      if (!elRef.current) return start();
      const n = playlist.length;
      playTrack((indexRef.current + dir + n) % n, AUDIO.trackFadeMs);
    },
    [playTrack, playlist.length, start],
  );

  return {
    start,
    status,
    muted,
    toggleMute,
    volume,
    setVolume,
    track: playlist[index],
    trackCount: playlist.length,
    next: () => step(1),
    prev: () => step(-1),
  };
}

export type AudioController = ReturnType<typeof useAudio>;
