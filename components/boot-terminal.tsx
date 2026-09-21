"use client";

import { useEffect, useLayoutEffect, useState, type ReactNode } from "react";

/**
 * Full-screen "boot" intro: a fake terminal where 0xsimaa@AIR lists the home
 * directory, cd's into the portfolio and "starts the dev server". Once the
 * server reports ready it powers off with a CRT-style collapse, revealing the
 * site underneath.
 *
 * Plays on every fresh open of the site (new tab / new browser session) but NOT
 * on refresh: the "seen" flag lives in sessionStorage, which survives reloads
 * within the same tab yet resets when the tab/session ends. Skippable (any key
 * or click) and skipped entirely under prefers-reduced-motion. The overlay is
 * present in the SSR HTML so returning-within-session visitors never see a
 * content flash — a layout effect hides it before the browser paints.
 */

export const STORAGE_KEY = "simaa-boot-shown";
const HOME_PATH = "~";
const PROJECT_PATH = "~/0xsimaa-portfolio";

// SSR and client must run an identical layout effect; useLayoutEffect warns
// during server render, so fall back to useEffect where window is absent.
const useIsoLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

/** Braille spinner frames for the "build" steps. */
const SPINNER = ["⠋", "⠙", "⠹", "⠸", "⠼", "⠴", "⠦", "⠧", "⠇", "⠏"];

