import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { MagneticNav } from "@/components/ui/MagneticNav";

const links = [
  { label: "Stage", href: "/" }, { label: "Productions", href: "/productions" }, { label: "Calendar", href: "/productions#calendar" }, { label: "Team", href: "/cast" }, { label: "Gallery", href: "/film" }, { label: "Log in", href: "/enter" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-ink/95 backdrop-blur-sm">
      <Container className="flex min-h-22 items-center justify-between gap-3 sm:gap-8">
        <Link href="/" aria-label="Ankahi home" className="shrink-0">
          <Image src="/images/brand/logo.svg" alt="Ankahi" width={80} height={50} priority className="h-auto w-[clamp(4rem,7.5vw,5.5rem)]" />
        </Link>
        <MagneticNav items={links} />
      </Container>
    </header>
  );
}
