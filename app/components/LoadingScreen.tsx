"use client";

import { useEffect, useState } from "react";

export default function LoadingScreen({
  children,
}: {
  children: React.ReactNode;
}) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  if (!loading) return <>{children}</>;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#05030d]">
      {/* Background Glow */}
      <div className="absolute h-[700px] w-[700px] rounded-full bg-violet-700/20 blur-[180px]" />
      <div className="absolute h-[500px] w-[500px] rounded-full bg-cyan-500/20 blur-[160px]" />

      <div className="relative flex flex-col items-center">
        <div className="flex items-center">
          <span className="animate-pulse text-8xl font-black text-cyan-300">
            X
          </span>

          <div className="mx-8 h-[2px] w-24 bg-gradient-to-r from-cyan-400 to-violet-500" />

          <span className="animate-pulse text-8xl font-black text-pink-400">
            O
          </span>
        </div>

        <h1 className="mt-8 text-6xl font-black tracking-[0.35em] text-white">
          ACHPLAY
        </h1>

        <p className="mt-3 uppercase tracking-[0.5em] text-cyan-300">
          Initializing Arc Network...
        </p>

        <div className="mt-8 h-2 w-72 overflow-hidden rounded-full bg-white/10">
          <div className="h-full animate-pulse rounded-full bg-gradient-to-r from-violet-500 to-cyan-400" />
        </div>
      </div>
    </div>
  );
}