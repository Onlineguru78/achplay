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
        w-16 h-16
md:w-18 md:h-18
        rounded-xl
        border
        transition-all
        duration-300
        text-4xl
md:text-6xl
        font-bold
        ${
          isWinning
            ? "bg-green-600 border-green-400 shadow-[0_0_20px_#22c55e] scale-105"
            : "bg-black border-gray-700 hover:border-violet-500 hover:scale-105"
        }
      `}
    >
      <span
        className={
          value === "X"
            ? "text-white"
            : value === "O"
            ? "text-blue-500"
            : ""
        }
      >
        {value}
      </span>
    </button>
  );
}