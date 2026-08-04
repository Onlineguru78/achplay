type StatusProps = {
  winner: string | null;
  isDraw: boolean;
  isXTurn: boolean;
};

export default function Status({
  winner,
  isDraw,
  isXTurn,
}: StatusProps) {
  return (
    <div className="mt-8 rounded-xl border border-violet-700 bg-violet-900/40 px-8 py-4">
      {winner ? (
        <p className="text-2xl font-bold text-green-400">
          🏆 Winner: {winner}
        </p>
      ) : isDraw ? (
        <p className="text-2xl font-bold text-yellow-300">
          🤝 Draw Game
        </p>
      ) : (
        <p className="text-xl">
          Turn:
          <span className="ml-2 font-bold text-violet-300">
            {isXTurn ? "X" : "O"}
          </span>
        </p>
      )}
    </div>
  );
}