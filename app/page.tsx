"use client";

import { useState } from "react";
import Header from "./components/Header";
import Board from "./components/Board";
import Status from "./components/Status";
import Wallet from "./components/Wallet";
import { mintWinnerNFT } from "./lib/contract";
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

export default function Home() {
  const [board, setBoard] = useState<string[]>(Array(9).fill(""));
  const [isXTurn, setIsXTurn] = useState(true);
  const [winner, setWinner] = useState("");
  const [winningLine, setWinningLine] = useState<number[]>([]);

  // Scoreboard
  const [xScore, setXScore] = useState(0);
  const [oScore, setOScore] = useState(0);
  const [wallet, setWallet] = useState("");

const connectWallet = async () => {
  try {
    if (!(window as any).ethereum) {
      alert("MetaMask is not installed.");
      return;
    }

    const accounts = await (window as any).ethereum.request({
      method: "eth_requestAccounts",
    });

    setWallet(accounts[0]);
  } catch (error) {
    console.error(error);
  }
};

  const checkWinner = (currentBoard: string[]) => {
    for (const pattern of winningPatterns) {
      const [a, b, c] = pattern;

      if (
        currentBoard[a] &&
        currentBoard[a] === currentBoard[b] &&
        currentBoard[a] === currentBoard[c]
      ) {
        return {
          player: currentBoard[a],
          line: pattern,
        };
      }
    }

    return null;
  };

  const handleClick = (index: number) => {
    if (board[index] || winner) return;

    const newBoard = [...board];
    newBoard[index] = isXTurn ? "X" : "O";

    setBoard(newBoard);

    const result = checkWinner(newBoard);

    if (result) {
      setWinner(result.player);
      setWinningLine(result.line);

      if (result.player === "X") {
        setXScore((prev) => prev + 1);
      } else {
        setOScore((prev) => prev + 1);
      }
    } else {
      setIsXTurn(!isXTurn);
    }
  };

  const isDraw =
    !winner &&
    board.every((cell) => cell !== "");

  const restartGame = () => {
    setBoard(Array(9).fill(""));
    setWinner("");
    setWinningLine([]);
    setIsXTurn(true);
  };

  return (
    <main className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-6">

      <Header />

      {/* Scoreboard */}
      <div className="flex gap-6 mt-6 mb-6">

        <div className="bg-violet-900/40 border border-violet-700 rounded-xl px-8 py-4 text-center">
          <p className="text-purple-300 font-bold text-lg">X</p>
          <p className="text-3xl font-bold">{xScore}</p>
        </div>

        <div className="bg-violet-900/40 border border-violet-700 rounded-xl px-8 py-4 text-center">
          <p className="text-orange-300 font-bold text-lg">O</p>
          <p className="text-3xl font-bold">{oScore}</p>
        </div>

      </div>
      <Wallet
  wallet={wallet}
  onConnect={connectWallet}
/>

      <Board
        board={board}
        winningLine={winningLine}
        onClick={handleClick}
      />

      <Status
        winner={winner}
        isDraw={isDraw}
        isXTurn={isXTurn}
      />

{winner && wallet && (
  <button
    onClick={mintWinnerNFT}
    className="mt-6 rounded-xl bg-green-600 px-8 py-3 font-semibold hover:bg-green-500 transition"
  >
    🎁 Claim Winner NFT
  </button>
)}
      <button
        onClick={restartGame}
        className="mt-8 rounded-xl bg-violet-600 px-8 py-3 font-semibold hover:bg-violet-500 transition"
      >
        Restart Game
      </button>
      

    </main>
  );
}