import Link from "next/link";
import Photo from "@/components/Photo";
import type { Service } from "@/data/kb";
import { SERVICE_META, SERVICE_IMAGES } from "@/data/kb";

export default function ServiceCard({
  service,
  compact = false,
}: {
  service: Service;
  compact?: boolean;
}) {
  const meta = SERVICE_META[service.id];
  const image = SERVICE_IMAGES[service.id];
  if (!meta) return null;

  return (
    <Link
      href="/services"
      className="group card-surface flex flex-col overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-lg"
    >
      <Photo
        src={image.src}
        alt={image.alt}
        zoom
        className={`w-full ${compact ? "h-44" : "h-52"}`}
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
      />
      <div className="flex flex-1 flex-col p-5">
        <p className="text-lg leading-snug font-semibold text-leaf-900">
          {meta.name}
        </p>
        <p className="mt-1 text-sm text-muted">{meta.tagline}</p>
        <div className="mt-4 flex flex-wrap items-center gap-2 text-xs font-semibold">
          <span className="rounded-full bg-clay-50 px-3 py-1 text-clay-700">
            {meta.price}
          </span>
          <span className="rounded-full bg-leaf-50 px-3 py-1 text-leaf-700">
            {meta.duration}
          </span>
        </div>
        {!compact && (
          <ul className="mt-4 space-y-1 text-sm text-muted">
            {service.triggers.slice(0, 2).map((t) => (
              <li key={t} className="flex gap-2">
                <span className="text-leaf-500">•</span>
                <span className="capitalize">{t}</span>
              </li>
            ))}
          </ul>
        )}
        <p className="mt-auto pt-4 text-sm font-bold text-leaf-700 group-hover:text-leaf-600">
          {service.cta} →
        </p>
      </div>
    </Link>
  );
}
