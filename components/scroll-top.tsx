"use client";

import { useEffect, useState } from "react";

/** Floating "back to top" button, shown once the page is scrolled a screenful. */
export function ScrollTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      aria-label="Scroll back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed bottom-6 right-6 z-40 flex h-10 w-10 items-center justify-center rounded-full border border-border bg-background/80 font-mono text-sm text-muted-foreground shadow-lg backdrop-blur transition-all hover:border-accent hover:text-accent active:scale-90"
    >
      ↑
    </button>
  );
}
