/**
 * @summary
 * Renders the Entity Chart Pie Center UI component.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-28
 */

interface PieCenterTotalProps {
  // Center of the ring, in chart coordinates, or `null` when
  // recharts has not measured the plot area yet.
  center: { x: number; y: number } | null
  // Formatted total of the ring.
  total: string
  // Optional caption rendered under the total.
  label: string | undefined
}

/**
 * @summary
 * Renders the total of a ring in its center.
 *
 * @remarks
 * A distribution states the whole next to its parts, so the
 * center carries the sum of every slice and the route caption
 * naming what is being summed. Both are centered on the measured
 * middle of the plot, because the ring is off-center in a card
 * of a different height.
 *
 * @param props - Props of the center total.
 *
 * @returns The center total, or `null` when unmeasured.
 */
export function PieCenterTotal({
  center,
  total,
  label,
}: PieCenterTotalProps) {
  if (!center) return null

  return (
    <text
      x={center.x}
      y={center.y}
      textAnchor="middle"
      dominantBaseline="middle"
    >
      <tspan
        x={center.x}
        dy={label ? "-0.4em" : "0.32em"}
        fill="var(--foreground)"
        fontSize={15}
        fontWeight={600}
      >
        {total}
      </tspan>

      {label ? (
        <tspan
          x={center.x}
          dy="1.3em"
          fill="var(--muted-foreground)"
          fontSize={11}
        >
          {label}
        </tspan>
      ) : null}
    </text>
  )
}
