type FeatureCardProps = {
  title: string;
  icon: string;
  subtitle: string;
  variant?: "violet" | "cyan";
};

export default function FeatureCard({
  title,
  icon,
  subtitle,
  variant = "violet",
}: FeatureCardProps) {
  const border =
    variant === "violet"
      ? "border-violet-500/30 hover:border-cyan-400"
      : "border-cyan-500/30 hover:border-violet-400";

  const iconBg =
    variant === "violet"
      ? "bg-violet-500/20 text-violet-300"
      : "bg-cyan-500/20 text-cyan-300";

  const subtitleColor =
    variant === "violet" ? "text-violet-200/70" : "text-cyan-200/70";

  return (
    <div
      className={`group flex h-[72px] w-full items-center rounded-2xl border ${border} bg-[#050505] px-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_20px_rgba(168,85,247,.35)]`}
    >
      <div
        className={`mr-4 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${iconBg} text-2xl`}
      >
        {icon}
      </div>

      <div className="min-w-0 flex-1">
     <h3 className="min-w-0 truncate text-[19px] font-black uppercase tracking-[0.08em] text-white-300 drop-shadow-[0_0_8px_rgba(255,255,255,0.15)] sm:text-[20px]">
  {title}
</h3>

       
      </div>
    </div>
  );
}