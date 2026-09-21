/**
 * Static backdrop: a fine grid of small cubes with a few accent-lit cells,
 * faded out toward the bottom of the viewport. Pure CSS (see .cube-grid in
 * globals.css) — no canvas, no animation frame, no cost.
 */
export function CubeGrid({ className = "" }: { className?: string }) {
  return <div aria-hidden className={`cube-grid ${className}`} />;
}
