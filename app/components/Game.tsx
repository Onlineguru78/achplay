"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { ethers } from "ethers";
import Header from "./Header";
import Board from "./Board";
import Status from "./Status";
import Wallet from "./Wallet";
import Dashboard from "./Dashboard";
import { mintWinnerNFT } from "../lib/contract";
import { checkIn, getLastCheckIn, getStreak } from "../lib/dailyCheckIn";
import { getEthereumProvider } from "../lib/ethereum";

const winningPatterns = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

const WALLET_STORAGE_KEY = "arcplay-wallet";
const AUTH_SESSION_STORAGE_KEY = "arcplay-auth-session";
const AUTH_MESSAGE = "Welcome to ACHPLAY!\n\nSign this message to continue.";

function clearStoredWalletAuth() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(WALLET_STORAGE_KEY);
  window.localStorage.removeItem(AUTH_SESSION_STORAGE_KEY);
}

function saveWalletAuth(address: string) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(WALLET_STORAGE_KEY, address);
  window.localStorage.setItem(AUTH_SESSION_STORAGE_KEY, JSON.stringify({ wallet: address, signedAt: Date.now() }));
}

type GameResult = {
  player: string;
  line: number[];
} | null;

function getWinner(board: string[]): GameResult {
  for (const line of winningPatterns) {
    const [a, b, c] = line;

    if (board[a] && board[a] === board[b] && board[b] === board[c]) {
      return {
        player: board[a],
        line,
      };
    }
  }

  return null;
}

function getRandomMove(board: string[]) {
  const emptyCells = board
    .map((cell, index) => (cell === "" ? index : -1))
    .filter((index) => index !== -1);

  if (emptyCells.length === 0) return -1;

  return emptyCells[Math.floor(Math.random() * emptyCells.length)];
}

function getSmartMove(board: string[]) {
  const emptyCells = board
    .map((cell, index) => (cell === "" ? index : -1))
    .filter((index) => index !== -1);

  if (emptyCells.length === 0) return -1;

  const humanMark = "X";
  const botMark = "O";

  const winningMove = emptyCells.find((index) => {
    const nextBoard = [...board];
    nextBoard[index] = botMark;
    return getWinner(nextBoard);
  });

  if (winningMove !== undefined) return winningMove;

  const blockingMove = emptyCells.find((index) => {
    const nextBoard = [...board];
    nextBoard[index] = humanMark;
    return getWinner(nextBoard);
  });

  if (blockingMove !== undefined) return blockingMove;

  if (board[4] === "") return 4;

  const corners = [0, 2, 6, 8].filter((index) => board[index] === "");
  if (corners.length > 0) {
    return corners[Math.floor(Math.random() * corners.length)];
  }

  return emptyCells[Math.floor(Math.random() * emptyCells.length)];
}

function getBotMove(board: string[], mode: string | null) {
  if (mode === "smart") return getSmartMove(board);
  return getRandomMove(board);
}

function getLevelFromXp(xp: number) {
  return Math.floor(xp / 500) + 1;
}

type GameStats = {
  wins: number;
  losses: number;
  draws: number;
};

type LeaderboardEntry = {
  id: string;
  name: string;
  xp: number;
  level: number;
  wins: number;
  losses: number;
  draws: number;
};

