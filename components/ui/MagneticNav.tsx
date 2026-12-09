"use client";

import Link from "next/link";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform, type MotionValue } from "framer-motion";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";

type NavItem = { label: string; href: string };

const spring = { damping: 24, stiffness: 320, mass: 0.45 };

function MagneticNavItem({ item, mouseX, reducedMotion }: { item: NavItem; mouseX: MotionValue<number>; reducedMotion: boolean }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const pathname = usePathname();
  const active = pathname === item.href;
  const handleHashNavigation = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (!item.href.includes("#")) return;
    event.preventDefault();
    window.location.href = item.href;
  };

  const distance = useTransform(mouseX, (value) => {
    if (!ref.current || !Number.isFinite(value)) return 999;
    const bounds = ref.current.getBoundingClientRect();
    return value - (bounds.left + bounds.width / 2);
  });
  const scale = useSpring(useTransform(distance, [-130, 0, 130], [1, 1.15, 1]), spring);
  const lift = useSpring(useTransform(scale, [1, 1.15], [0, -3]), spring);

  return (
    <motion.div style={reducedMotion ? undefined : { scale, y: lift }} className="relative shrink-0">
      <Link
        ref={ref}
        href={item.href}
        onClick={handleHashNavigation}
        aria-current={active ? "page" : undefined}
        className={`relative block px-0 py-3 text-[clamp(9px,1.15vw,12px)] font-semibold uppercase tracking-[clamp(0.08em,0.3vw,0.18em)] transition-colors duration-300 ${active ? "text-paper" : "text-paper-muted hover:text-paper"}`}
      >
        {item.label}
        <motion.span
          aria-hidden="true"
          className="absolute inset-x-0 bottom-1 h-px bg-theatre-red-bright"
          initial={false}
          animate={{ scaleX: active ? 1 : 0, opacity: active ? 1 : 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.25 }}
        />
      </Link>
    </motion.div>
  );
}

export function MagneticNav({ items }: { items: NavItem[] }) {
  const mouseX = useMotionValue(Number.POSITIVE_INFINITY);
  const reducedMotion = useReducedMotion() ?? false;
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <>
      <nav
        aria-label="Primary navigation"
        onMouseMove={reducedMotion ? undefined : (event) => mouseX.set(event.clientX)}
        onMouseLeave={() => mouseX.set(Number.POSITIVE_INFINITY)}
        className="hidden min-w-0 flex-1 items-center justify-end gap-[clamp(0.55rem,2.3vw,2.5rem)] whitespace-nowrap sm:flex"
      >
        {items.map((item) => <MagneticNavItem key={item.href} item={item} mouseX={mouseX} reducedMotion={reducedMotion} />)}
      </nav>
      <div className="relative sm:hidden">
        <button type="button" aria-expanded={open} aria-controls="mobile-primary-navigation" onClick={() => setOpen((current) => !current)} className="flex items-center gap-2 border border-paper/25 px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-paper">
          Menu <span aria-hidden="true" className={`text-base leading-none transition-transform duration-300 ${open ? "rotate-45" : ""}`}>+</span>
        </button>
        <nav id="mobile-primary-navigation" aria-label="Primary navigation" className={`absolute right-0 top-[calc(100%+1rem)] w-[min(80vw,18rem)] origin-top border border-paper/15 bg-ink/98 p-3 shadow-2xl transition-all duration-300 ${open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"}`}>
          {items.map((item) => <Link key={item.href} href={item.href} aria-current={pathname === item.href ? "page" : undefined} onClick={(event) => { setOpen(false); if (item.href.includes("#")) { event.preventDefault(); window.location.href = item.href; } }} className={`block border-b border-paper/10 px-3 py-4 text-xs font-semibold uppercase tracking-[0.18em] last:border-b-0 ${pathname === item.href ? "text-paper" : "text-paper-muted"}`}>{item.label}</Link>)}
        </nav>
      </div>
    </>
  );
}
