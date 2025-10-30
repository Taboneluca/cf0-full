type AreaChartProps = {
  data: number[]
  className?: string
  stroke?: string
  fill?: string
}

export function AreaChart({ data, className, stroke = "rgba(0,0,0,0.9)", fill = "rgba(0,0,0,0.15)" }: AreaChartProps) {
  if (data.length === 0) return null

  const width = 160
  const height = 80
  const maxValue = Math.max(...data)
  const minValue = Math.min(...data)
  const verticalRange = maxValue - minValue || 1

  const points = data
    .map((point, index) => {
      const x = (index / (data.length - 1)) * width
      const y = height - ((point - minValue) / verticalRange) * height
      return `${x},${Number.isFinite(y) ? y : height}`
    })
    .join(" ")

  const areaPath = `M0,${height} L${points} L${width},${height} Z`

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-hidden
      className={className}
    >
      <path d={areaPath} fill={fill} />
      <polyline
        points={points}
        fill="none"
        stroke={stroke}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

