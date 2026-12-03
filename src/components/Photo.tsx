import Image from "next/image";

type PhotoProps = {
  src: string;
  alt: string;
  /** Classes for the framing div — always set a height/aspect here. */
  className?: string;
  sizes?: string;
  priority?: boolean;
  /** Adds a slow zoom on hover of the nearest `group` ancestor. */
  zoom?: boolean;
  /** Dark gradient overlay for text-on-photo layouts. */
  overlay?: boolean;
};

export default function Photo({
  src,
  alt,
  className = "",
  sizes = "(max-width: 768px) 100vw, 50vw",
  priority = false,
  zoom = false,
  overlay = false,
}: PhotoProps) {
  const positioned = /\b(absolute|fixed|relative|sticky)\b/.test(className);
  return (
    <div
      className={`${positioned ? "" : "relative"} overflow-hidden bg-leaf-100 ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className={`object-cover ${zoom ? "transition-transform duration-700 ease-out group-hover:scale-[1.06]" : ""}`}
      />
      {overlay && (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-leaf-900/70 via-leaf-900/10 to-transparent"
        />
      )}
    </div>
  );
}
