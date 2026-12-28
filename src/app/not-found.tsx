import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[80vh] items-center justify-center bg-ink px-5 pt-24 text-center">
      <div>
        <p className="font-display text-[9rem] leading-none text-accent-gradient">404</p>
        <h1 className="mt-4 font-display text-4xl text-white">This address doesn&apos;t exist… yet.</h1>
        <p className="mt-3 text-white/60">The page you&apos;re looking for has moved or was never built.</p>
        <Link
          href="/"
          className="mt-8 inline-block rounded-full bg-accent px-8 py-4 font-semibold text-white transition hover:bg-accent-light"
        >
          Back to home
        </Link>
      </div>
    </section>
  );
}
