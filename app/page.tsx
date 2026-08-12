"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import FeatureCard from "./components/FeatureCard";

const leftFeatures = [
  { icon: "🌐", title: "Online Play", subtitle: "Upcoming" },
  { icon: "🤖", title: "Play vs AI", subtitle: "Instant rounds" },
  { icon: "🎁", title: "NFT Rewards", subtitle: "Unlockable perks" },
];

const rightFeatures = [
  { icon: "⭐", title: "Earn XP", subtitle: "Level up fast" },
  { icon: "🔥", title: "Daily Streak", subtitle: "Keep the momentum" },
  { icon: "🎮", title: "More Games", subtitle: "Coming soon" },
];

export default function Home() {
  const [showModes, setShowModes] = useState(false);

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-[#05030d] text-white lg:h-screen lg:overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(109,40,217,0.24),_transparent_38%),radial-gradient(circle_at_top_right,_rgba(34,211,238,0.16),_transparent_34%),linear-gradient(135deg,_rgba(8,9,18,0.98),_rgba(12,10,22,1))]" />
      <div className="absolute left-[-10%] top-[-10%] h-[460px] w-[460px] rounded-full bg-violet-700/20 blur-[180px]" />
      <div className="absolute bottom-[-10%] right-[-5%] h-[400px] w-[400px] rounded-full bg-cyan-500/20 blur-[180px]" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:80px_80px]" />

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {[...Array(10)].map((_, index) => (
          <div
            key={index}
            className="absolute h-1.5 w-1.5 rounded-full bg-cyan-300/70 shadow-[0_0_12px_rgba(34,211,238,0.8)]"
            style={{
              left: `${8 + index * 8}%`,
              top: `${12 + (index % 4) * 18}%`,
              animation: `float ${6 + (index % 4) * 2}s ease-in-out infinite`,
              animationDelay: `${index * 0.25}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-7xl flex-col justify-center px-4 py-8 sm:px-6 lg:h-full lg:min-h-0 lg:px-8 lg:py-6">
        <div className="grid items-center gap-6 lg:grid-cols-[minmax(0,260px)_minmax(0,1fr)_minmax(0,260px)] lg:gap-8 xl:grid-cols-[minmax(0,280px)_minmax(0,1fr)_minmax(0,280px)]">
          <div className="order-2 flex flex-col gap-2.5 lg:order-1 lg:translate-x-8 lg:translate-y-16 lg:justify-center">
            {leftFeatures.map((feature) => (
              <FeatureCard
                key={feature.title}
                icon={feature.icon}
                title={feature.title}
                subtitle={feature.subtitle}
                variant="violet"
              />
            ))}
          </div>

          <div className="order-1 flex flex-col items-center text-center lg:order-2">

   
        
<h2 className="mt-4 whitespace-nowrap text-center text-4xl font-extrabold leading-tight text-white sm:text-3xl lg:text-4xl">
  GenZ Web3 Gaming
</h2>

<p className="mt-4 text-[16px] font-black uppercase tracking-[0.3em] text-cyan-300 drop-shadow-[0_0_10px_rgba(34,211,238,0.4)]">
  BUILD ON{" "}
  <span className="font-black text-cyan-300">
    ARC
  </span>
</p>

<button
  type="button"
  onClick={() => setShowModes(true)}
  className="mt-4 rounded-full border border-cyan-400/30 bg-gradient-to-r from-violet-600/90 via-fuchsia-600/80 to-cyan-500/90 px-7 py-3 text-sm font-semibold uppercase tracking-[0.24em] text-white shadow-[0_0_32px_rgba(168,85,247,0.28)] transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:shadow-[0_0_48px_rgba(34,211,238,0.22)]"
>
  ▶ PLAY GAME
</button>

            <div className="relative my-4 flex w-full items-center justify-center sm:my-5">
              <div className="absolute left-1/2 top-1/2 h-[min(100%,320px)] w-[min(100%,320px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,_rgba(168,85,247,0.35),_transparent_70%)] blur-[70px]" />
              <div className="relative flex aspect-square w-full max-w-[min(100%,360px)] items-center justify-center rounded-[32px] border border-violet-400/30 bg-[#140d24]/70 p-4 shadow-[0_0_120px_rgba(168,85,247,0.45)] backdrop-blur-2xl sm:p-6">
                <Image
                  src="/hero-board.png"
                  alt="Hero Board"
                  width={460}
                  height={460}
                  priority
                  className="mx-auto h-auto w-full max-w-[280px] object-contain drop-shadow-[0_0_40px_rgba(168,85,247,0.7)] sm:max-w-[320px]"
                />
              </div>
            </div>

            

            
          </div>

          <div className="order-3 flex flex-col gap-2.5 lg:translate-x-[-2rem] lg:translate-y-16 lg:justify-center">
            {rightFeatures.map((feature) => (
              <FeatureCard
                key={feature.title}
                icon={feature.icon}
                title={feature.title}
                subtitle={feature.subtitle}
                variant="cyan"
              />
            ))}
          </div>
        </div>
      </div>

      {showModes && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 backdrop-blur-sm">
    <div className="w-full max-w-[380px] rounded-[28px] border border-cyan-400/25 bg-[#0a0a0a] p-5 shadow-[0_0_50px_rgba(34,211,238,0.15)] backdrop-blur-xl">
      
      <div className="mb-5 text-center">
        <h2 className="text-[1.7rem] font-black tracking-wide text-white">
          Select Game Mode
        </h2>

        <p className="mt-1 text-sm font-medium text-cyan-200/80">
          Choose your next match
        </p>
      </div>

      <div className="grid gap-3">

        {/* EASY */}
        <Link
          href="/game?mode=easy"
          className="group block rounded-2xl border border-cyan-400/25 bg-black p-4 text-left shadow-[0_0_24px_rgba(34,211,238,0.12)] transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/50"
        >
          <div className="text-[30px] leading-tight font-black tracking-wide text-cyan-300">
  🤖 Easy
</div>
        </Link>

        {/* SMART */}
        <Link
          href="/game?mode=smart"
          className="group block rounded-2xl border border-cyan-400/25 bg-black p-4 text-left shadow-[0_0_24px_rgba(34,211,238,0.12)] transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/50"
        >
          <div className="text-[28px] font-black tracking-wide text-cyan-300">
            🧠 Smart
          </div>
        </Link>

        {/* ONLINE MATCH */}
        <div
          className="cursor-not-allowed rounded-2xl border border-cyan-400/20 bg-black p-4 text-left opacity-60 shadow-[0_0_20px_rgba(34,211,238,0.10)]"
          aria-disabled="true"
          role="button"
          tabIndex={-1}
        >
          <div className="text-[25px] font-black tracking-wide text-cyan-300">
            🎮 Online Match
          </div>
        </div>

      </div>

      <button
        type="button"
        onClick={() => setShowModes(false)}
        className="mt-4 w-full rounded-2xl border border-cyan-400/20 bg-cyan-500/10 px-3 py-3 text-sm font-bold text-cyan-200 transition-all duration-300 hover:bg-cyan-500/20"
      >
        Close
      </button>

    </div>
  </div>
)}
     <p className="fixed bottom-4 left-5 z-20 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/50">
  Developed by{" "}
  <a
    href="https://x.com/TheAmazingTv78"
    target="_blank"
    rel="noopener noreferrer"
    className="text-white/80 transition-colors hover:text-cyan-300"
  >
    SunnyCrypto
  </a>
</p>
<div className="fixed left-6 -top-4 z-30 flex w-[450px] flex-col items-center">
  <Image
    src="/logo.png"
    alt="ACHPLAY"
    width={320}
    height={120}
    priority
    className="h-auto w-[450px] object-contain"
  />

  <p className="-mt-32 -translate-x-1 whitespace-nowrap bg-gradient-to-r from-violet-300 via-cyan-300 to-violet-200 bg-clip-text text-[12px] font-bold uppercase tracking-[0.35em] text-transparent">
  TAP TO EARN
</p>
</div>
    </main>
  );
}
