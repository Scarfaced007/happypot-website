import Link from "next/link";
import Photo from "@/components/Photo";
import SectionHeading from "@/components/SectionHeading";
import { POSTS } from "@/data/posts";
import { IMAGES } from "@/data/kb";

export const metadata = {
  title: "Journal — Happypot",
  description:
    "Plant care guides written for Jhansi and Bundelkhand's heat, monsoon and hard water.",
};

export default function BlogPage() {
  return (
    <div>
      <section className="relative isolate overflow-hidden">
        <Photo
          src={IMAGES.blog_monsoon.src}
          alt={IMAGES.blog_monsoon.alt}
          priority
          sizes="100vw"
          className="absolute inset-0 h-full w-full"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-leaf-900/80" />
        <div className="relative mx-auto max-w-6xl px-4 py-20 md:py-28">
          <p className="eyebrow text-leaf-200">The journal</p>
          <h1 className="mt-4 text-4xl leading-tight text-white md:text-6xl">
            Care notes for our climate
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-leaf-50">
            Short, practical guides grounded in Bundelkhand seasons — not
            generic temperate-zone advice.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <SectionHeading
          eyebrow="Latest"
          title="From the Happypot team"
          description="Each guide follows the same rules that power our AI Plant Doctor."
        />
        <div className="mt-9 grid gap-6 md:grid-cols-3">
          {POSTS.map((p) => {
            const img = IMAGES[p.imageSlot] ?? IMAGES.hero;
            return (
              <Link
                key={p.slug}
                href={`/blog/${p.slug}`}
                className="group card-surface flex flex-col overflow-hidden transition hover:-translate-y-1 hover:shadow-lg"
              >
                <Photo
                  src={img.src}
                  alt={img.alt}
                  zoom
                  className="h-52 w-full"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-bold tracking-widest text-clay-600 uppercase">
                    {p.readMinutes} min read
                  </p>
                  <h2 className="mt-2 text-xl leading-snug text-leaf-900">
                    {p.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {p.excerpt}
                  </p>
                  <p className="mt-auto pt-5 text-sm font-bold text-leaf-700">
                    Read the guide →
                  </p>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="mt-12 rounded-3xl bg-leaf-900 p-8 text-center md:p-10">
          <h2 className="text-2xl text-white">Have a specific problem?</h2>
          <p className="mx-auto mt-2 max-w-xl text-leaf-200">
            The AI Plant Doctor answers with your month, your water and your
            plant in mind.
          </p>
          <Link
            href="/plant-doctor"
            className="mt-6 inline-block rounded-full bg-white px-7 py-3 font-bold text-leaf-900 hover:bg-leaf-50"
          >
            Ask the Plant Doctor
          </Link>
        </div>
      </section>
    </div>
  );
}
