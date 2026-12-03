import Link from "next/link";
import Photo from "@/components/Photo";
import SectionHeading from "@/components/SectionHeading";
import PlantCard from "@/components/PlantCard";
import { PLANTS, IMAGES } from "@/data/kb";

export const metadata = {
  title: "Shop plants — Happypot",
  description:
    "Curated indoor plants in ceramic and matki pots, rated for Bundelkhand heat. Jhansi delivery.",
};

export default function ShopPage() {
  return (
    <div>
      {/* Masthead */}
      <section className="relative isolate overflow-hidden">
        <Photo
          src={IMAGES.plant_statement.src}
          alt={IMAGES.plant_statement.alt}
          priority
          sizes="100vw"
          className="absolute inset-0 h-full w-full"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-leaf-900/90 to-leaf-900/55" />
        <div className="relative mx-auto max-w-6xl px-4 py-20 md:py-28">
          <p className="eyebrow text-leaf-200">The shop</p>
          <h1 className="mt-4 max-w-2xl text-4xl leading-tight text-white md:text-6xl">
            Plants, rated for our climate.
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-leaf-50">
            Every plant carries a May-hardiness rating and honest regional care
            notes — so you know what you&apos;re signing up for before you buy.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading
            eyebrow="Browse"
            title="Indoor plants & gifts"
            description="Prices are indicative for the matki and ceramic lines. Final catalog and checkout are on the way."
          />
          <Link
            href="/plant-doctor"
            className="text-sm font-bold text-leaf-700 underline-offset-4 hover:underline"
          >
            Not sure? Ask the Plant Doctor →
          </Link>
        </div>

        <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PLANTS.map((p) => (
            <PlantCard key={p.id} plant={p} />
          ))}
        </div>

        <div className="mt-12 rounded-3xl bg-clay-50 p-8 md:p-10">
          <div className="grid items-center gap-8 md:grid-cols-2">
            <div>
              <p className="eyebrow">Our promise</p>
              <h2 className="mt-3 text-2xl text-leaf-900 md:text-3xl">
                We&apos;d rather warn you than sell you the wrong plant.
              </h2>
              <p className="mt-3 leading-relaxed text-muted">
                Plants rated two stars are genuinely hard in Jhansi&apos;s dry
                heat. We mark them clearly and point you to a Mali visit or
                consultation instead of pretending they&apos;re easy.
              </p>
              <Link
                href="/services"
                className="mt-6 inline-block rounded-full bg-leaf-700 px-6 py-3 font-bold text-white hover:bg-leaf-800"
              >
                See maintenance services
              </Link>
            </div>
            <div className="group">
              <Photo
                src={IMAGES.blog_water.src}
                alt={IMAGES.blog_water.alt}
                zoom
                className="h-64 w-full rounded-2xl shadow-md"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>

        <p className="mt-8 text-xs text-muted">
          Photography is illustrative preview imagery. Product photos and final
          pricing will be supplied by Happypot before launch.
        </p>
      </section>
    </div>
  );
}
