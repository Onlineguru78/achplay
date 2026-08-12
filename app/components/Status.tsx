type StatusProps = {
  winner: string;
  isDraw: boolean;
  isXTurn: boolean;
  xp: number;
  level: number;
  nftUnlocked: boolean;
};

export default function Status({
  winner,
  isDraw,
  isXTurn,
  xp,
  level,
  nftUnlocked,
}: StatusProps) {
  if (winner) {
    return (
      <div className="text-center">
        <h2 className="text-xl font-bold">
          🏆 {winner} Wins
        </h2>

        <div className="mt-2 text-xs text-emerald-200">
          XP: {xp} • Level {level}
        </div>
      </div>
    );
  }

  if (isDraw) {
    return (
      <div className="text-center">
        <h2 className="text-xl font-bold">
          🤝 Draw Game
        </h2>

        <div className="mt-2 text-xs text-gray-400">
          XP: {xp} • Level {level}
        </div>
      </div>
    );
  }

  return (
    <div className="text-center">
      <h2 className="text-lg">
        Turn:{" "}
        <span
          className={`font-bold ${
            isXTurn ? "text-white" : "text-blue-500"
          }`}
        >
          {isXTurn ? "X" : "O"}
        </span>
      </h2>

      <div className="mt-2 text-xs text-gray-400">
        XP: {xp} • Level {level}
      </div>
    </div>
  );
}