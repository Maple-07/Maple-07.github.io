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
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const isPlayingRef = useRef(false);

  useEffect(() => {
    if (audioRef.current) return;
    const audio = new Audio(GLOBAL_TRACK);
    audio.loop = true;
    audio.volume = volume;
    audioRef.current = audio;

    const savedTime = sessionStorage.getItem("bgm-time");
    if (savedTime) { audio.currentTime = parseFloat(savedTime); }

    const start = () => {
      audio.play().then(() => { setIsPlaying(true); isPlayingRef.current = true; }).catch(() => {});
    };
    document.addEventListener("click", start, { once: true });
    document.addEventListener("scroll", start, { once: true });
    document.addEventListener("mousemove", start, { once: true });
    document.addEventListener("touchstart", start, { once: true });
    document.addEventListener("keydown", start, { once: true });

    const saveTime = setInterval(() => {
      if (isPlayingRef.current && audioRef.current) {
        sessionStorage.setItem("bgm-time", String(audioRef.current.currentTime));
      }
    }, 1000);

    const handleUnload = () => {
      if (audioRef.current) {
        sessionStorage.setItem("bgm-time", String(audioRef.current.currentTime));
      }
    };
    window.addEventListener("beforeunload", handleUnload);

    return () => {
      clearInterval(saveTime);
      window.removeEventListener("beforeunload", handleUnload);
      audio.pause();
      audioRef.current = null;
      document.removeEventListener("click", start);
      document.removeEventListener("scroll", start);
      document.removeEventListener("mousemove", start);
      document.removeEventListener("touchstart", start);
      document.removeEventListener("keydown", start);
    };
  }, []);

  useEffect(() => { if (audioRef.current) audioRef.current.volume = volume; }, [volume]);

  const play = useCallback(() => {
    audioRef.current?.play().catch(() => {});
    setIsPlaying(true);
    isPlayingRef.current = true;
  }, []);
  const pause = useCallback(() => {
    audioRef.current?.pause();
    setIsPlaying(false);
    isPlayingRef.current = false;
  }, []);
  const toggle = useCallback(() => { if (isPlaying) pause(); else play(); }, [isPlaying, play, pause]);
  const setVolume = useCallback((v: number) => setVolumeState(v), []);
  const toggleVisibility = useCallback(() => setIsVisible((v) => !v), []);

  return (
    <BgmContext.Provider value={{ isPlaying, volume, isVisible, play, pause, toggle, setVolume, toggleVisibility }}>
      {children}
    </BgmContext.Provider>
  );
}
