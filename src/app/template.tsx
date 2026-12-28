// Re-mounts on every navigation, so each page gets an entrance transition:
// a brand-coloured panel wipes away while the content fades up.
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div
        aria-hidden
        className="page-wipe pointer-events-none fixed inset-0 z-[70] bg-gradient-to-b from-navy to-ink"
      />
      <div className="page-transition">{children}</div>
    </>
  );
}
