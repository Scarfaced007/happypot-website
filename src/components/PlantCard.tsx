import Link from "next/link";
import Photo from "@/components/Photo";
import type { Plant } from "@/data/kb";
import { PLANT_IMAGES, PRICE_HINT } from "@/data/kb";

function Rating({ n }: { n: number }) {
  return (
    <span
      className="inline-flex items-center gap-0.5 rounded-full bg-white/95 px-2.5 py-1 text-xs font-bold text-leaf-700 shadow-sm"
      title={`${n} out of 5 for surviving a Bundelkhand May`}
    >
      <span className="text-clay-500">{"★".repeat(n)}</span>
      <span className="text-leaf-200">{"★".repeat(5 - n)}</span>
    </span>
  );
}

export default function PlantCard({
  plant,
  showNote = true,
}: {
  plant: Plant;
  showNote?: boolean;
}) {
  const image = PLANT_IMAGES[plant.id];
  const price = PRICE_HINT[plant.id] ?? "See store";

  return (
    <Link
      href={`/shop/${plant.id}`}
      className="group card-surface flex flex-col overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-lg"
    >
      <div className="relative">
        <Photo
          src={image.src}
          alt={image.alt}
          zoom
          className="h-56 w-full"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />
        <div className="absolute top-3 left-3">
          <Rating n={plant.may_rating} />
        </div>
        {plant.may_rating <= 2 && (
          <div className="absolute right-3 bottom-3 rounded-full bg-clay-600 px-2.5 py-1 text-xs font-bold text-white shadow">
            Needs extra care
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-lg leading-snug font-semibold text-leaf-900 capitalize">
          {plant.names[0]}
        </p>
        <p className="mt-1 text-xs text-muted">May-hardiness {"★".repeat(plant.may_rating)}{"☆".repeat(5 - plant.may_rating)}</p>
        {showNote && (
          <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted">
            {plant.regional_notes}
          </p>
        )}
        <div className="mt-auto flex items-center justify-between pt-4">
          <p className="text-lg font-bold text-clay-600">{price}</p>
          <span className="text-sm font-bold text-leaf-700 group-hover:text-leaf-600">
            View care →
          </span>
        </div>
      </div>
    </Link>
  );
}
