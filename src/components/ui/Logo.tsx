import Image from "next/image";
import Link from "next/link";

type LogoProps = {
  size?: "sm" | "md" | "lg";
  showText?: boolean;
};

const sizes = { sm: 40, md: 56, lg: 80 };

export function Logo({ size = "md", showText = false }: LogoProps) {
  const px = sizes[size];
  return (
    <Link href="/" className="flex items-center gap-3 group" aria-label="Interview Champs home">
      <Image
        src="/logo.png"
        alt="Interview Champs logo"
        width={px}
        height={px}
        className="object-contain transition-transform group-hover:scale-105"
        priority
      />
      {showText && (
        <div className="hidden sm:block">
          <p className="text-sm font-bold tracking-wide text-brand-navy">INTERVIEW CHAMPS</p>
          <p className="text-[10px] text-brand-purple font-medium">Sankalp Humara</p>
        </div>
      )}
    </Link>
  );
}