function getCountdownText(lastCheckIn: number | null) {
  if (!lastCheckIn) return "Ready to check in";

  const remaining = 24 * 60 * 60 * 1000 - (Date.now() - lastCheckIn);
  if (remaining <= 0) return "Ready to check in";

  const hours = Math.floor(remaining / (1000 * 60 * 60));
  const minutes = Math.floor((remaining % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((remaining % (1000 * 60)) / 1000);

  return `Next Check-In\n${hours}h ${minutes}m ${seconds}s`;
}

function getTimestampInMs(value: number | bigint | null | undefined) {
  if (value === null || value === undefined) return null;

  const numericValue = Number(value);
  if (!Number.isFinite(numericValue)) return null;

  return numericValue > 1e12 ? numericValue : numericValue * 1000;
}

function loadXpFromStorage() {
  if (typeof window === "undefined") return 0;

  const savedXp = window.localStorage.getItem("arcplay-xp");
  if (!savedXp) return 0;

  const parsedXp = Number(savedXp);
  return !Number.isNaN(parsedXp) && parsedXp >= 0 ? parsedXp : 0;
}

function loadStatsFromStorage(): GameStats {
  if (typeof window === "undefined") {
    return { wins: 0, losses: 0, draws: 0 };
  }

  const savedStats = window.localStorage.getItem("arcplay-stats");
  if (!savedStats) return { wins: 0, losses: 0, draws: 0 };

  try {
    return JSON.parse(savedStats) as GameStats;
  } catch {
    return { wins: 0, losses: 0, draws: 0 };
  }
}

function loadLeaderboardFromStorage(): LeaderboardEntry[] {
  if (typeof window === "undefined") return [];

  const savedLeaderboard = window.localStorage.getItem("arcplay-leaderboard");
  if (!savedLeaderboard) return [];

  try {
    return JSON.parse(savedLeaderboard) as LeaderboardEntry[];
  } catch {
    return [];
  }
}

export default function Game() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const mode = searchParams.get("mode") ?? "easy";
  const [board, setBoard] = useState<string[]>(Array(9).fill(""));
  const [isXTurn, setIsXTurn] = useState(true);
  const [winner, setWinner] = useState("");
  const [winningLine, setWinningLine] = useState<number[]>([]);
  const [showModes, setShowModes] = useState(false);
  const [wallet, setWallet] = useState("");
  const [isHydrated, setIsHydrated] = useState(false);
  const [hasMinted, setHasMinted] = useState(false);
  const [showNftPopup, setShowNftPopup] = useState(false);
  const [isMinting, setIsMinting] = useState(false);
  const [xp, setXp] = useState(0);
  const [stats, setStats] = useState<GameStats>({
  wins: 0,
  losses: 0,
  draws: 0,
});
useEffect(() => {
  const savedXp = loadXpFromStorage();
  setXp(savedXp);
}, []);
  const [isDashboardOpen, setIsDashboardOpen] = useState(false);
  const [streak, setStreak] = useState(0);
  const [lastCheckIn, setLastCheckIn] = useState<number | null>(null);
  const [checkInNotice, setCheckInNotice] = useState<string | null>(null);
  const [isCheckingIn, setIsCheckingIn] = useState(false);
  const [nowTick, setNowTick] = useState(0);
  const [leaderboardBase, setLeaderboardBase] = useState<LeaderboardEntry[]>(
    loadLeaderboardFromStorage,
  );
  const [overlayMessage, setOverlayMessage] = useState<string | null>(null);
  const [overlayVisible, setOverlayVisible] = useState(false);
  const tapSoundRef = useRef<HTMLAudioElement | null>(null);
  const winSoundRef = useRef<HTMLAudioElement | null>(null);
  const loseSoundRef = useRef<HTMLAudioElement | null>(null);
  const drawSoundRef = useRef<HTMLAudioElement | null>(null);
  const soundLockRef = useRef(false);

  const refreshDailyCheckInStatus = useCallback(async (address?: string) => {
    if (typeof window === "undefined" || !address) {
      setStreak(0);
      setLastCheckIn(null);
      setCheckInNotice(null);
      return;
    }

    try {
      const [onchainStreak, onchainLastCheckIn] = await Promise.all([
        getStreak(address),
        getLastCheckIn(address),
      ]);

      const nextStreak = Number(onchainStreak ?? 0);
      const nextLastCheckIn = getTimestampInMs(onchainLastCheckIn);

      setStreak(Number.isFinite(nextStreak) ? nextStreak : 0);
      setLastCheckIn(nextLastCheckIn);
      setCheckInNotice(null);
    } catch (error) {
      console.error(error);
      setStreak(0);
      setLastCheckIn(null);
      setCheckInNotice("Unable to load streak");
    }
  }, []);

  const leaderboard = useMemo(() => {
  if (!isHydrated) return [];

  const playerId = wallet || "guest";

  const playerName = wallet
    ? `${wallet.slice(0, 6)}...${wallet.slice(-4)}`
    : "Guest";

  const entry: LeaderboardEntry = {
    id: playerId,
    name: playerName,
    xp,
    level: getLevelFromXp(xp),
    wins: stats.wins,
    losses: stats.losses,
    draws: stats.draws,
  };

  const filtered = leaderboardBase.filter(
    (item) => item.id !== playerId
  );

  return [...filtered, entry].sort(
    (a, b) => b.xp - a.xp
  );
}, [
  wallet,
  xp,
  stats,
  leaderboardBase,
  isHydrated,
]);

  const { canCheckIn, countdownText } = useMemo(() => {
    if (checkInNotice) {
      return {
        canCheckIn:
          !isCheckingIn && checkInNotice !== "Confirming transaction...",
        countdownText: checkInNotice,
      };
    }

    if (!wallet) {
      return {
        canCheckIn: false,
        countdownText: "Connect wallet to check in",
      };
    }

    if (!lastCheckIn) {
      return {
        canCheckIn: !isCheckingIn,
        countdownText: "Ready to check in",
      };
    }

    const isReady = Date.now() - lastCheckIn >= 24 * 60 * 60 * 1000;

    return {
      canCheckIn: isReady && !isCheckingIn,
      countdownText: isReady ? "Ready to check in" : getCountdownText(lastCheckIn),
    };
  }, [wallet, lastCheckIn, checkInNotice, isCheckingIn, nowTick]);
useEffect(() => {
  const savedXp = loadXpFromStorage();
  setXp(savedXp);
}, []);
  useEffect(() => {
    if (typeof window === "undefined") return;
    window.localStorage.setItem("arcplay-xp", String(xp));
  }, [xp]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const tapAudio = new Audio("/sounds/tap.wav");
    tapAudio.preload = "auto";
    tapSoundRef.current = tapAudio;

    const winAudio = new Audio("/sounds/win.wav");
    winAudio.preload = "auto";
    winSoundRef.current = winAudio;

    const loseAudio = new Audio("/sounds/lose.wav");
    loseAudio.preload = "auto";
    loseSoundRef.current = loseAudio;

    const drawAudio = new Audio("/sounds/draw.wav");
    drawAudio.preload = "auto";
    drawSoundRef.current = drawAudio;
  }, []);

  useEffect(() => {
    void refreshDailyCheckInStatus(wallet || undefined);
  }, [wallet, refreshDailyCheckInStatus]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNowTick((tick) => tick + 1);
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const restoreWalletSession = async () => {
      const provider = getEthereumProvider();
      if (!provider) return;

      try {
        const accounts = (await provider.request?.({
          method: "eth_accounts",
        })) as string[] | undefined;

        if (!accounts?.length) {
          clearStoredWalletAuth();
          setWallet("");
          return;
        }

        const connectedWallet = accounts[0];
        const storedWallet = window.localStorage.getItem(WALLET_STORAGE_KEY);
        const storedSession = window.localStorage.getItem(AUTH_SESSION_STORAGE_KEY);

        if (storedWallet && storedSession && storedWallet.toLowerCase() === connectedWallet.toLowerCase()) {
          setWallet(connectedWallet);
          return;
        }

        clearStoredWalletAuth();
        setWallet("");
      } catch (error) {
        console.error(error);
      }
    };

    void restoreWalletSession();
setIsHydrated(true);
}, []);

  useEffect(() => {
    const provider = getEthereumProvider();
    if (!provider) return;

    const handleAccountsChanged = (accounts: unknown) => {
      const nextAccounts = accounts as string[];

      if (!nextAccounts.length) {
        clearStoredWalletAuth();
        setWallet("");
        return;
      }

      const nextWallet = nextAccounts[0];
      const storedWallet = window.localStorage.getItem(WALLET_STORAGE_KEY);
      const storedSession = window.localStorage.getItem(AUTH_SESSION_STORAGE_KEY);

      if (storedWallet && storedSession && storedWallet.toLowerCase() === nextWallet.toLowerCase()) {
        setWallet(nextWallet);
        return;
      }

      clearStoredWalletAuth();
      setWallet("");
      window.alert("Wallet account changed. Please sign again for the new account.");
    };

    provider.on?.("accountsChanged", handleAccountsChanged);

    return () => {
      provider.removeListener?.("accountsChanged", handleAccountsChanged);
    };
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    window.localStorage.setItem("arcplay-stats", JSON.stringify(stats));
  }, [stats]);

  useEffect(() => {
  const savedLeaderboard = loadLeaderboardFromStorage();
  setLeaderboardBase(savedLeaderboard);
}, []);

  const playSound = (audio: HTMLAudioElement | null) => {
    if (typeof window === "undefined") return;
    if (!audio || soundLockRef.current) return;

    soundLockRef.current = true;
    audio.currentTime = 0;
    void audio.play().catch(() => {});

    window.setTimeout(() => {
      soundLockRef.current = false;
    }, 180);
  };

  const playTapSound = () => playSound(tapSoundRef.current);
  const playWinSound = () => playSound(winSoundRef.current);
  const playLoseSound = () => playSound(loseSoundRef.current);
  const playDrawSound = () => playSound(drawSoundRef.current);

  const showOverlay = (message: string) => {
    setOverlayMessage(message);
    setOverlayVisible(true);
    window.setTimeout(() => {
      setOverlayVisible(false);
      window.setTimeout(() => setOverlayMessage(null), 220);
    }, 1100);
  };

  const connectWallet = async () => {
    try {
      const ethereum = getEthereumProvider();
      if (!ethereum) {
        alert("MetaMask not found");
        return;
      }

      const provider = new ethers.BrowserProvider(ethereum);

      await provider.send("eth_requestAccounts", []);

      const signer = await provider.getSigner();
      const address = await signer.getAddress();
      const storedWallet = window.localStorage.getItem(WALLET_STORAGE_KEY);
      const storedSession = window.localStorage.getItem(AUTH_SESSION_STORAGE_KEY);

      if (storedWallet && storedSession && storedWallet.toLowerCase() === address.toLowerCase()) {
        setWallet(address);
        return;
      }

      if (storedWallet && storedWallet.toLowerCase() !== address.toLowerCase()) {
        clearStoredWalletAuth();
      }

      await signer.signMessage(AUTH_MESSAGE);
      saveWalletAuth(address);
      setWallet(address);
    } catch (error) {
      console.error(error);
      alert("Connection cancelled.");
    }
  };

  const disconnectWallet = () => {
    clearStoredWalletAuth();
    setWallet("");
  };

  const handleCheckIn = async () => {
    if (!wallet) {
      window.alert("Please connect your wallet first.");
      return;
    }

    if (!canCheckIn) return;

    try {
      const ethereum = getEthereumProvider();
      if (!ethereum) {
        window.alert("MetaMask is required to record a daily check-in on-chain.");
        return;
      }

      setIsCheckingIn(true);
      setCheckInNotice("Confirming transaction...");

      await checkIn();
      await refreshDailyCheckInStatus(wallet);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      const friendlyMessage = /already|today|checked in/i.test(message)
        ? "You already checked in today. Please try again tomorrow."
        : /cancel|denied|rejected/i.test(message)
          ? "The transaction was cancelled."
          : "Daily check-in failed. Please try again.";

      setCheckInNotice(friendlyMessage);
      window.alert(friendlyMessage);
    } finally {
      setIsCheckingIn(false);
    }
  };

  const updateStatsForBoard = (nextBoard: string[]) => {
    const result = getWinner(nextBoard);

    if (result) {
      setStats((currentStats) => ({
        ...currentStats,
        [result.player === "X" ? "wins" : "losses"]: currentStats[result.player === "X" ? "wins" : "losses"] + 1,
      }));
      return;
    }

    if (nextBoard.every((cell) => cell)) {
      setStats((currentStats) => ({
        ...currentStats,
        draws: currentStats.draws + 1,
      }));
    }
  };

  function handleClick(index: number) {
    if (!wallet) {
      alert("Connect wallet first");
      return;
    }

    if (!isXTurn || winner || board[index]) return;

    const nextBoard = [...board];
    nextBoard[index] = "X";
    setBoard(nextBoard);
    playTapSound();
    updateStatsForBoard(nextBoard);

    const result = getWinner(nextBoard);

    if (result) {
      if (result.player === "X") {
        setXp((currentXp) => currentXp + 100);
        playWinSound();
        showOverlay("🎉 YOU WIN!");
      } else {
        playLoseSound();
        showOverlay("💀 YOU LOSE!");
      }

      setWinner(result.player);
      setWinningLine(result.line);
      return;
    }

    if (nextBoard.every((cell) => cell)) {
      playDrawSound();
      showOverlay("🤝 DRAW!");
      setIsXTurn(true);
      return;
    }

    setIsXTurn(false);

    window.setTimeout(() => {
      const botMove = getBotMove(nextBoard, mode);
      if (botMove === -1) return;

      const botBoard = [...nextBoard];
      botBoard[botMove] = "O";
      setBoard(botBoard);
      playTapSound();
      updateStatsForBoard(botBoard);

      const botResult = getWinner(botBoard);

      if (botResult) {
        playLoseSound();
        showOverlay("💀 YOU LOSE!");
        setWinner(botResult.player);
        setWinningLine(botResult.line);
      } else if (botBoard.every((cell) => cell)) {
        playDrawSound();
        showOverlay("🤝 DRAW!");
        setIsXTurn(true);
      } else {
        setIsXTurn(true);
      }
    }, 500);
  }

  function restartGame() {
    setBoard(Array(9).fill(""));
    setWinner("");
    setWinningLine([]);
    setHasMinted(false);
    setIsXTurn(true);
    setOverlayMessage(null);
    setOverlayVisible(false);
  }
  function changeGameMode(nextMode: string) {
  setShowModes(false);
  restartGame();
  router.push(`/game?mode=${nextMode}`);
}

  async function mintNFT() {
  if (xp < 500 || winner !== "X" || hasMinted) return;

  setIsMinting(true);

  try {
    await mintWinnerNFT();
    setHasMinted(true);
    setShowNftPopup(true);
  } catch (error) {
    console.error(error);
  } finally {
    setIsMinting(false);
  }
}

