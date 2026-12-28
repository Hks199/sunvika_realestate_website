import { solarFlow } from "@/lib/solar";
import { Icon } from "../Icon";
import { Reveal } from "../Reveal";

/** Sun → panels → inverter → building → grid, with energy flowing between nodes. */
export function EnergyFlow() {
  return (
    <ol className="relative grid gap-y-10 lg:grid-cols-5 lg:gap-y-0">
      {solarFlow.map((n, i) => (
        <Reveal
          as="li"
          key={n.title}
          variant="up"
          delay={i * 140}
          className="relative flex items-center gap-5 lg:flex-col lg:text-center"
        >
          {/* Connector to the next node */}
          {i < solarFlow.length - 1 && (
            <>
              <span aria-hidden className="flow-line absolute left-[calc(50%+3rem)] right-[calc(-50%+3rem)] top-12 hidden h-[3px] rounded-full lg:block" />
              <span aria-hidden className="flow-line-v absolute left-12 top-[6.25rem] h-[calc(100%-4rem)] w-[3px] -translate-x-1/2 rounded-full lg:hidden" />
            </>
          )}
          <span
            className="flow-node relative grid h-24 w-24 shrink-0 place-items-center rounded-full border border-white/15 bg-ink-2 text-accent"
            style={{ "--i": i } as React.CSSProperties}
          >
            <span className="absolute inset-2 rounded-full bg-gradient-to-br from-white/10 to-transparent" />
            <Icon name={n.icon} className="relative h-10 w-10" strokeWidth={1.4} />
            <span className="absolute -right-1 -top-1 grid h-7 w-7 place-items-center rounded-full bg-accent font-display text-xs font-bold text-white">
              {i + 1}
            </span>
          </span>
          <div className="lg:mt-6 lg:px-3 lg:pb-0">
            <h3 className="font-display text-xl text-white">{n.title}</h3>
            <p className="mt-1 text-sm text-white/55">{n.text}</p>
          </div>
        </Reveal>
      ))}
    </ol>
  );
}
