import Link from "next/link";
import Photo from "@/components/Photo";
import SectionHeading from "@/components/SectionHeading";
import SeasonBanner from "@/components/SeasonBanner";
import ServiceCard from "@/components/ServiceCard";
import PlantCard from "@/components/PlantCard";
import { PLANTS, SERVICES, SEASONS, ZONE, IMAGES, CONTACT } from "@/data/kb";

const PROCESS = [
  {
    step: "01",
    title: "Consult",
    body: "Tell us about your balcony, terrace or garden. We ask about light, water and how much time you actually have.",
  },
  {
    step: "02",
    title: "Design",
    body: "We pick plants that survive a Bundelkhand May and lay out a plan that fits your space and your budget.",
  },
  {
    step: "03",
    title: "Transform",
    body: "Our Mali team plants, pots and sets it up — and can keep it alive with doorstep maintenance visits.",
  },
];

export default function Home() {
  const featured = [...PLANTS]
    .sort((a, b) => b.may_rating - a.may_rating)
    .slice(0, 4);
  const nearby = ZONE.districts.length - 1;
  const bans = SEASONS.flatMap((s) =>
    s.bans.map((b) => ({ season: s.name, rule: b }))
  ).slice(0, 4);

  return (
    <div>
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="relative isolate overflow-hidden">
        <Photo
          src={IMAGES.hero.src}
          alt={IMAGES.hero.alt}
          priority
          sizes="100vw"
          className="absolute inset-0 h-full w-full"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-leaf-900/95 via-leaf-900/80 to-leaf-900/35"
        />
        <div className="relative mx-auto max-w-6xl px-4 py-24 md:py-36">
          <p className="text-xs font-bold tracking-[0.2em] text-leaf-200 uppercase">
            Jhansi · Bundelkhand (UP &amp; MP)
          </p>
          <h1 className="mt-5 max-w-2xl text-5xl leading-[1.05] text-white md:text-7xl">
            Nature, designed for your spaces.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-leaf-50">
            Landscaping, doorstep gardening, plant rentals and curated plant
            gifts — with care advice built for 42–47°C summers and frost-risk
            winters, not generic internet tips.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link
              href="/services"
              className="rounded-full bg-white px-7 py-3.5 font-bold text-leaf-900 shadow-lg transition hover:bg-leaf-50"
            >
              Book a service
            </Link>
            <Link
              href="/plant-doctor"
              className="rounded-full border-2 border-white/70 px-7 py-3.5 font-bold text-white transition hover:bg-white/10"
            >
              Ask the AI Plant Doctor
            </Link>
          </div>
          <SeasonBanner dark />
        </div>
      </section>

      {/* ── Trust strip ───────────────────────────────────────── */}
      <section className="border-b border-leaf-100 bg-white">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-8 sm:grid-cols-3">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 text-2xl">📍</span>
            <div>
              <p className="font-bold text-leaf-900">Jhansi + {nearby} nearby districts</p>
              <p className="text-sm text-muted">Service across Bundelkhand, UP &amp; MP</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <span className="mt-0.5 text-2xl">🌡️</span>
            <div>
              <p className="font-bold text-leaf-900">Climate-tuned plant advice</p>
              <p className="text-sm text-muted">Seasonal rules for our heat, monsoon and winter</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <span className="mt-0.5 text-2xl">🪴</span>
            <div>
              <p className="font-bold text-leaf-900">{SERVICES.length} services, real gardeners</p>
              <p className="text-sm text-muted">Not just plants shipped in a box</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Services ─────────────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-4 py-16 md:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading
            eyebrow="What we do"
            title="Our services"
            description="Our biggest promise — a real gardener at your door, not just plants in boxes."
          />
          <Link
            href="/services"
            className="text-sm font-bold text-leaf-700 underline-offset-4 hover:underline"
          >
            All service details →
          </Link>
        </div>
        <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s) => (
            <ServiceCard key={s.id} service={s} compact />
          ))}
        </div>
      </section>

      {/* ── Process ──────────────────────────────────────────── */}
      <section className="paper-grain border-y border-leaf-100 bg-leaf-50">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="How it works"
              title="Consult · Design · Transform"
              description="A simple, honest process — starting with what your space can actually support."
            />
            <div className="mt-8 space-y-5">
              {PROCESS.map((p) => (
                <div key={p.step} className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white font-bold text-leaf-700 shadow-sm">
                    {p.step}
                  </span>
                  <div>
                    <p className="font-bold text-leaf-900">{p.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{p.body}</p>
                  </div>
                </div>
              ))}
            </div>
            <Link
              href="/contact"
              className="mt-8 inline-block rounded-full bg-leaf-600 px-6 py-3 font-bold text-white hover:bg-leaf-700"
            >
              Start with a consultation
            </Link>
          </div>
          <div className="group relative">
            <Photo
              src={IMAGES.hero_strip.src}
              alt={IMAGES.hero_strip.alt}
              zoom
              className="h-80 w-full rounded-3xl shadow-xl md:h-[26rem]"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute -bottom-5 left-3 rounded-2xl bg-white px-5 py-4 shadow-lg lg:-left-6">
              <p className="eyebrow">Regional know-how</p>
              <p className="mt-1 text-sm font-bold text-leaf-900">
                Care rules that change with the month
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── AI Plant Doctor ──────────────────────────────────── */}
      <section className="bg-leaf-900">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 lg:grid-cols-2">
          <div className="group relative order-2 lg:order-1">
            <Photo
              src={IMAGES.blog_water.src}
              alt={IMAGES.blog_water.alt}
              zoom
              className="h-80 w-full rounded-3xl md:h-[24rem]"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute -bottom-5 right-3 rounded-2xl bg-clay-500 px-5 py-3 text-white shadow-lg lg:-right-6">
              <p className="text-xs font-bold uppercase tracking-widest">Free to try</p>
              <p className="text-sm font-bold">AI Plant Doctor</p>
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <SectionHeading
              eyebrow="Plant care, actually local"
              title="Sick plant? Ask the AI Plant Doctor."
              description="General plant knowledge filtered through Jhansi seasons. It knows our hard borewell water, our loo winds and which plants simply won't make it through May."
              light
            />
            <ul className="mt-7 space-y-3 text-sm text-leaf-100">
              <li className="flex gap-3">
                <span className="text-leaf-300">✓</span> Diagnosis that weighs heat,
                hard water and monsoon rot first
              </li>
              <li className="flex gap-3">
                <span className="text-leaf-300">✓</span> Honest warnings on
                plants that are hard here — and a service to help
              </li>
              <li className="flex gap-3">
                <span className="text-leaf-300">✓</span> Seasonal bans enforced:
                no repotting in May, no feeding in winter
              </li>
            </ul>
            <Link
              href="/plant-doctor"
              className="mt-8 inline-block rounded-full bg-white px-7 py-3.5 font-bold text-leaf-900 hover:bg-leaf-50"
            >
              Diagnose my plant
            </Link>
          </div>
        </div>
      </section>

      {/* ── Featured plants ──────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-4 py-16 md:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading
            eyebrow="From the shop"
            title="Hardiest picks for our climate"
            description="Ranked by May-survival in Bundelkhand heat — so you know what you're signing up for."
          />
          <Link
            href="/shop"
            className="text-sm font-bold text-leaf-700 underline-offset-4 hover:underline"
          >
            Browse all plants →
          </Link>
        </div>
        <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((p) => (
            <PlantCard key={p.id} plant={p} showNote={false} />
          ))}
        </div>
      </section>

      {/* ── Regional expertise ───────────────────────────────── */}
      <section className="border-y border-leaf-100 bg-clay-50">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Why Happypot"
              title="Generic plant advice fails here."
              description="Most care guides are written for temperate climates. In Jhansi, the same advice can kill a plant in a week — so we wrote our own rules."
            />
            <div className="mt-7 space-y-3">
              {bans.map((b) => (
                <div
                  key={`${b.season}-${b.rule}`}
                  className="flex items-start gap-3 rounded-xl bg-white px-4 py-3 shadow-sm"
                >
                  <span className="mt-0.5 font-bold text-clay-600">×</span>
                  <p className="text-sm text-ink">
                    <span className="font-bold capitalize">{b.season}: </span>
                    {b.rule.replace(/^no /i, "No ")}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-5 text-sm text-muted">
              These rules come straight from the knowledge base powering our AI
              assistant — ask it anything, any month of the year.
            </p>
          </div>
          <div className="group">
            <Photo
              src={IMAGES.service_kitchen.src}
              alt={IMAGES.service_kitchen.alt}
              zoom
              className="h-80 w-full rounded-3xl shadow-xl md:h-[26rem]"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      {/* ── Build My Space ───────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-4 py-16 md:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="group">
            <Photo
              src={IMAGES.gallery_terrace.src}
              alt={IMAGES.gallery_terrace.alt}
              zoom
              className="h-80 w-full rounded-3xl shadow-xl md:h-[24rem]"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <div>
            <p className="eyebrow">Coming soon</p>
            <h2 className="mt-3 text-3xl leading-tight text-leaf-900 md:text-4xl">
              Build My Space — see it before you buy it.
            </h2>
            <p className="mt-4 max-w-xl leading-relaxed text-muted">
              Scan your room or garden and preview real plants in your space
              with AR. Visualise your green space indoors or outdoors, then have
              our team install exactly what you chose.
            </p>
            <Link
              href="/contact"
              className="mt-7 inline-block rounded-full border-2 border-leaf-600 px-7 py-3 font-bold text-leaf-700 hover:bg-leaf-50"
            >
              Join the waitlist
            </Link>
          </div>
        </div>
      </section>

      {/* ── Final CTA ────────────────────────────────────────── */}
      <section className="bg-leaf-700">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 px-4 py-12">
          <div>
            <h2 className="text-2xl text-white md:text-3xl">
              Ready to green your space?
            </h2>
            <p className="mt-2 text-sm text-leaf-100">
              Calls are the fastest way to book a Mali visit.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={`tel:${CONTACT.phone.replace(/\s/g, "")}`}
              className="rounded-full bg-white px-6 py-3 font-bold text-leaf-900 hover:bg-leaf-50"
            >
              {CONTACT.phone}
            </a>
            <a
              href={`https://wa.me/${CONTACT.phone.replace(/\D/g, "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border-2 border-white/70 px-6 py-3 font-bold text-white hover:bg-white/10"
            >
              WhatsApp us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
