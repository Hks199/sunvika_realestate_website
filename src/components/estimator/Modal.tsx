"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { X } from "lucide-react";

/**
 * Native <dialog>: focus is kept inside, Escape closes it and the page behind is inert.
 * Opens with a rise-and-scale animation; clicking the dimmed backdrop closes it.
 */
export function Modal({
  open,
  onClose,
  title,
  subtitle,
  wide = false,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  wide?: boolean;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      d.showModal();
      document.body.style.overflow = "hidden";
    }
    if (!open && d.open) d.close();
    return () => {
      document.body.style.overflow = "";
      // Runs when the open state changes, on unmount, and when Next.js hides this page after a
      // navigation (the page stays mounted, invisible). A modal <dialog> still open at that point
      // would leave every other page unclickable, so it is always closed here.
      if (d.open) d.close();
    };
  }, [open]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onCancel={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
      aria-labelledby="modal-title"
      className={`animate-modal m-auto max-h-[92vh] w-[calc(100%-1.5rem)] overflow-hidden rounded-[2rem] bg-white p-0 shadow-2xl backdrop:bg-ink/70 backdrop:backdrop-blur-sm open:flex open:flex-col ${
        wide ? "max-w-6xl" : "max-w-lg"
      }`}
    >
      {open && (
        <>
          <div className="relative shrink-0 overflow-hidden bg-gradient-to-br from-ink via-navy to-ink-3 px-6 py-6 text-white md:px-8">
            <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-accent/30 blur-3xl" />
            <h2 id="modal-title" className="relative pr-10 font-display text-2xl font-bold">
              {title}
            </h2>
            {subtitle && <p className="relative mt-1 text-sm text-white/70">{subtitle}</p>}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-white/10 transition hover:rotate-90 hover:bg-white/20"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto">{children}</div>
        </>
      )}
    </dialog>
  );
}
