import Image from "next/image";
import { BrandMark } from "./Brand";
import { IntroClock } from "./IntroClock";

/**
 * Brand intro shown on the first full page load: the two halves of the
 * Sunvika mark slide together, the wordmark wipes in, then the panel lifts.
 * It is pure CSS, so it also lifts without JavaScript. Client-side
 * navigations keep the layout mounted, so it never replays while browsing.
 */
export function Preloader() {
  return (
    <>
      <div
        className="preloader fixed inset-0 z-[100] flex flex-col items-center justify-center gap-8 bg-ink"
        aria-hidden
      >
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[30rem] w-[30rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/15 blur-3xl" />
        <BrandMark
          light
          className="relative h-24 w-auto overflow-visible md:h-28"
          topClassName="preloader-top"
          bottomClassName="preloader-bottom"
        />
        <div className="preloader-word relative aspect-[1518/331] h-12 md:h-14">
          <Image src="/brand/wordmark-white.png" alt="" fill sizes="260px" preload className="object-contain" />
        </div>
        <div className="h-px w-48 overflow-hidden bg-white/10">
          <div className="preloader-bar h-full w-full bg-gradient-to-r from-accent to-white" />
        </div>
      </div>
      <IntroClock />
    </>
  );
}
