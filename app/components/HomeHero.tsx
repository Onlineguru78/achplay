"use client";

import { ethers } from "ethers";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import FeatureCard from "./FeatureCard";
import { getEthereumProvider } from "../lib/ethereum";
import Header from "./Header";
import Wallet from "./Wallet";

const leftFeatures = [
  { icon: "🌐", title: "Online Match", subtitle: "Upcoming" },
  { icon: "🤖", title: "Play vs AI", subtitle: "Challenge the AI" },
  { icon: "🎁", title: "NFT Rewards", subtitle: "Win & Mint NFTs" },
];

const rightFeatures = [
  { icon: "⭐", title: "Earn XP", subtitle: "Level Up Fast" },
  { icon: "🔥", title: "Daily Streak", subtitle: "Check in Daily" },
  { icon: "🎮", title: "More Games", subtitle: "Coming Soon" },
];

const WALLET_STORAGE_KEY = "achplay-wallet";

export default function HomeHero() {
  const [wallet, setWallet] = useState(() => {
    if (typeof window === "undefined") return "";
    return window.localStorage.getItem(WALLET_STORAGE_KEY) ?? "";
  });
  const [showModes, setShowModes] = useState(false);

  const connectWallet = async () => {
    try {
      const ethereum = getEthereumProvider();
      if (!ethereum) {
        window.alert("MetaMask is required to connect your wallet.");
        return;
      }

      const provider = new ethers.BrowserProvider(ethereum);
      await provider.send("eth_requestAccounts", []);
      const signer = await provider.getSigner();
      const address = await signer.getAddress();

      await signer.signMessage("ACHPLAY");
      window.localStorage.setItem(WALLET_STORAGE_KEY, address);
      setWallet(address);
    } catch (error) {
      console.error(error);
      window.alert("Wallet connection was cancelled.");
    }
  };

  const disconnectWallet = () => {
    if (typeof window !== "undefined") {
      window.localStorage.removeItem(WALLET_STORAGE_KEY);
    }
    setWallet("");
  };

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-[#05030d] text-white lg:h-screen lg:overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(109,40,217,0.24),_transparent_38%),radial-gradient(circle_at_top_right,_rgba(34,211,238,0.16),_transparent_34%),linear-gradient(135deg,_rgba(8,9,18,0.98),_rgba(12,10,22,1))]" />
      <div className="absolute left-[-10%] top-[-10%] h-[450px] w-[450px] rounded-full bg-violet-700/20 blur-[180px]" />
      <div className="absolute bottom-[-8%] right-[-6%] h-[360px] w-[360px] rounded-full bg-cyan-500/20 blur-[180px]" />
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

      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 py-6 sm:px-6 lg:h-screen lg:px-8">
        <header className="flex shrink-0 items-start justify-between gap-4">
          <div className="flex flex-col items-start">
            <div className="-ml-4 sm:-ml-6">
              <Header />
            </div>
            <p className="mt-1 bg-gradient-to-r from-violet-300 via-cyan-300 to-violet-200 bg-clip-text text-[10px] font-semibold uppercase tracking-[0.5em] text-transparent drop-shadow-[0_0_14px_rgba(168,85,247,0.3)] sm:text-xs">
              Tap to Earn
            </p>
          </div>

          <Wallet
            wallet={wallet}
            onConnect={connectWallet}
            onDisconnect={disconnectWallet}
          />
        </header>

        <section className="flex flex-1 flex-col justify-center py-6 lg:py-4">
          <div className="grid items-center gap-6 lg:grid-cols-[minmax(0,260px)_minmax(0,1fr)_minmax(0,260px)] lg:gap-8 xl:grid-cols-[minmax(0,280px)_minmax(0,1fr)_minmax(0,280px)]">
            <div className="order-2 flex flex-col gap-2.5 lg:order-1 lg:justify-center">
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
              <h1 className="bg-gradient-to-r from-white via-violet-200 to-cyan-300 bg-clip-text text-4xl font-black uppercase tracking-[0.28em] text-transparent sm:text-5xl lg:text-6xl">
                ACHPLAY
              </h1>

              <p className="mt-2 bg-gradient-to-r from-violet-300 via-cyan-300 to-violet-200 bg-clip-text text-[10px] font-semibold uppercase tracking-[0.5em] text-transparent drop-shadow-[0_0_14px_rgba(168,85,247,0.3)] sm:text-xs">
                Tap to Earn
              </p>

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

              <div className="space-y-0.5 text-center">
                <p className="text-lg font-semibold leading-tight text-white/90 sm:text-xl">
                  The Next Generation
                </p>
                <p className="text-lg font-semibold leading-tight text-white/90 sm:text-xl">
                  Web3 Gaming Platform
                </p>
              </div>

              <p className="mt-3 text-[10px] font-semibold uppercase tracking-[0.4em] text-cyan-200/90 sm:text-[11px]">
                Build on{" "}
                <span className="text-cyan-300 drop-shadow-[0_0_10px_rgba(34,211,238,0.4)]">
                  Arc
                </span>
              </p>

              <button
                type="button"
                onClick={() => setShowModes(true)}
                className="mt-4 rounded-full border border-cyan-400/30 bg-gradient-to-r from-violet-600/90 via-fuchsia-600/80 to-cyan-500/90 px-7 py-3 text-sm font-semibold uppercase tracking-[0.24em] text-white shadow-[0_0_32px_rgba(168,85,247,0.28)] transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:shadow-[0_0_48px_rgba(34,211,238,0.22)]"
              >
                ▶ Play Game
              </button>
            </div>

            <div className="order-3 flex flex-col gap-2.5 lg:justify-center">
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
        </section>
      </div>

      {showModes && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 backdrop-blur-sm">
          <div className="w-full max-w-[380px] rounded-[28px] border border-violet-500/30 bg-[#171122]/95 p-5 shadow-[0_0_50px_rgba(168,85,247,0.24)] backdrop-blur-xl">
            <div className="mb-4 text-center">
              <h2 className="text-[1.6rem] font-semibold tracking-[0.02em] text-white">
                Select Game Mode
              </h2>
              <p className="mt-1 text-sm font-medium text-violet-200/80">
                Choose your next match
              </p>
            </div>

            <div className="grid gap-3">
              <Link
                href="/game?mode=easy"
                className="group block rounded-2xl border border-violet-400/25 bg-violet-600/80 p-3 text-left shadow-[0_0_24px_rgba(168,85,247,0.16)] transition-all duration-300 hover:-translate-y-1 hover:bg-violet-500/90"
              >
                <div className="text-lg font-semibold tracking-wide text-white">
                  🤖 Easy
                </div>
                <div className="mt-1 text-[11px] font-medium uppercase tracking-[0.2em] text-violet-100/80">
                  Quick casual rounds
                </div>
              </Link>

              <Link
                href="/game?mode=smart"
                className="group block rounded-2xl border border-violet-400/25 bg-violet-600/80 p-3 text-left shadow-[0_0_24px_rgba(168,85,247,0.16)] transition-all duration-300 hover:-translate-y-1 hover:bg-violet-500/90"
              >
                <div className="text-lg font-semibold tracking-wide text-white">
                  🧠 Smart
                </div>
                <div className="mt-1 text-[11px] font-medium uppercase tracking-[0.2em] text-violet-100/80">
                  Sharper tactical play
                </div>
              </Link>

              <div
                className="cursor-not-allowed rounded-2xl border border-violet-400/20 bg-violet-600/60 p-3 text-left opacity-60 shadow-[0_0_20px_rgba(168,85,247,0.10)] backdrop-blur-sm"
                aria-disabled="true"
                role="button"
                tabIndex={-1}
              >
                <div className="text-lg font-semibold tracking-wide text-white">
                  🎮 Online Match
                </div>
                <div className="mt-1 text-[11px] font-medium uppercase tracking-[0.2em] text-violet-100/70">
                  Upcoming
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowModes(false)}
              className="mt-4 w-full rounded-2xl border border-rose-400/20 bg-rose-500/20 px-3 py-2.5 text-sm font-semibold text-rose-100 transition-all duration-300 hover:bg-rose-500/30"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
