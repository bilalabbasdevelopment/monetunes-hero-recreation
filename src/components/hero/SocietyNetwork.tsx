import { motion } from 'framer-motion'
import { NETWORK_NODES } from '../../data/societies'

const FLOW_DURATIONS = [2.58, 2.15, 3.07, 1.96, 2.78, 2.25]

/**
 * Positions for a 3+3 column layout (percent of the canvas).
 * Left/right columns stay nearly vertical like the Monetunes reference.
 */
const NODE_POS = {
  left: [
    { x: 11, y: 20 },
    { x: 11, y: 50 },
    { x: 11, y: 80 },
  ],
  right: [
    { x: 89, y: 20 },
    { x: 89, y: 50 },
    { x: 89, y: 80 },
  ],
} as const

const HUB = { x: 50, y: 50 }  

function nodeCenter(side: 'left' | 'right', row: 0 | 1 | 2) {
  return NODE_POS[side][row]
}
function lineEndTowardNode(
  from: { x: number; y: number },
  to: { x: number; y: number },
  stopShortBy: number,
) {
  const dx = to.x - from.x
  const dy = to.y - from.y
  const len = Math.hypot(dx, dy) || 1

  return {
    x: to.x - (dx / len) * stopShortBy,
    y: to.y - (dy / len) * stopShortBy,
  }
}

export function SocietyNetwork() {
  return (
    <motion.div
      className="relative mx-auto aspect-[1.2/1] w-full max-w-[480px] xl:max-w-[520px]"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      aria-hidden="true"
    >
      <svg
        className="absolute inset-0 size-full"
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid meet"
      >
        {NETWORK_NODES.map((node, index) => {
          const pos = nodeCenter(node.side, node.row)
          const duration = FLOW_DURATIONS[index % FLOW_DURATIONS.length]
          const end = lineEndTowardNode(HUB, pos, 9)
          const start = lineEndTowardNode(pos, HUB, 17)
          return (
            <g key={`wire-${node.id}`}>
              <line
                x1={start.x}
                y1={start.y}
                x2={end.x}
                y2={end.y}
                stroke="rgba(249,249,249,0.22)"
                strokeWidth="0.35"
              />
              <line
                x1={start.x}
                y1={start.y}
                x2={end.x}
                y2={end.y}
                stroke="#D81A37"
                strokeWidth="0.5"
                strokeLinecap="round"
                className="society-flow-path"
                style={{
                  animationDuration: `${duration * 15}s`,
                  animationDelay: `${index * 0.2}s`,
                }}
              />
            </g>
          )
        })}

        <rect
          x="38.6"
          y="38.6"
          width="22.8"
          height="22.8"
          rx="3.2"
          stroke="rgba(216,26,55,0.4)"
          strokeWidth="0.35"
          fill="none"
        />
      </svg>

      {/* <div className="absolute left-1/2 top-1/2 z-10 flex aspect-square w-[27%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[9%] bg-viz-red">
        <img
          src="/assets/monetunes-icon-white.png"
          alt=""
          className="w-[56%] object-contain"
          draggable={false}
        />
      </div> */}
      <div className="absolute left-1/2 top-1/2 z-10 flex aspect-square w-[27%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[9%] bg-viz-red animate-hub-receive">
  <img
    src="/assets/monetunes-icon-white.png"
    alt=""
    className="w-[56%] object-contain"
    draggable={false}
  />
</div>

      {NETWORK_NODES.map((node, index) => {
        const pos = nodeCenter(node.side, node.row)
        const duration = FLOW_DURATIONS[index % FLOW_DURATIONS.length]
        return (
          <div
            key={node.id}
            className="absolute z-10 aspect-square w-[21%] -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
          >
            <span
              className="pointer-events-none absolute inset-0 rounded-full border-2 border-viz-red"
              style={{
                animation: `society-land ${duration}s linear infinite`,
                animationDelay: `${index * 0.2}s`,
              }}
            />
            <div className="relative flex size-full items-center justify-center rounded-full border border-[rgba(249,249,249,0.14)] bg-surface">
              {node.isCount ? (
                <span className="text-[clamp(12px,2.4vw,16px)] font-bold leading-none text-viz-red">
                  {node.label}
                </span>
              ) : (
                <img
                  src={node.logo}
                  alt={node.label}
                  className="w-[58%] object-contain"
                  draggable={false}
                />
              )}
            </div>
          </div>
        )
      })}
    </motion.div>
  )
}
