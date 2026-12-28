import { Reveal } from "./Reveal";

export function SectionHeading({
  eyebrow,
  title,
  text,
  align = "left",
  light = false,
}: {
  eyebrow: string;
  title: React.ReactNode;
  text?: string;
  align?: "left" | "center";
  light?: boolean;
}) {
  const center = align === "center";
  return (
    <Reveal variant="blur" className={`max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      <span className={`eyebrow ${light ? "eyebrow-light" : ""}`}>{eyebrow}</span>
      <h2
        className={`mt-4 font-display text-4xl leading-[1.12] md:text-5xl ${light ? "text-white" : "text-navy"}`}
      >
        {title}
      </h2>
      {text && (
        <p className={`mt-5 text-lg leading-relaxed ${light ? "text-white/65" : "text-stone"}`}>{text}</p>
      )}
    </Reveal>
  );
}
