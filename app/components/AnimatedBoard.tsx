export default function AnimatedBoard() {
  return (
    <div className="mt-10 grid grid-cols-3 gap-3 rounded-3xl border border-violet-500/20 bg-black/40 p-6">

      {["X", "O", "X", "", "O", "", "", "X", "O"].map((item, index) => (
        <div
          key={index}
          className="flex h-20 w-20 items-center justify-center rounded-2xl border border-violet-700 bg-black text-3xl font-bold"
        >
          <span
            className={
              item === "X"
                ? "text-white"
                : item === "O"
                ? "text-blue-400"
                : ""
            }
          >
            {item}
          </span>
        </div>
      ))}

    </div>
  );
}