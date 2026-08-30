/**
 * Decorative wave / bar-chart pattern for the homepage footer.
 *
 * Renders a series of vertical bars in coral/peach tones that fade upward,
 * matching the design reference.
 */
export function WavePattern({ className }: { className?: string }) {
  // Generate bar data for a waveform-like pattern
  const bars = generateBars();

  return (
    <div className={className} aria-hidden="true">
      <svg
        viewBox="0 0 1200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="barFade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FB923C" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#FB923C" stopOpacity="0.6" />
          </linearGradient>
        </defs>
        {bars.map((bar, i) => (
          <rect
            key={i}
            x={bar.x}
            y={200 - bar.height}
            width={bar.width}
            height={bar.height}
            rx={2}
            fill="url(#barFade)"
          />
        ))}
      </svg>
    </div>
  );
}

function generateBars() {
  const totalBars = 80;
  const barWidth = 1200 / totalBars - 2;
  const bars: { x: number; width: number; height: number }[] = [];

  for (let i = 0; i < totalBars; i++) {
    // Create a wave-like height pattern using sine functions
    const progress = i / totalBars;
    const wave1 = Math.sin(progress * Math.PI * 4) * 40;
    const wave2 = Math.sin(progress * Math.PI * 2.5 + 1) * 30;
    const wave3 = Math.sin(progress * Math.PI * 7) * 15;
    const base = 60;
    const height = Math.max(20, base + wave1 + wave2 + wave3);

    bars.push({
      x: i * (barWidth + 2) + 1,
      width: barWidth,
      height,
    });
  }

  return bars;
}
