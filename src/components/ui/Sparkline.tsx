interface SparklineProps {
  values: readonly number[];
  className?: string;
}

const WIDTH = 120;
const HEIGHT = 32;

/** A small line chart of a series, scaled to its own range, with the latest reading marked. */
export function Sparkline({ values, className }: SparklineProps) {
  const min = Math.min(...values);
  const range = Math.max(...values) - min || 1;
  const step = WIDTH / (values.length - 1);
  const points = values.map(
    (value, index) =>
      [
        index * step,
        HEIGHT - 2 - ((value - min) / range) * (HEIGHT - 4),
      ] as const,
  );
  const [lastX, lastY] = points[points.length - 1];

  return (
    <svg
      aria-hidden
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      preserveAspectRatio="none"
      className={className}
    >
      <polyline
        points={points.map(([x, y]) => `${x},${y}`).join(" ")}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
      <circle cx={lastX} cy={lastY} r="2" className="fill-signal" />
    </svg>
  );
}
