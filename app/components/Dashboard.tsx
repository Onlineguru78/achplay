type LeaderboardEntry = {
  id: string;
  name: string;
  xp: number;
  level: number;
  wins: number;
  losses: number;
  draws: number;
};

type DashboardProps = {
  isOpen: boolean;
  onClose: () => void;
  onToggle: () => void;
  onGameMode: () => void;
  wallet: string;
  xp: number;
  level: number;
  stats: {
    wins: number;
    losses: number;
    draws: number;
  };
  streak: number;
  canCheckIn: boolean;
  isCheckingIn: boolean;
  countdownText: string;
  onCheckIn: () => void;
  leaderboard: LeaderboardEntry[];
};

export default function Dashboard({
  isOpen,
  onClose,
  onToggle,
  onGameMode,
  wallet,
  xp,
  level,
  stats,
  streak,
  canCheckIn,
  isCheckingIn,
  countdownText,
  onCheckIn,
  leaderboard,
}: DashboardProps) {
  const handleOpenFaucet = () => {
    if (typeof window !== "undefined") {
      window.open("https://faucet.circle.com/", "_blank", "noopener,noreferrer");
    }
  };

  return (
    <>
      <div
        className={`fixed inset-0 z-[60] transition-all duration-300 ${
          isOpen ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        <div
          className={`absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-300 ${
            isOpen ? "opacity-100" : "opacity-0"
          }`}
          onClick={onClose}
        />

        <aside
          className={`absolute right-3 top-3 h-[calc(100vh-1.5rem)] w-[290px] max-w-[calc(100vw-1.5rem)] overflow-hidden rounded-[24px] border border-violet-400/30 bg-[#0f0a1d]/90 p-3 shadow-[0_0_80px_rgba(168,85,247,.25)] backdrop-blur-2xl transition-transform duration-300 ${
            isOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between">
            <h2 className="text-[1rem] font-semibold text-violet-200">ACHPLAY Dashboard</h2>
            <button
              onClick={onClose}
              className="rounded-full border border-violet-500/30 bg-white/5 px-2 py-1 text-sm text-gray-300"
            >
              ✕
            </button>
          </div>

          <div className="mt-3 h-[calc(100vh-6rem)] space-y-2.5 overflow-y-auto pr-1 pb-4">
            <section className="rounded-2xl border border-violet-500/20 bg-white/5 p-2.5">
              <div className="flex items-center gap-2 text-[12px] font-medium text-orange-300">
                <span>🔥</span>
                <span>Daily Streak</span>
              </div>
              <p className="mt-1 text-lg font-semibold text-white">
                {streak} Days
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <button
                  onClick={onCheckIn}
                  disabled={!canCheckIn || !wallet || isCheckingIn}
                  className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
                    canCheckIn && wallet && !isCheckingIn
                      ? "bg-violet-600 text-white hover:bg-violet-500"
                      : "cursor-not-allowed bg-gray-700 text-gray-400"
                  }`}
                >
                  {isCheckingIn ? "Checking In..." : "Check In"}
                </button>
                <button
                  onClick={handleOpenFaucet}
                  className="rounded-lg border border-violet-400/30 bg-white/5 px-3 py-2 text-sm font-medium text-violet-100 transition hover:bg-violet-500/20"
                >
                  💧 Arc Faucet
                </button>
              </div>
              <div className="mt-2 whitespace-pre-line text-[11px] leading-4 text-gray-400">
                {countdownText}
              </div>
            </section>

        {/* game mode */}
        <section className="rounded-2xl border border-violet-500/20 bg-white/5 p-2.5">
          <div className="text-[12px] font-medium text-cyan-300">
            🎮 game mode
          </div>

          <button
            type="button"
            onClick={onGameMode}
            className="mt-2 w-full rounded-xl border border-cyan-400/30 bg-gradient-to-r from-violet-600/90 via-fuchsia-600/80 to-cyan-500/90 px-3 py-2.5 text-sm font-semibold uppercase tracking-[0.12em] text-white shadow-[0_0_24px_rgba(168,85,247,0.2)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_32px_rgba(34,211,238,0.2)]"
          >
            ▶ change game mode
          </button>
        </section>

        {/* player progress */}
        <section className="rounded-2xl border border-violet-500/20 bg-white/5 p-2.5">
          <div className="text-[12px] font-medium text-amber-300">
            ⭐ player progress
          </div>

          <div className="mt-1 flex justify-between text-sm text-gray-300">
            <span>xp</span>
            <span className="font-semibold text-white">{xp}</span>
          </div>

          <div className="mt-1 flex justify-between text-sm text-gray-300">
            <span>level</span>
            <span className="font-semibold text-white">{level}</span>
          </div>
        </section>

            <section className="rounded-2xl border border-violet-500/20 bg-white/5 p-2.5">
              <div className="text-[12px] font-medium text-emerald-300">🎮 Game Stats</div>
              <div className="mt-1 flex justify-between text-sm text-gray-300">
                <span>Wins</span>
                <span className="font-semibold text-white">{stats.wins}</span>
              </div>
              <div className="mt-1 flex justify-between text-sm text-gray-300">
                <span>Losses</span>
                <span className="font-semibold text-white">{stats.losses}</span>
              </div>
              <div className="mt-1 flex justify-between text-sm text-gray-300">
                <span>Draws</span>
                <span className="font-semibold text-white">{stats.draws}</span>
              </div>
            </section>

            <section className="rounded-2xl border border-violet-500/20 bg-white/5 p-2.5">
              <div className="text-[12px] font-medium text-fuchsia-300">🏆 Leaderboard</div>

              <div className="mt-2 space-y-2">
                {leaderboard.length === 0 ? (
                  <p className="text-sm text-gray-400">No leaderboard entries yet.</p>
                ) : (
                  leaderboard.map((entry, index) => (
                    <div
                      key={entry.id}
                      className="rounded-xl border border-violet-500/20 bg-black/20 px-2 py-2"
                    >
                      <div className="flex items-center justify-between text-sm text-white">
                        <span>
                          #{index + 1} {entry.name}
                        </span>
                        <span className="text-violet-200">{entry.xp} XP</span>
                      </div>
                      <div className="mt-1 text-[10px] uppercase tracking-[2px] text-gray-400">
                        Level {entry.level} • W{entry.wins} / L{entry.losses} / D{entry.draws}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </section>
          </div>
        </aside>
      </div>

      
    </>
  );
}
