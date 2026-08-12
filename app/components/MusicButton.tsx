"use client";

import { useState } from "react";

export default function MusicButton() {
  const [playing, setPlaying] = useState(false);

  return (
    <button
      onClick={() => setPlaying(!playing)}
      className="rounded-xl border border-violet-600 bg-black/40 px-4 py-2 text-sm font-semibold text-white transition hover:border-violet-400 hover:bg-violet-700/20"
    >
      {playing ? "🎵 Music On" : "🔇 Music Off"}
    </button>
  );
}