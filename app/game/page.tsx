import { Suspense } from "react";
import Game from "../components/Game";

export default function GamePage() {
  return (
    <Suspense fallback={<div className="flex min-h-screen items-center justify-center bg-[#05030d] text-white">Loading game...</div>}>
      <Game />
    </Suspense>
  );
}