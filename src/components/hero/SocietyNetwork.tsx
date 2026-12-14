import { NETWORK_NODES } from '../../data/societies'

/**
 * Hub-and-spoke society diagram — a 1:1 port of the monetunes.com desktop hero.
 * Six societies send red "comet" trails along their rail into the Monetunes hub;
 * each arrival fires a pulse ring on the hub and the source node flashes red.
 */

const HUB = { x: 626, y: 318 }

/** Node centres and logo box sizes in SVG user units, in NETWORK_NODES order. */
const NODE_LAYOUT = [
  { x: 410, y: 200, box: 38 }, // PRS
  { x: 410, y: 318, box: 37 }, // GEMA
  { x: 410, y: 436, box: 50 }, // SACEM
  { x: 842, y: 200, box: 56 }, // ASCAP
  { x: 842, y: 318, box: 56 }, // JASRAC
  { x: 842, y: 436, box: 44 }, // 200+
]

/** Rails run from the hub's edge to each node's edge (hub → node direction). */
const RAILS = [
  'M550.0,276.5 L459.1,226.8',
  'M550.0,318.0 L466.0,318.0',
  'M550.0,359.5 L459.1,409.2',
  'M702.0,276.5 L792.9,226.8',
  'M702.0,318.0 L786.0,318.0',
  'M702.0,359.5 L792.9,409.2',
]

const SPEED = 1.45
const DURATIONS = [1.55, 1.92, 1.35, 1.78, 1.48, 2.12].map((d) => +(d * SPEED).toFixed(3))
const DELAYS = [0, 0.63, 1.11, 0.27, 1.44, 0.85].map((d) => +(d * SPEED).toFixed(3))
/** Percent of each cycle at which the comet reaches the hub (matches the CSS keyframe names). */
const ARRIVE_AT = [55, 42, 60, 45, 58, 40]

/** Stacked dashes of growing length and shrinking width form the comet's tapered tail. */
const TRAIL_LENGTHS = [30, 51, 71, 92, 113, 133, 154, 175, 195, 216, 237, 257, 278, 299, 319, 340]
const HEAD_WIDTH = 2.6
const TAIL_WIDTH = 1.4

const ARIA_LABEL = `Monetunes collecting royalties from ${NETWORK_NODES.filter((n) => !n.isCount)
  .map((n) => n.label)
  .join(', ')}, and 200+ collection societies worldwide`

export function SocietyNetwork({ className = 'block h-auto w-full' }: { className?: string }) {
  return (
    <svg
      viewBox="360 150 532 336"
      preserveAspectRatio="xMaxYMid meet"
      className={className}
      fill="none"
      role="img"
      aria-label={ARIA_LABEL}
    >
      <defs>
        <linearGradient id="societyRail" gradientUnits="userSpaceOnUse" x1="459" y1="0" x2="787" y2="0">
          <stop offset="0" stopColor="#F9F9F9" stopOpacity="0.14" />
          <stop offset="0.5" stopColor="#F9F9F9" stopOpacity="0.34" />
          <stop offset="1" stopColor="#F9F9F9" stopOpacity="0.14" />
        </linearGradient>
      </defs>

      {/* Static rails */}
      <g stroke="url(#societyRail)" strokeWidth="1.5" strokeLinecap="round">
        {RAILS.map((d, i) => (
          <path key={`rail-${i}`} d={d} />
        ))}
      </g>

      {/* Comet trails travelling node → hub */}
      <g stroke="#D81A37" strokeLinecap="butt">
        {RAILS.map((d, i) =>
          TRAIL_LENGTHS.map((len, j) => (
            <path
              key={`flow-${i}-${j}`}
              className="society-flow"
              d={d}
              pathLength={1000}
              strokeOpacity="0.15"
              strokeWidth={+(HEAD_WIDTH - (j / (TRAIL_LENGTHS.length - 1)) * (HEAD_WIDTH - TAIL_WIDTH)).toFixed(2)}
              strokeDasharray={`${len} 2000`}
              style={{
                animation: `society-flow-${ARRIVE_AT[i]} ${DURATIONS[i]}s infinite`,
                animationDelay: `${DELAYS[i]}s`,
              }}
            />
          )),
        )}
      </g>

      {/* Hub pulse ring fired when each comet lands */}
      {RAILS.map((_, i) => (
        <rect
          key={`land-${i}`}
          className="society-land"
          x={HUB.x - 66}
          y={HUB.y - 66}
          width="132"
          height="132"
          rx="12"
          fill="none"
          stroke="#D81A37"
          strokeWidth="1.5"
          style={{
            animation: `society-land-${ARRIVE_AT[i]} ${DURATIONS[i]}s linear infinite`,
            animationDelay: `${DELAYS[i]}s`,
          }}
        />
      ))}

      {/* Society nodes */}
      {NETWORK_NODES.map((node, i) => {
        const { x, y, box } = NODE_LAYOUT[i]
        return (
          <g key={node.id} transform={`translate(${x} ${y})`}>
            <circle
              className="society-depart"
              r="48"
              fill="#F9F9F9"
              fillOpacity="0.04"
              stroke="rgba(249,249,249,0.18)"
              strokeWidth="1"
              style={{
                animation: `society-depart ${DURATIONS[i]}s linear infinite`,
                animationDelay: `${DELAYS[i]}s`,
              }}
            />
            {node.isCount ? (
              <text
                x="0"
                y="0"
                textAnchor="middle"
                dominantBaseline="central"
                fill="#D81A37"
                fontSize="23"
                fontWeight="700"
                letterSpacing="-0.5"
                style={{ fontVariantNumeric: 'tabular-nums' }}
              >
                {node.label}
              </text>
            ) : (
              <image
                href={node.logo}
                x={-box / 2}
                y={-box / 2}
                width={box}
                height={box}
                preserveAspectRatio="xMidYMid meet"
              />
            )}
          </g>
        )
      })}

      {/* Monetunes hub */}
      <g transform={`translate(${HUB.x} ${HUB.y})`}>
        <rect x="-66" y="-66" width="132" height="132" rx="12" fill="#D81A37" />
        <image
          href="/assets/monetunes-icon-white.png"
          x="-33"
          y="-33"
          width="66"
          height="66"
          preserveAspectRatio="xMidYMid meet"
        />
      </g>
    </svg>
  )
}
