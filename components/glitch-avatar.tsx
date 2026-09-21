"use client";

import Image from "next/image";
import { useRef, type CSSProperties, type PointerEvent } from "react";

interface GlitchAvatarProps {
  /** Portrait shown at rest */
  src: string;
  /** Portrait foreshadowed under the cursor */
  altSrc: string;
  alt: string;
  /** Rendered size in px — the element is square */
  size?: number;
  className?: string;
  priority?: boolean;
}

/**
 * The portrait counterpart to the `.glitch` wordmark treatment.
 *
 * At rest it is just `src`. Moving the pointer across it drags a soft lens
 * that foreshadows `altSrc` underneath, while two clipped, tinted copies of
 * `altSrc` RGB-split across the halves on the same `glitch-shift` keyframes
 * the username glitch uses — so portrait and wordmark read as one effect.
 *
 * The circle stays intact: every image layer is clipped to it. What leaves the
 * rim is only the frame's halo, which jitters between the accent and rose
 * channels on the same cadence as the split (see .ga-frame in globals.css).
 *
 * Pointer position is published as --mx / --my and the reveal strength as
 * --ga-reveal; the visual work happens in the `.glitch-avatar` rules, which
 * also degrade the effect under prefers-reduced-motion.
 */
export function GlitchAvatar({
  src,
  altSrc,
  alt,
  size = 180,
  className = "",
  priority = false,
}: GlitchAvatarProps) {
  const ref = useRef<HTMLDivElement>(null);

  const setReveal = (value: number) => {
    ref.current?.style.setProperty("--ga-reveal", String(value));
  };

  const handleMove = (event: PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty(
      "--mx",
      `${((event.clientX - rect.left) / rect.width) * 100}%`
    );
    el.style.setProperty(
      "--my",
      `${((event.clientY - rect.top) / rect.height) * 100}%`
    );
  };

  const handleLeave = () => {
    const el = ref.current;
    if (!el) return;
    setReveal(0);
    // Park the lens back in the centre so the next hover starts neutral
    el.style.setProperty("--mx", "50%");
    el.style.setProperty("--my", "50%");
  };

  return (
    <div
      ref={ref}
      // tabIndex so the reveal is reachable without a pointer; the CSS mirrors
      // every :hover rule with :focus-visible.
      tabIndex={0}
      aria-label={alt}
      onPointerMove={handleMove}
      onPointerEnter={() => setReveal(1)}
      onPointerLeave={handleLeave}
      onFocus={() => setReveal(1)}
      onBlur={handleLeave}
      style={
        {
          width: size,
          height: size,
          "--ga-alt": `url("${altSrc}")`,
        } as CSSProperties
      }
      className={`glitch-avatar ring-2 ring-accent/70 ring-offset-4 ring-offset-background ${className}`}
    >
      {/* Everything that is image is clipped to the circle; only the frame's
          animated halo escapes it */}
      <span className="ga-frame">
        <Image
          src={src}
          alt={alt}
          fill
          sizes={`${size}px`}
          priority={priority}
          className="ga-base object-cover"
        />
        <span className="ga-lens" aria-hidden="true" />
        <span className="ga-layer ga-layer-a" aria-hidden="true" />
        <span className="ga-layer ga-layer-b" aria-hidden="true" />
        <span className="ga-scan" aria-hidden="true" />
      </span>
    </div>
  );
}
