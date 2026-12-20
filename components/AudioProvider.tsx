"use client";

import { createContext, useContext, type ReactNode } from "react";
import { audio } from "@/data/content";
import { useAudio, type AudioController } from "@/hooks/useAudio";

const AudioContext = createContext<AudioController | null>(null);

/**
 * Lives in the root layout so music keeps playing (and the mute/volume choice
 * is kept) while the visitor moves between the diary and the outside pages.
 */
export default function AudioProvider({ children }: { children: ReactNode }) {
  const controller = useAudio(audio.playlist);
  return <AudioContext.Provider value={controller}>{children}</AudioContext.Provider>;
}

export function useMusic(): AudioController {
  const ctx = useContext(AudioContext);
  if (!ctx) throw new Error("useMusic must be used inside <AudioProvider>");
  return ctx;
}
