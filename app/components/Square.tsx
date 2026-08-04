type SquareProps = {
  value: string;
  onClick: () => void;
  isWinning: boolean;
};

export default function Square({
  value,
  onClick,
  isWinning,
}: SquareProps) {
  return (
    <button
      onClick={onClick}
      className={`
        w-24 h-24 rounded-2xl
        transition-all duration-300
        shadow-lg text-5xl font-bold
        ${
          isWinning
            ? "bg-green-500 border-green-300 shadow-[0_0_30px_#22c55e] scale-105"
            : "bg-violet-700 hover:bg-violet-600"
        }
      `}
    >
      <span
        className={
          value === "X"
            ? "text-cyan-300"
            : value === "O"
            ? "text-orange-400"
            : ""
        }
      >
        {value}
      </span>
    </button>
  );
}