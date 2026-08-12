import Square from "./Square";

type BoardProps = {
  board: string[];
  winningLine: number[];
  onClick: (index: number) => void;
};

export default function Board({
  board,
  winningLine,
  onClick,
}: BoardProps) {
  return (
    <div className="grid grid-cols-3 gap-3 rounded-3xl bg-[#111111] p-3 border border-violet-500/20 shadow-xl">
      {board.map((cell, index) => (
        <Square
          key={index}
          value={cell}
          onClick={() => onClick(index)}
          isWinning={winningLine.includes(index)}
        />
      ))}
    </div>
  );
}