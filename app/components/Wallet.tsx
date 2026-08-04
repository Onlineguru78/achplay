"use client";

type WalletProps = {
  wallet: string;
  onConnect: () => void;
};

export default function Wallet({
  wallet,
  onConnect,
}: WalletProps) {
  return (
    <div className="mt-6 flex flex-col items-center gap-3">
      {wallet ? (
        <div className="rounded-xl border border-green-600 bg-green-900/30 px-6 py-3">
          <p className="text-green-400 font-bold">
            ✅ Wallet Connected
          </p>

          <p className="text-sm text-gray-300 mt-1 break-all">
            {wallet}
          </p>
        </div>
      ) : (
        <button
          onClick={onConnect}
          className="rounded-xl bg-violet-600 px-6 py-3 font-semibold hover:bg-violet-500 transition"
        >
          🦊 Connect MetaMask
        </button>
      )}
    </div>
  );
}