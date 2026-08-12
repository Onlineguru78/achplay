import Image from "next/image";

export default function Header() {
  return (
    <div className="select-none">
      <Image
  src="/logo.png"
  alt="ACHPLAY"
  width={220}
  height={70}
  priority
  className="w-72 h-auto"
/>
    </div>
  );
}