const nftUnlocked = xp >= 500 && winner === "X" && !hasMinted;
  return (
    <main className="relative h-screen overflow-hidden bg-[#05030d] text-white">
      {/* background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#7c3aed40,transparent_45%)]" />

      <div className="absolute -left-52 -top-52 h-[600px] w-[600px] rounded-full bg-violet-700/20 blur-[170px]" />

      <div className="absolute -right-52 bottom-0 h-[500px] w-[500px] rounded-full bg-fuchsia-600/20 blur-[170px]" />

      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.03)_1px,transparent_1px)] bg-[size:60px_60px]" />

      <div className="relative z-10 h-full">
        <div className="mx-auto flex h-full max-w-5xl flex-col px-4 py-3">
          <div className="flex w-full items-start justify-between">
  {/* left */}
  <div className="-ml-16 -mt-16 flex flex-col items-center select-none">
    <Header />
  </div>

  {/* right */}
  <div className="flex items-center gap-3">
    <Wallet
      wallet={wallet}
      onConnect={connectWallet}
      onDisconnect={disconnectWallet}
    />

    <button
      onClick={() => setIsDashboardOpen(true)}
      className="rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-7 py-3 text-base font-semibold text-white transition hover:scale-95">
  
      🎮 Dashboard
    </button>
  </div>
</div>
          <div className="relative -top-7 mb-5 flex justify-center">
            <div className="rounded-full border border-violet-400/30 bg-violet-500/10 px-4 py-1 backdrop-blur-xl shadow-[0_0_25px_rgba(168,85,247,.35)]">
              <span className="text-sm font-semibold uppercase tracking-[3px] text-violet-200">
                season 1 • build on arc
              </span>
            </div>
          </div>

          <div className="relative -top-10 flex justify-center">
            <div
              className="
                relative
                rounded-[36px]
                border
                border-violet-500/30
                bg-[#171122]/80
                p-5
                backdrop-blur-xl
                shadow-[0_0_120px_rgba(168,85,247,.45)]
              "
            >
              <div className="absolute inset-0 rounded-[36px] border border-violet-400/20 shadow-[0_0_80px_rgba(168,85,247,.35)]"></div>

              <div className="relative z-10">
                <Board board={board} winningLine={winningLine} onClick={handleClick} />
              </div>

              {overlayVisible && overlayMessage && (
                <div className="absolute inset-0 z-20 flex items-center justify-center rounded-[36px] bg-black/20 backdrop-blur-[2px]">
                  <div className="rounded-2xl border border-violet-400/30 bg-[#171122]/90 px-5 py-3 text-2xl font-semibold uppercase tracking-[0.3em] text-violet-100 shadow-[0_0_35px_rgba(168,85,247,0.35)] transition-all duration-300 animate-[pulse_0.9s_ease-in-out_infinite]">
                    {overlayMessage}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="-mt-6 flex justify-center">
            <Status
  winner={winner}
  isDraw={!winner && board.every((cell) => cell)}
  isXTurn={isXTurn}
  xp={xp}
  level={getLevelFromXp(xp)}
  nftUnlocked={nftUnlocked}
/>
          </div>

          <div className="mt-0 flex flex-col items-center gap-2">
            <div className="flex justify-center gap-3">
              <button
                onClick={restartGame}
                className="rounded-xl bg-violet-600 px-5 py-2"
              >
                Restart
              </button>

              {winner === "X" && !hasMinted && (
                <button
                  onClick={mintNFT}
                  disabled={!nftUnlocked || isMinting}
                  className={`rounded-xl px-5 py-2 ${
                    nftUnlocked
                      ? "bg-green-600"
                      : "cursor-not-allowed bg-gray-600"
                  }`}
                >
                  {isMinting ? "Minting..." : "Mint NFT"}
                </button>
              )}
            </div>

            {winner && !hasMinted && (
              <p
                className={`text-[11px] uppercase tracking-[2px] ${
                  nftUnlocked ? "text-emerald-300" : "text-gray-400"
                }`}
              >
                {nftUnlocked
                  ? "Champion NFT Unlocked"
                  : "NFT Locked - Reach 500 XP to unlock."}
              </p>
            )}
          </div>
        </div>
      </div>

      <Dashboard
  isOpen={isDashboardOpen}
  onClose={() => setIsDashboardOpen(false)}
  onToggle={() => setIsDashboardOpen((currentOpen) => !currentOpen)}
  wallet={wallet}
  xp={xp}
  level={getLevelFromXp(xp)}
  stats={stats}
  streak={streak}
  canCheckIn={canCheckIn}
  isCheckingIn={isCheckingIn}
  countdownText={countdownText}
  onCheckIn={handleCheckIn}
  leaderboard={leaderboard}
  onGameMode={() => setShowModes(true)}
/>

{showModes && (
  <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/70 p-4 backdrop-blur-md">
    <div className="w-full max-w-sm rounded-3xl border border-violet-500/30 bg-[#0f0a1d] p-6 shadow-[0_0_80px_rgba(168,85,247,.4)]">

      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-violet-200">
          🎮 game mode
        </h2>

        <button
          onClick={() => setShowModes(false)}
          className="rounded-full border border-violet-500/30 bg-white/5 px-3 py-1 text-gray-300 hover:bg-white/10"
        >
          ✕
        </button>
      </div>

      <div className="space-y-3">

        <button
          onClick={() => changeGameMode("easy")}
          className="w-full rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-left transition hover:bg-emerald-500/20"
        >
          <div className="font-semibold text-emerald-300">
            🟢 easy
          </div>

          <div className="mt-1 text-xs text-gray-400">
            random bot moves
          </div>
        </button>

        <button
          onClick={() => changeGameMode("smart")}
          className="w-full rounded-2xl border border-cyan-500/30 bg-cyan-500/10 p-4 text-left transition hover:bg-cyan-500/20"
        >
          <div className="font-semibold text-cyan-300">
            🔵 smart
          </div>

          <div className="mt-1 text-xs text-gray-400">
            bot blocks and tries to win
          </div>
        </button>
        <button
  disabled
  className="w-full cursor-not-allowed rounded-xl border border-cyan-400/20 bg-cyan-500/5 px-4 py-3 text-left opacity-60"
>
  <div className="flex items-center justify-between">
    <span className="font-semibold text-cyan-200">
      🌐 online match
    </span>

    <span className="rounded-full bg-cyan-500/10 px-2 py-1 text-[9px] uppercase tracking-wider text-cyan-300">
      coming soon
    </span>
  </div>

  <div className="mt-1 text-xs text-gray-500">
    play against another player
  </div>
</button>

      </div>
    </div>
  </div>
)}

<div className="absolute bottom-5 left-6 z-50 text-[11px] uppercase tracking-[3px] text-gray-500">
  Developed by{" "}
  <a
    href="https://x.com/TheAmazingTv78"
    target="_blank"
    rel="noopener noreferrer"
    className="relative z-50 font-semibold text-cyan-300 hover:text-cyan-200 hover:underline"
  >
    SunnyCrypto
  </a>
</div>
      {showNftPopup && (
  <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md">
    <div className="relative flex max-h-[95vh] flex-col items-center">

      <button
        onClick={() => setShowNftPopup(false)}
        className="absolute right-2 top-2 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/70 text-xl text-white hover:bg-black"
      >
        ×
      </button>

      <img
        src="/champion.png"
        alt="champion nft"
        className="max-h-[80vh] w-auto max-w-[90vw] rounded-2xl object-contain shadow-[0_0_80px_rgba(168,85,247,.7)]"
      />

      <p className="mt-4 text-sm font-bold uppercase tracking-[3px] text-emerald-300">
        champion nft minted
      </p>

    </div>
  </div>
)}
    </main>
  );
}