// Storage access can throw (private mode, storage disabled); never let that
// crash the pre-paint effect. On a read error assume "not seen" (show it), and
// swallow write errors so the sequence still finishes cleanly.
function hasSeenBoot(): boolean {
  try {
    return sessionStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

function markBootSeen(): void {
  try {
    sessionStorage.setItem(STORAGE_KEY, "1");
  } catch {
    /* storage unavailable — the intro simply replays next load */
  }
}

function Prompt({ path }: { path: string }) {
  return (
    <>
      <span className="text-[#39ff88]">0xsimaa@AIR</span>
      <span className="text-[#4a6958]">:</span>
      <span className="text-[#8fa99b]">{path}</span>
      <span className="text-[#4a6958]">$ </span>
    </>
  );
}

export function BootTerminal() {
  const [show, setShow] = useState(true);
  const [closing, setClosing] = useState(false);
  const [lines, setLines] = useState<ReactNode[]>([]);
  const [typing, setTyping] = useState<{ path: string; text: string } | null>(
    null
  );
  const [started, setStarted] = useState(false);
  const [status, setStatus] = useState<ReactNode | null>(null);

  useIsoLayoutEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // Hide before paint for anyone who shouldn't watch the intro.
    if (reduced || hasSeenBoot()) {
      setShow(false);
      return;
    }

    // Per-mount cancellation. React StrictMode double-invokes effects in dev,
    // so a shared ref would let a stale run resume (and double every line);
    // these locals keep each run's lifecycle isolated.
    let disposed = false;
    let closed = false;
    let safety = 0;
    document.documentElement.style.overflow = "hidden";
    setStarted(true);
    setTyping({ path: HOME_PATH, text: "" });

    const sleep = (ms: number) =>
      new Promise<void>((res) => setTimeout(res, ms));
    const stop = () => disposed;

    const push = (node: ReactNode) =>
      setLines((prev) => [...prev, <Line key={prev.length}>{node}</Line>]);

    /** Spinner beside `working` for `ms`, then a permanent "✓ done" line. */
    const step = async (working: string, done: ReactNode, ms: number) => {
      const start = Date.now();
      let frame = 0;
      while (Date.now() - start < ms) {
        if (stop()) {
          setStatus(null);
          return;
        }
        const f = SPINNER[frame++ % SPINNER.length];
        setStatus(<span className="text-amber-400">{`${f} ${working}`}</span>);
        await sleep(80);
      }
      setStatus(null);
      if (stop()) return;
      push(
        <span>
          <span className="text-[#39ff88]">✓</span> {done}
        </span>
      );
    };

    const typeCommand = async (path: string, text: string) => {
      setTyping({ path, text: "" });
      for (let i = 1; i <= text.length; i++) {
        if (stop()) return;
        setTyping({ path, text: text.slice(0, i) });
        await sleep(20 + Math.random() * 28);
      }
      await sleep(130);
      if (stop()) return;
      push(
        <>
          <Prompt path={path} />
          {text}
        </>
      );
      setTyping(null);
    };

    const run = async () => {
      // Yield first so StrictMode's dev double-invoke disposes the stale run
      // before any output — otherwise the login banner gets pushed twice.
      await sleep(80);
      if (stop()) return;

      const now = new Date();
      const stamp = `${now.toDateString()} ${now.toTimeString().slice(0, 8)}`;
      push(
        <span className="text-[#4a6958]">{`Last login: ${stamp} on ttys001`}</span>
      );
      await sleep(240);

      await typeCommand(HOME_PATH, "ls");
      await sleep(130);
      push(
        <span>
          <span className="text-[#8fa99b]">Desktop</span>
          {"  "}
          <span className="text-[#8fa99b]">Documents</span>
          {"  "}
          <span className="text-[#8fa99b]">Downloads</span>
          {"  "}
          <span className="text-[#8fa99b]">labs</span>
          {"  "}
          <span className="text-[#8fa99b]">tools</span>
          {"  "}
          <span className="font-bold text-[#39ff88]">0xsimaa-portfolio</span>
        </span>
      );
      await sleep(320);

      await typeCommand(HOME_PATH, "cd 0xsimaa-portfolio");
      await sleep(200);

      await typeCommand(PROJECT_PATH, "npm run dev");
      await sleep(260);
      push(
        <span className="text-[#4a6958]">&gt; 0xsimaa-portfolio@0.1.0 dev</span>
      );
      push(<span className="text-[#4a6958]">&gt; next dev</span>);
      await sleep(260);
      push(<span>&nbsp;</span>);
      push(<span className="font-bold text-[#39ff88]">▲ Next.js 15.5.23</span>);
      await sleep(200);
      await step("Loading dependencies…", "Dependencies loaded", 550);
      await step("Setting things up…", "Environment ready", 450);
      await step(
        "Compiling /profile …",
        <>
          Compiled <span className="text-[#8fa99b]">/profile</span> in{" "}
          <span className="text-[#8fa99b]">1.2s</span>
        </>,
        500
      );
      await sleep(180);
      push(
        <span>
          <span className="text-[#39ff88]">✓</span> Ready — behind the veil, I
          pull the strings.
        </span>
      );
      await sleep(650);
      if (stop()) return;
      close();
    };

    const close = () => {
      if (closed) return;
      closed = true;
      disposed = true;
      window.clearTimeout(safety);
      markBootSeen();
      setTyping(null);
      setStatus(null);
      setClosing(true);
      // Matches the crt-off animation duration in globals.css.
      window.setTimeout(() => {
        document.documentElement.style.overflow = "";
        setShow(false);
      }, 700);
    };

    const skip = () => close();

    window.addEventListener("keydown", skip);
    window.addEventListener("click", skip);

    // Safety net: never trap a visitor on the overlay if a timer stalls.
    safety = window.setTimeout(close, 8000);

    run();

    return () => {
      disposed = true;
      window.clearTimeout(safety);
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", skip);
      window.removeEventListener("click", skip);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!show) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-black/40 p-4 backdrop-blur-xl transition-opacity duration-700 ${
        closing ? "opacity-0" : "opacity-100"
      }`}
      role="presentation"
      aria-hidden="true"
    >
      <div
        className={`boot-window group relative flex w-[94vw] max-w-2xl flex-col overflow-hidden rounded-xl border border-[#4a6958]/60 bg-[#080d0c]/85 font-mono text-[13px] leading-relaxed text-[#e8f5ee] shadow-2xl shadow-black/60 ring-1 ring-white/5 sm:text-sm ${
          closing ? "boot-off" : ""
        }`}
      >
        {/* Title bar with macOS-style traffic-light controls */}
        <div className="relative flex items-center gap-2 border-b border-[#4a6958]/50 bg-[#10221c]/80 px-4 py-2.5">
          <WindowDot color="bg-red-400/80" glyph="✕" />
          <WindowDot color="bg-yellow-400/80" glyph="–" />
          <WindowDot color="bg-[#39ff88]/80" glyph="+" />
          <span className="pointer-events-none absolute inset-x-0 truncate px-24 text-center font-mono text-xs text-[#4a6958]">
            0xsimaa@AIR: ~/0xsimaa-portfolio — zsh
          </span>
        </div>

        <div className="relative h-[58vh] max-h-[440px] min-h-[280px] overflow-hidden px-4 py-4 sm:px-6 sm:py-5">
          <div className="crt-scanlines pointer-events-none absolute inset-0" />
          <div className="relative">
            {lines}
            {status ? <Line>{status}</Line> : null}
            {typing ? (
              <Line>
                <Prompt path={typing.path} />
                {typing.text}
                <span className="term-cursor" />
              </Line>
            ) : !started ? (
              <Line>
                <Prompt path={HOME_PATH} />
                <span className="term-cursor" />
              </Line>
            ) : null}
          </div>
        </div>

        <div className="pointer-events-none absolute bottom-2.5 right-4 font-mono text-[11px] text-[#4a6958]">
          press any key to skip
        </div>
      </div>
    </div>
  );
}

/** macOS-style window control: colored dot that reveals its glyph on hover. */
function WindowDot({ color, glyph }: { color: string; glyph: string }) {
  return (
    <span
      className={`flex h-3 w-3 items-center justify-center rounded-full ${color} text-[8px] font-bold leading-none text-black/75`}
    >
      <span className="opacity-70 transition-opacity duration-150 group-hover:opacity-100">
        {glyph}
      </span>
    </span>
  );
}

function Line({ children }: { children: ReactNode }) {
  return <div className="whitespace-pre-wrap break-words">{children}</div>;
}
