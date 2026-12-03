import Link from "next/link";
import Photo from "@/components/Photo";
import SectionHeading from "@/components/SectionHeading";
import { SERVICES, SERVICE_META, SERVICE_IMAGES, IMAGES, CONTACT, ZONE } from "@/data/kb";

export const metadata = {
  title: "Services — Happypot",
  description:
    "Landscape design, Mali On Door gardening, plant rentals and terrace kitchen gardens in Jhansi & Bundelkhand.",
};

const STEPS = [
  { n: "1", t: "Tell us your space", b: "Call, WhatsApp or email with a photo and your pincode." },
  { n: "2", t: "Get a plan & quote", b: "We confirm what grows there and what it will cost." },
  { n: "3", t: "We do the work", b: "Our Mali team arrives, plants and maintains as agreed." },
];

export default function ServicesPage() {
  return (
    <div>
      {/* Masthead */}
      <section className="relative isolate overflow-hidden">
        <Photo
          src={IMAGES.service_landscape.src}
          alt={IMAGES.service_landscape.alt}
          priority
          sizes="100vw"
          className="absolute inset-0 h-full w-full"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-leaf-900/80" />
        <div className="relative mx-auto max-w-6xl px-4 py-20 md:py-28">
          <p className="eyebrow text-leaf-200">What we do</p>
          <h1 className="mt-4 max-w-2xl text-4xl leading-tight text-white md:text-6xl">
            Our services
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-leaf-50">
            Real gardeners at your door across Jhansi and nearby districts — not
            just plants in boxes.
          </p>
        </div>
      </section>

      {/* Intro */}
      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="card-surface p-6">
            <p className="text-2xl">📍</p>
            <p className="mt-3 font-bold text-leaf-900">Local, on-site</p>
            <p className="mt-1 text-sm text-muted">
              We work across {ZONE.districts.length} districts in Bundelkhand.
            </p>
          </div>
          <div className="card-surface p-6">
            <p className="text-2xl">🌿</p>
            <p className="mt-3 font-bold text-leaf-900">Plants that survive</p>
            <p className="mt-1 text-sm text-muted">
              Every recommendation is checked against our summer and monsoon rules.
            </p>
          </div>
          <div className="card-surface p-6">
            <p className="text-2xl">🤝</p>
            <p className="mt-3 font-bold text-leaf-900">Honest scoping</p>
            <p className="mt-1 text-sm text-muted">
              If a plant won&apos;t thrive in your space, we say so before you pay.
            </p>
          </div>
        </div>
      </section>

      {/* Service sections */}
      <section className="border-t border-leaf-100 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <SectionHeading
            eyebrow="The four ways we help"
            title="Pick what your space needs"
            description="From a 15-minute consultation to a full terrace build — and ongoing care."
          />
          <div className="mt-12 space-y-16">
            {SERVICES.map((s, i) => {
              const meta = SERVICE_META[s.id];
              const img = SERVICE_IMAGES[s.id];
              if (!meta) return null;
              const flip = i % 2 === 1;
              return (
                <article
                  key={s.id}
                  className="grid items-center gap-8 md:grid-cols-2 md:gap-12"
                >
                  <div className={`group ${flip ? "md:order-2" : ""}`}>
                    <Photo
                      src={img.src}
                      alt={img.alt}
                      zoom
                      className="h-72 w-full rounded-3xl shadow-lg md:h-80"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                  <div className={flip ? "md:order-1" : ""}>
                    <p className="eyebrow">Service {String(i + 1).padStart(2, "0")}</p>
                    <h2 className="mt-3 text-2xl leading-snug text-leaf-900 md:text-3xl">
                      {meta.name}
                    </h2>
                    <p className="mt-2 text-muted">{meta.tagline}</p>
                    <div className="mt-5 flex flex-wrap gap-2 text-sm font-bold">
                      <span className="rounded-full bg-clay-50 px-4 py-1.5 text-clay-700">
                        {meta.price}
                      </span>
                      <span className="rounded-full bg-leaf-50 px-4 py-1.5 text-leaf-700">
                        {meta.duration}
                      </span>
                    </div>
                    <p className="mt-6 text-sm font-bold text-leaf-900">Best for</p>
                    <ul className="mt-2 space-y-1.5 text-sm text-muted">
                      {s.triggers.map((t) => (
                        <li key={t} className="flex gap-2">
                          <span className="text-leaf-500">•</span>
                          <span className="capitalize">{t}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-7 flex flex-wrap items-center gap-4">
                      <Link
                        href="/contact"
                        className="rounded-full bg-leaf-700 px-6 py-3 font-bold text-white hover:bg-leaf-800"
                      >
                        {s.cta}
                      </Link>
                      <a
                        href={`tel:${CONTACT.phone.replace(/\s/g, "")}`}
                        className="text-sm font-bold text-leaf-700"
                      >
                        or call {CONTACT.phone}
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Booking steps */}
      <section className="paper-grain bg-leaf-50">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <SectionHeading
            eyebrow="Booking"
            title="Three steps, no surprises"
            align="center"
          />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {STEPS.map((s) => (
              <div key={s.n} className="card-surface p-6 text-center">
                <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-leaf-700 text-lg font-bold text-white">
                  {s.n}
                </span>
                <p className="mt-4 font-bold text-leaf-900">{s.t}</p>
                <p className="mt-2 text-sm text-muted">{s.b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-leaf-900">
        <div className="mx-auto max-w-6xl px-4 py-14 text-center">
          <h2 className="text-3xl text-white">Not sure which service fits?</h2>
          <p className="mx-auto mt-3 max-w-xl text-leaf-200">
            Describe your space and we&apos;ll tell you honestly what will work.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              href="/contact"
              className="rounded-full bg-white px-7 py-3 font-bold text-leaf-900 hover:bg-leaf-50"
            >
              Contact us
            </Link>
            <Link
              href="/plant-doctor"
              className="rounded-full border-2 border-white/70 px-7 py-3 font-bold text-white hover:bg-white/10"
            >
              Ask the AI Plant Doctor
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
