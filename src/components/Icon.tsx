import {
  BadgePercent,
  Building2,
  CalendarCheck,
  ClipboardCheck,
  Factory,
  Gauge,
  Gem,
  Hammer,
  Handshake,
  HardHat,
  House,
  HousePlug,
  IndianRupee,
  Landmark,
  Leaf,
  PlugZap,
  Ruler,
  ScanLine,
  ShieldCheck,
  Smartphone,
  Sofa,
  SolarPanel,
  Sun,
  UtilityPole,
  Wrench,
  Zap,
  type LucideProps,
} from "lucide-react";

const icons = {
  Building2,
  Home: House,
  Landmark,
  HardHat,
  Sofa,
  Hammer,
  ShieldCheck,
  CalendarCheck,
  Gem,
  Handshake,
  Sun,
  Factory,
  IndianRupee,
  BadgePercent,
  UtilityPole,
  Smartphone,
  Leaf,
  ScanLine,
  Ruler,
  ClipboardCheck,
  Wrench,
  PlugZap,
  Gauge,
  SolarPanel,
  Zap,
  HousePlug,
};

export type IconName = keyof typeof icons;

/** Icon names come from the admin panel, so an unknown name falls back instead of crashing. */
export function Icon({ name, ...props }: { name: IconName | (string & {}) } & LucideProps) {
  const Cmp = icons[name as IconName] ?? Building2;
  return <Cmp {...props} />;
}

type SocialProps = { className?: string };

export const Facebook = ({ className }: SocialProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
    <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.4H8v3h2.6V21h2.9Z" />
  </svg>
);

export const Instagram = ({ className }: SocialProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
  </svg>
);

export const Linkedin = ({ className }: SocialProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
    <path d="M6.5 8.8H3.6V20h2.9V8.8ZM5 4a1.7 1.7 0 1 0 0 3.4A1.7 1.7 0 0 0 5 4Zm15 9.6c0-3-1.6-4.9-4.2-4.9-1.4 0-2.4.8-2.8 1.5V8.8h-2.8V20h2.9v-5.6c0-1.5.3-2.9 2.1-2.9 1.8 0 1.9 1.7 1.9 3V20H20v-6.4Z" />
  </svg>
);

export const Youtube = ({ className }: SocialProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
    <path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8ZM10 15V9l5.2 3L10 15Z" />
  </svg>
);

export const Whatsapp = ({ className }: SocialProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
    <path d="M12 2a9.9 9.9 0 0 0-8.5 15l-1.4 5 5.1-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-3-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.2s1 2.6 1.1 2.7c.1.2 1.9 2.9 4.6 4 1.7.7 2.4.8 3.2.7.5-.1 1.5-.6 1.8-1.2.2-.6.2-1.1.1-1.2l-.5-.3Z" />
  </svg>
);
