type Props = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  light?: boolean;
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  light = false,
}: Props) {
  const center = align === "center";
  return (
    <div className={center ? "text-center" : ""}>
      {eyebrow && (
        <p className={`eyebrow ${light ? "text-leaf-200" : ""}`}>{eyebrow}</p>
      )}
      <h2
        className={`mt-3 text-3xl leading-tight md:text-4xl ${light ? "text-white" : "text-leaf-900"}`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-3 max-w-2xl text-base leading-relaxed ${center ? "mx-auto" : ""} ${light ? "text-leaf-100" : "text-muted"}`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
