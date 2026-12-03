import Link from "next/link";
import { notFound } from "next/navigation";
import Photo from "@/components/Photo";
import PlantCard from "@/components/PlantCard";
import {
  PLANTS,
  PLANT_IMAGES,
  PRICE_HINT,
  SERVICE_CTA,
  SEASONS,
} from "@/data/kb";

type Params = { params: Promise<{ id: string }> };

// Static params are known at build time; allow a blocking route so navigation
// is instant instead of streaming a shell (Next.js instant-shell-url-data).
export const instant = false;

export function generateStaticParams() {
  return PLANTS.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: Params) {
  const { id } = await params;
  const p = PLANTS.find((x) => x.id === id);
  return {
    title: p ? `${p.names[0]} care — Happypot` : "Plant — Happypot",
    description: p?.regional_notes,
  };
}

export default async function PlantDetailPage({ params }: Params) {
  const { id } = await params;
  const plant = PLANTS.find((x) => x.id === id);
  if (!plant) notFound();

  const image = PLANT_IMAGES[plant.id];
  const related = PLANTS.filter(
    (p) => p.id !== plant.id && Math.abs(p.may_rating - plant.may_rating) <= 1
  ).slice(0, 3);

  const seasonal = [
    { name: "Summer (Apr–Jun)", text: plant.summer, season: SEASONS.find((s) => s.name === "summer") },
    { name: "Monsoon (Jul–Sep)", text: plant.monsoon, season: SEASONS.find((s) => s.name === "monsoon") },
    { name: "Post-monsoon (Oct–Nov)", text: "Best repotting window of the year. Resume light feeding and inspect for pests before plants come fully indoors.", season: SEASONS.find((s) => s.name === "post-monsoon") },
    { name: "Winter (Dec–Mar)", text: plant.winter, season: SEASONS.find((s) => s.name === "winter") },
  ];

  return (
    <div>
      {/* Product hero */}
      <section className="mx-auto max-w-6xl px-4 py-12">
        <Link href="/shop" className="text-sm font-bold text-leaf-700">
          ← Back to shop
        </Link>
        <div className="mt-6 grid items-center gap-10 lg:grid-cols-2">
          <div className="group">
            <Photo
              src={image.src}
              alt={image.alt}
              priority
              className="h-96 w-full rounded-3xl shadow-xl md:h-[30rem]"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <div>
            <p className="eyebrow">Plant care card</p>
            <h1 className="mt-3 text-4xl leading-tight text-leaf-900 capitalize md:text-5xl">
              {plant.names[0]}
            </h1>
            <p className="mt-2 text-sm text-muted">
              Also known as: {plant.names.slice(1).join(", ") || "—"}
            </p>
            <div className="mt-5 flex flex-wrap gap-2 text-sm font-bold">
              <span className="rounded-full bg-leaf-50 px-4 py-2 text-leaf-700">
                May-hardiness {"★".repeat(plant.may_rating)}{"☆".repeat(5 - plant.may_rating)}
              </span>
              <span className="rounded-full bg-clay-50 px-4 py-2 text-clay-700">
                {PRICE_HINT[plant.id] ?? "See store"}
              </span>
            </div>
            <p className="mt-6 leading-relaxed text-ink">{plant.regional_notes}</p>
            <p className="mt-3 text-sm text-muted">
              <span className="font-bold text-leaf-900">Light: </span>
              {plant.light}
            </p>
            {plant.may_rating <= 2 && (
              <p className="mt-4 rounded-xl bg-clay-50 px-4 py-3 text-sm font-semibold text-clay-700">
                ⚠️ Honest note: this one is hard to keep alive in a Bundelkhand
                summer. We recommend expert help rather than a casual purchase.
              </p>
            )}
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="rounded-full bg-leaf-700 px-6 py-3 font-bold text-white hover:bg-leaf-800"
              >
                Order this plant
              </Link>
              <Link
                href="/plant-doctor"
                className="rounded-full border-2 border-leaf-700 px-6 py-3 font-bold text-leaf-700 hover:bg-leaf-50"
              >
                Ask about its care
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Seasonal care */}
      <section className="border-y border-leaf-100 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <p className="eyebrow">Year-round care</p>
          <h2 className="mt-3 text-3xl text-leaf-900">
            What changes with the season
          </h2>
          <p className="mt-3 max-w-2xl text-muted">
            Generic schedules fail here. These rules are tuned for Jhansi and
            the surrounding Bundelkhand districts.
          </p>
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {seasonal.map((s) => (
              <div key={s.name} className="card-surface p-6">
                <p className="font-bold text-leaf-900">{s.name}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
                {s.season && s.season.bans.length > 0 && (
                  <p className="mt-3 text-xs font-semibold text-clay-700">
                    Bans: {s.season.bans.join(" · ")}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Escalation */}
      {plant.escalate_to_service && (
        <section className="bg-leaf-900">
          <div className="mx-auto max-w-6xl px-4 py-12 text-center">
            <h2 className="text-2xl text-white md:text-3xl">
              Want a hand keeping it thriving?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-leaf-200">
              {plant.escalation_reason}
            </p>
            <Link
              href="/services"
              className="mt-6 inline-block rounded-full bg-white px-7 py-3 font-bold text-leaf-900 hover:bg-leaf-50"
            >
              {SERVICE_CTA.mali_on_door}
            </Link>
          </div>
        </section>
      )}

      {/* Related */}
      {related.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 py-14">
          <p className="eyebrow">Similar hardiness</p>
          <h2 className="mt-3 text-2xl text-leaf-900">You might also like</h2>
          <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <PlantCard key={p.id} plant={p} showNote={false} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
