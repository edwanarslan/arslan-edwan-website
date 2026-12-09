import { useEffect, useState } from 'react';
import logo from '@/assets/arslan-logo.svg';

const HOLD_MS = 1100; // how long the logo stays fully visible
const FADE_MS = 500; // fade-out duration

export function SplashScreen() {
  const skip =
    typeof window !== 'undefined' &&
    (window.location.search.includes('nosplash') ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [fading, setFading] = useState(false);
  const [gone, setGone] = useState(skip);

  useEffect(() => {
    const fadeTimer = setTimeout(() => setFading(true), HOLD_MS);
    const goneTimer = setTimeout(() => setGone(true), HOLD_MS + FADE_MS);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(goneTimer);
    };
  }, []);

  if (gone) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-[#0d0d0d] transition-opacity ease-out ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      style={{ transitionDuration: `${FADE_MS}ms` }}
    >
      {/* Soft gold glow behind the logo */}
      <div className="absolute w-[420px] h-[420px] rounded-full bg-[#C9A84C]/10 blur-[100px]" />
      <img
        src={logo}
        alt="Arslan Edwan Limousine Service"
        width={434}
        height={300}
        className="relative h-40 md:h-56 w-auto drop-shadow-[0_4px_30px_rgba(201,168,76,0.35)] animate-in fade-in zoom-in-95 duration-1000 fill-mode-both"
      />
    </div>
  );
}
