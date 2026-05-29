"use client";

import { createContext, useContext, useState, useRef, useCallback, useEffect, type ReactNode } from "react";

interface BgmState {
  isPlaying: boolean;
  volume: number;
  isVisible: boolean;
  play: () => void;
  pause: () => void;
  toggle: () => void;
  setVolume: (v: number) => void;
  toggleVisibility: () => void;
}

const BgmContext = createContext<BgmState>({
  isPlaying: false, volume: 0.3, isVisible: true,
  play: () => {}, pause: () => {}, toggle: () => {},
  setVolume: () => {}, toggleVisibility: () => {},
});

export function useBgm() { return useContext(BgmContext); }

const GLOBAL_TRACK = "/audio/bgm.mp3";

export function BgmProvider({ children }: { children: ReactNode }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolumeState] = useState(0.3);
  const [isVisible, setIsVisible] = useState(true);
  const [hasInteracted, setHasInteracted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = new Audio(GLOBAL_TRACK);
    audio.loop = true;
    audio.volume = volume;
    audioRef.current = audio;

    const tryAutoplay = () => {
      if (!hasInteracted) {
        setHasInteracted(true);
        audio.play().then(() => setIsPlaying(true)).catch(() => {});
      }
    };
    document.addEventListener("click", tryAutoplay, { once: true });
    document.addEventListener("keydown", tryAutoplay, { once: true });

    return () => {
      audio.pause(); audioRef.current = null;
      document.removeEventListener("click", tryAutoplay);
      document.removeEventListener("keydown", tryAutoplay);
    };
  }, []);

  useEffect(() => { if (audioRef.current) audioRef.current.volume = volume; }, [volume]);

  const play = useCallback(() => { audioRef.current?.play().catch(() => {}); setIsPlaying(true); }, []);
  const pause = useCallback(() => { audioRef.current?.pause(); setIsPlaying(false); }, []);
  const toggle = useCallback(() => { if (isPlaying) pause(); else play(); }, [isPlaying, play, pause]);
  const setVolume = useCallback((v: number) => setVolumeState(v), []);
  const toggleVisibility = useCallback(() => setIsVisible((v) => !v), []);

  return (
    <BgmContext.Provider value={{ isPlaying, volume, isVisible, play, pause, toggle, setVolume, toggleVisibility }}>
      {children}
    </BgmContext.Provider>
  );
}
