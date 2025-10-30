type WorldMapPoint = {
  id: string
  x: number
  y: number
}

type WorldMapProps = {
  points?: WorldMapPoint[]
  className?: string
}

const DEFAULT_POINTS: WorldMapPoint[] = [
  { id: "nyc", x: 80, y: 45 },
  { id: "london", x: 120, y: 35 },
  { id: "singapore", x: 220, y: 90 },
  { id: "sydney", x: 250, y: 120 },
]

export function WorldMap({ points = DEFAULT_POINTS, className }: WorldMapProps) {
  return (
    <svg
      viewBox="0 0 320 160"
      role="img"
      aria-hidden
      className={className}
    >
      <rect
        x="0"
        y="0"
        width="320"
        height="160"
        rx="32"
        fill="url(#mapGradient)"
        opacity="0.9"
      />
      <defs>
        <linearGradient id="mapGradient" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="rgba(0,0,0,0.06)" />
          <stop offset="100%" stopColor="rgba(0,0,0,0.02)" />
        </linearGradient>
        <radialGradient id="pulse" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="rgba(0,0,0,0.4)" />
          <stop offset="60%" stopColor="rgba(0,0,0,0.15)" />
          <stop offset="100%" stopColor="rgba(0,0,0,0)" />
        </radialGradient>
      </defs>
      <g stroke="rgba(0,0,0,0.1)" strokeWidth="0.6" fill="none">
        <path d="M10 80 Q 160 10 310 80" />
        <path d="M10 80 Q 160 150 310 80" />
        <path d="M60 40 Q 160 80 260 40" opacity="0.6" />
        <path d="M60 120 Q 160 80 260 120" opacity="0.6" />
      </g>
      {points.map((point) => (
        <g key={point.id}>
          <circle
            cx={point.x}
            cy={point.y}
            r="10"
            fill="url(#pulse)"
            opacity="0.6"
          />
          <circle
            cx={point.x}
            cy={point.y}
            r="3"
            fill="rgba(0,0,0,0.75)"
          />
        </g>
      ))}
    </svg>
  )
}

