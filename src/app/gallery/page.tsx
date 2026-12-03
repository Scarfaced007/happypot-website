import Link from "next/link";
import Photo from "@/components/Photo";
import SectionHeading from "@/components/SectionHeading";
import { IMAGES } from "@/data/kb";

export const metadata = {
  title: "Gallery — Happypot",
  description: "Green spaces, planting and styling inspiration from Happypot, Jhansi.",
};

const ITEMS = [
  { slot: "gallery_terrace", title: "Terrace gardens", note: "Layered planting for rooftops" },
  { slot: "gallery_balcony", title: "Balcony green walls", note: "Small spaces, dense greenery" },
  { slot: "gallery_office", title: "Workplace greenery", note: "Plant rental & interiors" },
  { slot: "gallery_hamper", title: "Plant gifts", note: "Ceramic pots & curated arrangements" },
  { slot: "gallery_beds", title: "Kitchen gardens", note: "Edible beds on the terrace" },
  { slot: "gallery_event", title: "Event greenery", note: "Styling for occasions" },
  { slot: "service_landscape", title: "Landscape design", note: "Paths, hedges & structure" },
  { slot: "service_mali", title: "Mali at work", note: "Doorstep planting & care" },
  { slot: "service_kitchen", title: "Growing beds", note: "Vegetables, season by season" },
];

export default function GalleryPage() {
  return (
    <div>
      <section className="relative isolate overflow-hidden">
        <Photo
          src={IMAGES.gallery_terrace.src}
          alt={IMAGES.gallery_terrace.alt}
          priority
          sizes="100vw"
          className="absolute inset-0 h-full w-full"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-leaf-900/80" />
        <div className="relative mx-auto max-w-6xl px-4 py-20 md:py-28">
          <p className="eyebrow text-leaf-200">Spaces &amp; inspiration</p>
          <h1 className="mt-4 text-4xl leading-tight text-white md:text-6xl">
            Gallery
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-leaf-50">
            A look at the kinds of green spaces we design, plant and maintain
            across Jhansi and Bundelkhand.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <SectionHeading
          eyebrow="Preview imagery"
          title="Green spaces, indoors and out"
          description="Illustrative photography for the site preview. Happypot's own before/after project photos will replace these before launch — those are the images that really sell landscaping work."
        />
        <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {ITEMS.map((item, i) => {
            const img = IMAGES[item.slot] ?? IMAGES.hero;
            return (
              <figure
                key={item.slot}
                className="group card-surface overflow-hidden"
              >
                <Photo
                  src={img.src}
                  alt={img.alt}
                  zoom
                  priority={i < 3}
                  className={`w-full ${i % 5 === 0 ? "h-64" : "h-56"}`}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <figcaption className="p-5">
                  <p className="font-bold text-leaf-900">{item.title}</p>
                  <p className="mt-1 text-sm text-muted">{item.note}</p>
                </figcaption>
              </figure>
            );
          })}
        </div>

        <div className="mt-12 rounded-3xl bg-clay-50 p-8 text-center md:p-10">
          <h2 className="text-2xl text-leaf-900">Have a space in mind?</h2>
          <p className="mx-auto mt-2 max-w-xl text-muted">
            Send us a photo. A 15-minute consultation is the fastest way to
            find out what will actually grow there.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/contact"
              className="rounded-full bg-leaf-700 px-6 py-3 font-bold text-white hover:bg-leaf-800"
            >
              Contact us
            </Link>
            <Link
              href="/credits"
              className="rounded-full border-2 border-leaf-700 px-6 py-3 font-bold text-leaf-700 hover:bg-white"
            >
              Photo credits
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
