import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { WordReveal, type WordPart } from "./WordReveal";
import { Parallax } from "./Motion";
import { BrandMark } from "./Brand";

export function PageHero({
  title,
  eyebrow,
  text,
  image,
  crumb,
}: {
  title: WordPart[];
  eyebrow: string;
  text?: string;
  image: string;
  crumb: string;
}) {
  return (
    <section className="relative flex min-h-[68vh] items-end overflow-hidden bg-ink pb-20 pt-40">
      <Parallax speed={0.3} className="absolute inset-[-12%_0]">
        <Image
          src={image}
          alt=""
          fill
          loading="eager"
          fetchPriority="high"
          sizes="100vw"
          className="animate-slow-zoom object-cover opacity-50"
        />
      </Parallax>
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-navy/30" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/80 to-transparent" />
      <BrandMark
        light
        className="animate-float pointer-events-none absolute -right-10 bottom-10 hidden w-80 opacity-[0.08] md:block [--r:-6deg]"
      />

      <div className="relative mx-auto w-full max-w-7xl px-5 lg:px-8">
        <nav className="animate-fade-up flex items-center gap-2 text-sm text-white/60" aria-label="Breadcrumb">
          <Link href="/" className="link-underline hover:text-accent">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-accent">{crumb}</span>
        </nav>
        <span className="eyebrow eyebrow-light animate-fade-up mt-8 [--d:100ms]">{eyebrow}</span>
        <h1 className="mt-4 max-w-4xl font-display text-5xl leading-[1.08] text-white md:text-7xl">
          <WordReveal parts={title} baseDelay={150} />
        </h1>
        {text && <p className="animate-fade-up mt-6 max-w-2xl text-lg text-white/70 [--d:550ms]">{text}</p>}
      </div>
      <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-accent via-accent-light to-navy" />
    </section>
  );
}
