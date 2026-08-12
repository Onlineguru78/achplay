type WalletProps = {
  wallet: string;
  onConnect: () => void;
  onDisconnect: () => void;
};

export default function Wallet({
  wallet,
  onConnect,
  onDisconnect,
}: WalletProps) {
  return (
    <div className="rounded-2xl border border-violet-500/30 bg-white/5 backdrop-blur-xl px-3 py-2 shadow-[0_0_20px_rgba(124,58,237,.2)]">
      {wallet ? (
        <div className="flex items-center gap-2">
          <div className="h-2.5 w-2.5 rounded-full bg-green-400 shadow-[0_0_10px_#22c55e]" />

          <div>
            <p className="text-[10px] text-gray-400">Connected</p>

            <p className="text-sm font-semibold">
              {wallet.slice(0, 6)}...{wallet.slice(-4)}
            </p>
          </div>

          <button
            onClick={onDisconnect}
            className="ml-2 rounded-lg bg-red-600 px-3 py-1.5 text-sm font-medium transition hover:bg-red-500"
          >
            Disconnect
          </button>
        </div>
      ) : (
        <button
          onClick={onConnect}
          className="rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-7 py-3 text-base font-semibold text-white transition hover:scale-95"
        >
          Connect Wallet
        </button>
      )}
    </div>
  );
}