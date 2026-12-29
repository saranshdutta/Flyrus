import { Plane } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { ButtonLink } from "@/components/ui/button-link";
import { site, type FlightRoute } from "@/config/site";

/** Paper boarding pass. The stub tears away a little on hover or focus. */
export function BoardingPass({ route }: { route: FlightRoute }) {
  const { passTitle, details, stubLabel, action } = site.services.flights;
  return (
    <article className="pass text-ink">
      <div className="pass-main bg-white">
        <div className="flex h-14 items-center justify-between gap-4 bg-brand px-5 text-white sm:px-7">
          <Logo className="h-7 w-auto" />
          <h3 className="font-display text-xl font-bold tracking-[-0.02em]">
            {route.title}
          </h3>
        </div>

        <div className="px-5 pt-6 pb-7 sm:px-7">
          <div className="grid grid-cols-[auto_1fr_auto] items-start gap-x-4">
            <Airport {...route.from} />
            <div
              aria-hidden="true"
              className="mt-0.5 flex items-center text-flame"
            >
              <span className="h-0 flex-1 border-t-2 border-dashed border-current" />
              <Plane size={28} className="mx-2 rotate-45 fill-current" />
              <span className="h-0 flex-1 border-t-2 border-dashed border-current" />
            </div>
            <Airport {...route.to} end />
          </div>

          <dl className="mt-6 grid grid-cols-2 gap-4 border-y border-ink/15 py-4">
            {details.map((detail) => (
              <div key={detail.label}>
                <dt className="text-sm text-deep/80">{detail.label}</dt>
                <dd className="mt-0.5 font-semibold">{detail.value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 leading-relaxed text-deep/90">{route.text}</p>
        </div>
      </div>

      <div className="pass-stub bg-white">
        <p className="flex h-14 items-center bg-brand px-5 font-medium text-white">
          {passTitle}
        </p>
        <div className="flex flex-1 flex-col gap-5 p-5">
          <p>
            <span className="block text-sm text-deep/80">{stubLabel}</span>
            <span className="mt-0.5 block font-semibold">{site.priceNote}</span>
          </p>
          <Barcode />
          <ButtonLink
            href={action.href}
            className="mt-auto w-full px-3 hover:bg-brand hover:text-white focus-visible:outline-brand"
          >
            {action.label}
          </ButtonLink>
        </div>
      </div>
    </article>
  );
}

function Airport({
  code,
  place,
  end = false,
}: {
  code: string;
  place: string;
  end?: boolean;
}) {
  return (
    <p className={end ? "text-right" : undefined}>
      <span className="block font-display text-[clamp(2.5rem,11vw,3.25rem)] leading-[0.9] font-bold tracking-[-0.03em]">
        {code}
      </span>
      <span className="mt-1.5 block font-medium">{place}</span>
    </p>
  );
}

// Decoration only: bar widths and gaps, repeated. It does not scan.
const bars = [3, 1, 1, 2, 1, 3, 2, 1, 1, 1, 3, 2, 1, 2, 1, 1, 2, 3, 1, 1, 3, 1, 2, 2];

function Barcode() {
  const total = bars.reduce((sum, width) => sum + width + 1.5, 0);
  const starts = bars.map((_, i) =>
    bars.slice(0, i).reduce((sum, width) => sum + width + 1.5, 0),
  );
  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${total} 40`}
      preserveAspectRatio="none"
      className="h-14 w-full max-w-56"
      fill="#030B2E"
    >
      {bars.map((width, i) => (
        <rect key={i} x={starts[i]} width={width} height="40" />
      ))}
    </svg>
  );
}
