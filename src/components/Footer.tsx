import Link from "next/link";
import { CONTACT, SERVICES, SERVICE_META, ZONE } from "@/data/kb";

const EXPLORE = [
  { href: "/services", label: "Services" },
  { href: "/shop", label: "Shop plants" },
  { href: "/plant-doctor", label: "AI Plant Doctor" },
  { href: "/gallery", label: "Gallery" },
  { href: "/blog", label: "Journal" },
  { href: "/contact", label: "Contact" },
  { href: "/credits", label: "Photo credits" },
];

export default function Footer() {
  return (
    <footer className="bg-leaf-900 text-leaf-100">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-4">
        <div>
          <p className="text-2xl font-bold text-white">happypot</p>
          <p className="mt-3 text-sm leading-relaxed text-leaf-200">
            Expert landscaping, doorstep gardening and curated plant gifts in
            Jhansi, Bundelkhand.
          </p>
          <p className="mt-5 text-xs text-leaf-300 capitalize">
            {ZONE.districts.join(" · ")}
          </p>
        </div>
        <div>
          <p className="eyebrow text-leaf-300">Explore</p>
          <ul className="mt-4 space-y-2 text-sm">
            {EXPLORE.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="eyebrow text-leaf-300">Services</p>
          <ul className="mt-4 space-y-2 text-sm">
            {SERVICES.map((s) => (
              <li key={s.id}>
                <Link href="/services" className="hover:text-white">
                  {SERVICE_META[s.id]?.name ?? s.id}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="eyebrow text-leaf-300">Connect</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <a href={`tel:${CONTACT.phone.replace(/\s/g, "")}`} className="hover:text-white">
                {CONTACT.phone}
              </a>
            </li>
            <li>
              <a
                href={`https://wa.me/${CONTACT.phone.replace(/\D/g, "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white"
              >
                WhatsApp us
              </a>
            </li>
            <li>
              <a href={`mailto:${CONTACT.email}`} className="break-all hover:text-white">
                {CONTACT.email}
              </a>
            </li>
            <li className="pt-1 text-leaf-200">{CONTACT.address}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-leaf-800">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-5 text-xs text-leaf-300">
          <p>© Happypot. All rights reserved.</p>
          <p>
            Preview photography: Pexels contributors ·{" "}
            <Link href="/credits" className="underline hover:text-white">
              credits
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
