import { LOGO_PATHS, LOGO_SIZE } from "./logo-paths";

interface LogoProps {
  /** "wordmark" is the name and plane; "full" adds "TICKET BOOKING & FOREX". */
  variant?: "wordmark" | "full";
  className?: string;
}

/** Static logo. Served as one cached SVG file, so repeats cost nothing. */
export function Logo({ variant = "wordmark", className }: LogoProps) {
  const { width, height } = LOGO_SIZE[variant];
  return (
    // An SVG gains nothing from the image optimiser.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/brand/flyrus-${variant}.svg`}
      alt="FlyRus"
      width={width}
      height={height}
      className={className}
    />
  );
}

/** Hero logo: inline so the plane can fly in along its trail. */
export function AnimatedLogo({ className }: { className?: string }) {
  const { width, height, x, y } = LOGO_SIZE.wordmark;
  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label="FlyRus"
      className={className}
      overflow="visible"
    >
      <defs>
        <mask
          id="hero-trail-mask"
          maskUnits="userSpaceOnUse"
          x="410"
          y="195"
          width="330"
          height="75"
        >
          {/* Centre line of the trail; drawing it reveals the real shape. */}
          <path
            className="hero-trail"
            d="M424 230 C470 250 540 256 600 246 S690 223 728 213"
            pathLength={1}
            fill="none"
            stroke="#fff"
            strokeWidth={34}
          />
        </mask>
      </defs>
      <g transform={`translate(${-x} ${-y})`} fillRule="evenodd">
        <g className="hero-letters">
          <path fill="#fff" d={LOGO_PATHS.letters} />
          <path fill="#FF741F" d={LOGO_PATHS.dot} />
        </g>
        <g mask="url(#hero-trail-mask)">
          <path fill="#FF741F" d={LOGO_PATHS.trail} />
        </g>
        {/* The nested moves put the rotation point at the plane's tail. */}
        <g transform="translate(722 215)">
          <g className="hero-plane">
            <g transform="translate(-722 -215)">
              <path fill="#FF741F" d={LOGO_PATHS.plane} />
            </g>
          </g>
        </g>
      </g>
    </svg>
  );
}
