import Link from "next/link";
import Photo from "@/components/Photo";
import SectionHeading from "@/components/SectionHeading";
import { CONTACT, ZONE, IMAGES } from "@/data/kb";

export const metadata = {
  title: "Contact — Happypot",
  description:
    "Book a service, order plants, or join the Build My Space AR waitlist. Jhansi, Uttar Pradesh.",
};

export default function ContactPage() {
  const wa = CONTACT.phone.replace(/\D/g, "");
  return (
    <div>
      <section className="relative isolate overflow-hidden">
        <Photo
          src={IMAGES.contact.src}
          alt={IMAGES.contact.alt}
          priority
          sizes="100vw"
          className="absolute inset-0 h-full w-full"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-leaf-900/80" />
        <div className="relative mx-auto max-w-6xl px-4 py-20 md:py-28">
          <p className="eyebrow text-leaf-200">Get in touch</p>
          <h1 className="mt-4 text-4xl leading-tight text-white md:text-6xl">
            Let&apos;s talk about your space.
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-leaf-50">
            Phone and WhatsApp are the fastest ways to book a Mali visit.
            Everything else, we&apos;re happy to answer by email.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <a
            href={`tel:${CONTACT.phone.replace(/\s/g, "")}`}
            className="group card-surface p-6 transition hover:-translate-y-1 hover:shadow-lg"
          >
            <p className="text-2xl">📞</p>
            <p className="mt-3 font-bold text-leaf-900">Call us</p>
            <p className="mt-1 text-sm text-muted">{CONTACT.phone}</p>
            <p className="mt-4 text-sm font-bold text-leaf-700 group-hover:underline">
              Call now →
            </p>
          </a>
          <a
            href={`https://wa.me/${wa}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group card-surface p-6 transition hover:-translate-y-1 hover:shadow-lg"
          >
            <p className="text-2xl">💬</p>
            <p className="mt-3 font-bold text-leaf-900">WhatsApp</p>
            <p className="mt-1 text-sm text-muted">Send a photo of your space</p>
            <p className="mt-4 text-sm font-bold text-leaf-700 group-hover:underline">
              Open chat →
            </p>
          </a>
          <a
            href={`mailto:${CONTACT.email}`}
            className="group card-surface p-6 transition hover:-translate-y-1 hover:shadow-lg"
          >
            <p className="text-2xl">✉️</p>
            <p className="mt-3 font-bold text-leaf-900">Email</p>
            <p className="mt-1 text-sm break-all text-muted">{CONTACT.email}</p>
            <p className="mt-4 text-sm font-bold text-leaf-700 group-hover:underline">
              Write to us →
            </p>
          </a>
          <div className="card-surface p-6">
            <p className="text-2xl">📍</p>
            <p className="mt-3 font-bold text-leaf-900">Visit</p>
            <p className="mt-1 text-sm text-muted">{CONTACT.address}</p>
          </div>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Service area"
              title="Where we work"
              description="On-site services across Jhansi and adjacent districts. Plant delivery is available online across Uttar Pradesh and Madhya Pradesh."
            />
            <div className="mt-6 flex flex-wrap gap-2">
              {ZONE.districts.map((d) => (
                <span
                  key={d}
                  className="rounded-full bg-leaf-50 px-4 py-2 text-sm font-semibold text-leaf-800 capitalize"
                >
                  {d}
                </span>
              ))}
            </div>
            <div className="mt-6 rounded-2xl bg-white p-5 ring-1 ring-leaf-100">
              <p className="text-sm font-bold text-leaf-900">Climate we plan for</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {ZONE.climate.summer_high_c} summers · {ZONE.climate.rainfall_mm_annual}{" "}
                rainfall · {ZONE.climate.winter_low_c} winters ·{" "}
                {ZONE.climate.water}
              </p>
            </div>
          </div>
          <div className="group">
            <Photo
              src={IMAGES.service_landscape.src}
              alt={IMAGES.service_landscape.alt}
              zoom
              className="h-80 w-full rounded-3xl shadow-lg md:h-full md:min-h-[22rem]"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>

        <div className="mt-12 rounded-3xl bg-leaf-900 p-8 md:p-10">
          <p className="eyebrow text-leaf-300">Coming soon · Build My Space</p>
          <h2 className="mt-3 text-2xl text-white md:text-3xl">
            Want AR previews of plants in your own rooms?
          </h2>
          <p className="mt-3 max-w-2xl leading-relaxed text-leaf-200">
            Email us with the subject &ldquo;Build My Space waitlist&rdquo; and
            your phone model — you&apos;ll be first in when the mobile app beta
            opens.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={`mailto:${CONTACT.email}?subject=Build%20My%20Space%20waitlist`}
              className="rounded-full bg-white px-6 py-3 font-bold text-leaf-900 hover:bg-leaf-50"
            >
              Join the waitlist
            </a>
            <Link
              href="/services"
              className="rounded-full border-2 border-white/70 px-6 py-3 font-bold text-white hover:bg-white/10"
            >
              See current services
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
