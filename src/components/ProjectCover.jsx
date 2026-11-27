import { useId } from 'react'
import { categories } from '@/data/categories'
import { cn } from '@/lib/utils'

/**
 * Generated 16:9 cover art. Each category gets its own gradient and its own
 * line pattern, so the project grid reads as one system without needing
 * screenshots. Shown by `ProjectVisual` for projects that have no `image` yet.
 */
export function ProjectCover({ category, name, className }) {
  const { from, to } = categories[category]
  // useId keeps gradient/filter ids unique when several covers share a page.
  const uid = useId().replace(/:/g, '')
  const gradientId = `cover-gradient-${uid}`
  const fadeId = `cover-fade-${uid}`

  return (
    <svg
      viewBox="0 0 320 180"
      className={cn('h-full w-full', className)}
      role="img"
      aria-label={name}
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={from} />
          <stop offset="100%" stopColor={to} />
        </linearGradient>
        <radialGradient id={fadeId} cx="0.25" cy="0.15" r="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.28" />
          <stop offset="60%" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="320" height="180" fill={`url(#${gradientId})`} />
      <rect width="320" height="180" fill={`url(#${fadeId})`} />

      {/* The patterns were drawn in the top two thirds (the name used to sit below):
          shifting them down 20 units centres them vertically. */}
      <g
        stroke="#ffffff"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        transform="translate(0 20)"
      >
        <Pattern category={category} />
      </g>
    </svg>
  )
}

function Pattern({ category }) {
  switch (category) {
    case 'agents':
      return <AgentsPattern />
    case 'vision':
      return <VisionPattern />
    case 'research':
      return <ResearchPattern />
    case 'cloud':
      return <CloudPattern />
    case 'rl':
      return <ReinforcementPattern />
    case 'data':
      return <DataPattern />
  }
}

/** A supervisor node fanning out to worker nodes. */
function AgentsPattern() {
  const hub = { x: 168, y: 56 }
  const nodes = [
    { x: 92, y: 30 },
    { x: 248, y: 28 },
    { x: 68, y: 92 },
    { x: 262, y: 96 },
    { x: 168, y: 118 },
  ]

  return (
    <>
      {nodes.map((node) => (
        <line
          key={`${node.x}-${node.y}`}
          x1={hub.x}
          y1={hub.y}
          x2={node.x}
          y2={node.y}
          strokeWidth="1.2"
          strokeOpacity="0.4"
        />
      ))}
      {nodes.map((node) => (
        <circle
          key={`n-${node.x}-${node.y}`}
          cx={node.x}
          cy={node.y}
          r="6"
          strokeWidth="1.6"
          strokeOpacity="0.75"
        />
      ))}
      <circle cx={hub.x} cy={hub.y} r="13" strokeWidth="2" strokeOpacity="0.95" />
      <circle cx={hub.x} cy={hub.y} r="22" strokeWidth="1" strokeOpacity="0.3" />
    </>
  )
}

/** Detection boxes with corner brackets and a scan line. */
function VisionPattern() {
  const brackets = [
    { x: 54, y: 26, w: 76, h: 62 },
    { x: 168, y: 44, w: 96, h: 66 },
  ]

  return (
    <>
      {brackets.map(({ x, y, w, h }) => (
        <g key={`${x}-${y}`} strokeWidth="2" strokeOpacity="0.85">
          <path d={`M${x} ${y + 14}V${y}h14`} />
          <path d={`M${x + w - 14} ${y}h14v14`} />
          <path d={`M${x + w} ${y + h - 14}v14h-14`} />
          <path d={`M${x + 14} ${y + h}h-14v-14`} />
        </g>
      ))}
      <line x1="30" y1="120" x2="290" y2="120" strokeWidth="1.2" strokeOpacity="0.4" />
      <line x1="30" y1="16" x2="290" y2="16" strokeWidth="1.2" strokeOpacity="0.25" />
      <circle cx="216" cy="77" r="5" strokeWidth="1.6" strokeOpacity="0.6" />
    </>
  )
}

