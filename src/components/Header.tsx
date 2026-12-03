import Link from "next/link";
import { CONTACT } from "@/data/kb";

const NAV = [
  { href: "/services", label: "Services" },
  { href: "/shop", label: "Shop" },
  { href: "/plant-doctor", label: "AI Plant Doctor" },
  { href: "/gallery", label: "Gallery" },
  { href: "/blog", label: "Journal" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-leaf-100 bg-paper/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-leaf-700 text-lg font-bold text-white">
            H
          </span>
          <span>
            <span className="block text-xl leading-none font-bold tracking-tight text-leaf-900">
              happypot
            </span>
            <span className="block text-[10px] font-semibold tracking-widest text-muted uppercase">
              Jhansi · Bundelkhand
            </span>
          </span>
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className="text-sm font-semibold text-ink/75 hover:text-leaf-700"
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <a
          href={`tel:${CONTACT.phone.replace(/\s/g, "")}`}
          className="hidden shrink-0 rounded-full bg-leaf-700 px-4 py-2.5 text-sm font-bold text-white hover:bg-leaf-800 sm:inline-block"
        >
          {CONTACT.phone}
        </a>
        <a
          href={`tel:${CONTACT.phone.replace(/\s/g, "")}`}
          className="rounded-full bg-leaf-700 px-3 py-2 text-xs font-bold text-white sm:hidden"
        >
          Call
        </a>
      </div>
      <nav className="flex flex-wrap gap-x-4 gap-y-1 border-t border-leaf-100 px-4 py-2.5 md:hidden">
        {NAV.map((n) => (
          <Link
            key={n.href}
            href={n.href}
            className="shrink-0 text-sm font-semibold text-ink/75"
          >
            {n.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
