import { useEffect, useRef, useState } from "react";

const ALT    = "Alt";
const BRAIN  = "Brain";
const FULL   = ALT + BRAIN;
const PREFIX = "Second ";

type HeroPhase = "idle" | "typing" | "erasing" | "inserting" | "done" | "clearing";

export function HeroTypewriter({ className = "" }: { className?: string }) {
  const [phase,   setPhase]   = useState<HeroPhase>("idle");
  const [count,   setCount]   = useState(0);
  const [isAmber, setIsAmber] = useState(false);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    const schedule = (fn: () => void, delay: number) => {
      timers.current.push(setTimeout(fn, delay));
    };

    const runLoop = () => {
      let t = 0;
      const TYPE_MS   = 200;
      const CURSOR_MS = 60;
      const BS_MS     = 130;

      t += 500;
      schedule(() => { setPhase("typing"); setCount(0); }, t);
      for (let i = 1; i <= FULL.length; i++) {
        const n = i;
        schedule(() => setCount(n), (t += TYPE_MS));
      }

      t += 900;
      schedule(() => setPhase("erasing"), t);
      for (let pos = FULL.length - 1; pos >= ALT.length; pos--) {
        const n = pos;
        schedule(() => setCount(n), (t += CURSOR_MS));
      }

      for (let pos = ALT.length - 1; pos >= 0; pos--) {
        const n = pos;
        schedule(() => setCount(n), (t += BS_MS));
      }

      t += 180;
      schedule(() => { setPhase("inserting"); setIsAmber(true); setCount(0); }, t);
      for (let i = 1; i <= PREFIX.length; i++) {
        const n = i;
        schedule(() => setCount(n), (t += TYPE_MS));
      }

      t += 1500;
      schedule(() => setPhase("done"), t);

      const SECOND_BRAIN = PREFIX + BRAIN;
      t += 800;
      schedule(() => { setPhase("clearing"); setCount(SECOND_BRAIN.length); }, t);
      for (let pos = SECOND_BRAIN.length - 1; pos >= 0; pos--) {
        const n = pos;
        schedule(() => setCount(n), (t += BS_MS));
      }

      t += 300;
      schedule(() => { setPhase("idle"); setCount(0); setIsAmber(false); }, t);
      schedule(runLoop, (t += 500));
    };

    runLoop();
    return () => { timers.current.forEach(clearTimeout); timers.current = []; };
  }, []);

  const showCursor = phase !== "idle";
  const cursor = (
    <span
      className="typing-cursor"
      aria-hidden
      style={{ opacity: showCursor ? 1 : 0, animationPlayState: showCursor ? "running" : "paused" }}
    />
  );

  let heroText: React.ReactNode;
  if (phase === "idle") {
    heroText = <span style={{ opacity: 0 }} aria-hidden>{BRAIN}</span>;
  } else if (phase === "typing") {
    heroText = (
      <>
        {FULL.slice(0, count)}{cursor}
        <span style={{ opacity: 0 }} aria-hidden>{FULL.slice(count)}</span>
      </>
    );
  } else if (phase === "erasing") {
    if (count >= ALT.length) {
      heroText = <>{FULL.slice(0, count)}{cursor}{FULL.slice(count)}</>;
    } else {
      heroText = <>{ALT.slice(0, count)}{cursor}{BRAIN}</>;
    }
  } else if (phase === "inserting") {
    heroText = <>{PREFIX.slice(0, count)}{cursor}{BRAIN}</>;
  } else if (phase === "done") {
    heroText = <>{PREFIX + BRAIN}{cursor}</>;
  } else {
    heroText = <>{(PREFIX + BRAIN).slice(0, count)}{cursor}</>;
  }

  return (
    <>
      <style>{`
        @keyframes blink-cursor {
          0%, 49% { opacity: 1; }
          50%, 100% { opacity: 0; }
        }
        .typing-cursor {
          display: inline-block;
          width: 0.06em;
          height: 0.78em;
          background: currentColor;
          margin-left: 0.06em;
          vertical-align: middle;
          animation: blink-cursor 0.9s step-end infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .typing-cursor { animation: none; opacity: 1; }
        }
      `}</style>
      <span
        className={`font-semibold select-none transition-colors duration-500 ${
          isAmber ? "text-amber-500" : "text-gray-900"
        } ${className}`}
        aria-label="AltBrain — Your Second Brain"
      >
        {heroText}
      </span>
    </>
  );
}