/** Concentric contours, as in a pruned parameter space. */
function ResearchPattern() {
  return (
    <>
      {[16, 30, 44, 58, 72].map((r, index) => (
        <circle
          key={r}
          cx="176"
          cy="66"
          r={r}
          strokeWidth={index === 1 ? 2 : 1.1}
          strokeOpacity={index === 1 ? 0.85 : 0.32}
        />
      ))}
      <path
        d="M24 104c22-30 44 18 66-10s44 22 66-8 44 16 66-12 44 14 66-10"
        strokeWidth="1.4"
        strokeOpacity="0.45"
      />
      <circle cx="176" cy="66" r="3.5" fill="#ffffff" fillOpacity="0.9" stroke="none" />
    </>
  )
}

/** A queue-driven pipeline: three stages and the arrows between them. */
function CloudPattern() {
  const stages = [
    { x: 34, y: 48 },
    { x: 130, y: 48 },
    { x: 226, y: 48 },
  ]

  return (
    <>
      {stages.map(({ x, y }) => (
        <rect
          key={x}
          x={x}
          y={y}
          width="60"
          height="42"
          rx="8"
          strokeWidth="1.8"
          strokeOpacity="0.8"
        />
      ))}
      <path d="M100 69h22m-6-5 6 5-6 5" strokeWidth="1.6" strokeOpacity="0.7" />
      <path d="M196 69h22m-6-5 6 5-6 5" strokeWidth="1.6" strokeOpacity="0.7" />
      <path d="M64 48V26h192v22" strokeWidth="1.1" strokeOpacity="0.3" />
      <path d="M64 90v22h192V90" strokeWidth="1.1" strokeOpacity="0.3" />
    </>
  )
}

/** A grid with the agent's path across it and its goal. */
function ReinforcementPattern() {
  const cell = 22
  const cols = 8
  const rows = 4
  const originX = 76
  const originY = 22

  return (
    <>
      {Array.from({ length: cols + 1 }, (_, i) => (
        <line
          key={`v${i}`}
          x1={originX + i * cell}
          y1={originY}
          x2={originX + i * cell}
          y2={originY + rows * cell}
          strokeWidth="1"
          strokeOpacity="0.28"
        />
      ))}
      {Array.from({ length: rows + 1 }, (_, i) => (
        <line
          key={`h${i}`}
          x1={originX}
          y1={originY + i * cell}
          x2={originX + cols * cell}
          y2={originY + i * cell}
          strokeWidth="1"
          strokeOpacity="0.28"
        />
      ))}
      <path
        d={`M${originX + 11} ${originY + 77}v-22h22v-22h44v22h22v-33`}
        strokeWidth="2.4"
        strokeOpacity="0.9"
        strokeDasharray="5 4"
      />
      <circle
        cx={originX + 11}
        cy={originY + 77}
        r="5"
        fill="#ffffff"
        fillOpacity="0.9"
        stroke="none"
      />
      <rect
        x={originX + 165}
        y={originY + 11}
        width="12"
        height="12"
        rx="2"
        strokeWidth="2"
        strokeOpacity="0.9"
      />
    </>
  )
}

/** Bars with a trend line running over them. */
function DataPattern() {
  const bars = [28, 46, 34, 62, 50, 78, 66, 92]
  const baseline = 116
  const barWidth = 16
  const gap = 14
  const originX = 46

  return (
    <>
      <line x1="34" y1={baseline} x2="292" y2={baseline} strokeWidth="1.4" strokeOpacity="0.5" />
      {bars.map((height, index) => (
        <rect
          key={index}
          x={originX + index * (barWidth + gap)}
          y={baseline - height}
          width={barWidth}
          height={height}
          rx="3"
          strokeWidth="1.5"
          strokeOpacity="0.6"
        />
      ))}
      <path
        d={bars
          .map((height, index) => {
            const x = originX + index * (barWidth + gap) + barWidth / 2
            const y = baseline - height - 10
            return `${index === 0 ? 'M' : 'L'}${x} ${y}`
          })
          .join(' ')}
        strokeWidth="2"
        strokeOpacity="0.9"
      />
    </>
  )
}
