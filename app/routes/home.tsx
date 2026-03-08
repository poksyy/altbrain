import type { Route } from "./+types/home";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "AltBrain — Your Alternative Brain" },
    {
      name: "description",
      content:
        "A calm, minimalist workspace for notes, tasks, and structured data. Think clearly, work quietly.",
    },
  ];
}

// ─── Static data hoisted outside component (react-best-practices: rendering-hoist-jsx) ──
const FEATURES = [
  {
    title: "Rich notes",
    description:
      "Write with a distraction-free editor. Markdown, headings, and inline code — all without visual noise.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
        <polyline points="10 9 9 9 8 9" />
      </svg>
    ),
  },
  {
    title: "Task management",
    description:
      "Simple checkboxes that stay out of your way. Track what matters without project management overhead.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
        <polyline points="9 11 12 14 22 4" />
        <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
      </svg>
    ),
  },
  {
    title: "Databases",
    description:
      "Turn any idea into structured data. Build habit trackers, reading lists, or project boards — all in one place.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
        <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
        <line x1="3" y1="9" x2="21" y2="9" />
        <line x1="3" y1="15" x2="21" y2="15" />
        <line x1="9" y1="9" x2="9" y2="21" />
      </svg>
    ),
  },
  {
    title: "Workspaces",
    description:
      "Separate your personal and professional life. Switch contexts without losing focus.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
  },
  {
    title: "Instant search",
    description:
      "Find anything in milliseconds. Notes, tasks, tags, database records — all indexed from one place.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
        <circle cx="11" cy="11" r="8" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
      </svg>
    ),
  },
  {
    title: "Dark mode",
    description:
      "Easy on your eyes at any hour. System preference by default, manual override that persists.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
      </svg>
    ),
  },
] as const;

const STEPS = [
  {
    step: "01",
    title: "Create a workspace",
    body: "Name it, set it up. One for work, one for life — or everything in one place. Your call.",
  },
  {
    step: "02",
    title: "Add pages & databases",
    body: "Pages for free-form thinking. Databases for structured data. Both live side by side.",
  },
  {
    step: "03",
    title: "Think without friction",
    body: "No popups, no notifications, no noise. Just your words and a cursor.",
  },
] as const;

const PREVIEW_TASKS = [
  { done: true, text: "Send follow-up email" },
  { done: false, text: "Review Q3 results" },
  { done: false, text: "Schedule next meeting" },
] as const;

// ─── Logo icon: brain outline ─────────────────────────────────────────────────
function BrainIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      strokeWidth={1.5}
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      {/* Left hemisphere */}
      <path d="M12 4C10 3 8 3 6 4.5C4 6 3.5 8.5 4 11C4.5 14 6 16.5 8 18L12 19" />
      {/* Right hemisphere */}
      <path d="M12 4C14 3 16 3 18 4.5C20 6 20.5 8.5 20 11C19.5 14 18 16.5 16 18L12 19" />
      {/* Center groove */}
      <line x1="12" y1="4" x2="12" y2="19" />
      {/* Left upper fold */}
      <path d="M7 7.5C8 7 9 7.5 10 7" />
      {/* Right upper fold */}
      <path d="M17 7.5C16 7 15 7.5 14 7" />
      {/* Left lower fold */}
      <path d="M5 11C6.5 10 8 10.5 9.5 10" />
      {/* Right lower fold */}
      <path d="M19 11C17.5 10 16 10.5 14.5 10" />
    </svg>
  );
}

// ─── Feature card (design-system: semantic tokens via Tailwind vars) ──────────
interface FeatureProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  delay: number;
}

function Feature({ icon, title, description, delay }: FeatureProps) {
  return (
    <div
      className="group rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 transition-all duration-150 hover:border-amber-500 hover:-translate-y-0.5 hover:shadow-md animate-fade-up"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="mb-4 text-gray-400 dark:text-gray-500 group-hover:text-amber-500 transition-colors duration-150">
        {icon}
      </div>
      <h3 className="mb-2 text-base font-semibold text-gray-900 dark:text-gray-50">
        {title}
      </h3>
      <p className="text-sm leading-relaxed text-gray-500 dark:text-gray-400">
        {description}
      </p>
    </div>
  );
}

// ─── Hero: animated typewriter ────────────────────────────────────────────────
const ALT    = "Alt";
const BRAIN  = "Brain";
const FULL   = ALT + BRAIN;   // "AltBrain"
const PREFIX = "Second ";     // 7 chars (includes trailing space)

type HeroPhase = "idle" | "typing" | "erasing" | "inserting" | "done" | "clearing";

function HeroTypewriter() {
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
      const TYPE_MS   = 200; // typing speed
      const CURSOR_MS = 60;  // cursor sliding back (fast)
      const BS_MS     = 130; // backspace speed

      // 1. Type "AltBrain"
      t += 500;
      schedule(() => { setPhase("typing"); setCount(0); }, t);
      for (let i = 1; i <= FULL.length; i++) {
        const n = i;
        schedule(() => setCount(n), (t += TYPE_MS));
      }

      // 2. Hold, then cursor slides back through "Brain" to sit after "Alt"
      t += 900;
      schedule(() => setPhase("erasing"), t);
      for (let pos = FULL.length - 1; pos >= ALT.length; pos--) {
        const n = pos;
        schedule(() => setCount(n), (t += CURSOR_MS));
      }

      // 3. Backspace "Alt" one char at a time
      for (let pos = ALT.length - 1; pos >= 0; pos--) {
        const n = pos;
        schedule(() => setCount(n), (t += BS_MS));
      }

      // 4. Brief pause, turn amber, type "Second " before "Brain"
      t += 180;
      schedule(() => { setPhase("inserting"); setIsAmber(true); setCount(0); }, t);
      for (let i = 1; i <= PREFIX.length; i++) {
        const n = i;
        schedule(() => setCount(n), (t += TYPE_MS));
      }

      // 5. Hold "Second Brain"
      t += 1500;
      schedule(() => setPhase("done"), t);

      // 6. Clear "Second Brain" from right to left
      const SECOND_BRAIN = PREFIX + BRAIN; // 12 chars
      t += 800;
      schedule(() => { setPhase("clearing"); setCount(SECOND_BRAIN.length); }, t);
      for (let pos = SECOND_BRAIN.length - 1; pos >= 0; pos--) {
        const n = pos;
        schedule(() => setCount(n), (t += BS_MS));
      }

      // 7. Brief pause with empty cursor, then restart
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
    // invisible placeholder keeps layout stable before animation starts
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
      // Cursor sliding left through BRAIN — all text still visible
      heroText = <>{FULL.slice(0, count)}{cursor}{FULL.slice(count)}</>;
    } else {
      // Backspacing through ALT — BRAIN stays put to the right
      heroText = <>{ALT.slice(0, count)}{cursor}{BRAIN}</>;
    }
  } else if (phase === "inserting") {
    // "Second " grows letter by letter, BRAIN always anchored to the right
    heroText = <>{PREFIX.slice(0, count)}{cursor}{BRAIN}</>;
  } else if (phase === "done") {
    heroText = <>{PREFIX + BRAIN}{cursor}</>;
  } else {
    // clearing — backspace "Second Brain" from right to left
    heroText = <>{(PREFIX + BRAIN).slice(0, count)}{cursor}</>;
  }

  return (
    <div className="mb-10 animate-fade-up" style={{ animationDelay: "60ms" }}>
      <h1
        className={`font-semibold leading-none select-none transition-colors duration-500 ${
          isAmber ? "text-amber-500" : "text-gray-900 dark:text-gray-50"
        }`}
        style={{ fontSize: "clamp(3rem, 9vw, 7rem)", letterSpacing: "-0.04em" }}
        aria-label="AltBrain — Your Second Brain"
      >
        {heroText}
      </h1>
    </div>
  );
}

// ─── App preview mockup ────────────────────────────────────────────────────────
function AppPreview() {
  return (
    <div className="mx-auto mt-16 max-w-3xl rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-lg overflow-hidden animate-fade-up" style={{ animationDelay: "400ms" }}>
      {/* Window chrome */}
      <div className="flex items-center gap-1.5 border-b border-gray-100 dark:border-gray-800 px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-gray-200 dark:bg-gray-700" />
        <span className="h-3 w-3 rounded-full bg-gray-200 dark:bg-gray-700" />
        <span className="h-3 w-3 rounded-full bg-gray-200 dark:bg-gray-700" />
        <span className="ml-4 text-xs text-gray-400 dark:text-gray-500 font-mono">
          altbrain / Meeting Notes
        </span>
      </div>
      <div className="flex divide-x divide-gray-100 dark:divide-gray-800">
        {/* Sidebar */}
        <aside className="hidden sm:block w-44 shrink-0 p-4 space-y-1">
          <p className="mb-3 text-[10px] font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500">
            Workspaces
          </p>
          {(["Personal", "Work", "Projects"] as const).map((ws, i) => (
            <div
              key={ws}
              className={`flex items-center gap-2 rounded-md px-2 py-1.5 text-xs ${
                i === 1
                  ? "bg-amber-50 dark:bg-amber-950 text-amber-600 dark:text-amber-400 font-medium"
                  : "text-gray-500 dark:text-gray-400"
              }`}
            >
              <span className="text-[10px]">📁</span>
              {ws}
            </div>
          ))}
          <div className="pt-3">
            <p className="mb-2 text-[10px] font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500">
              Pages
            </p>
            {(["Meeting Notes", "Tasks", "Habits"] as const).map((p, i) => (
              <div
                key={p}
                className={`flex items-center gap-2 rounded-md px-2 py-1.5 text-xs ${
                  i === 0
                    ? "bg-amber-50 dark:bg-amber-950 text-amber-600 dark:text-amber-400 font-medium"
                    : "text-gray-500 dark:text-gray-400"
                }`}
              >
                <span className="text-[10px]">{(["📄", "✓", "📊"] as const)[i]}</span>
                {p}
              </div>
            ))}
          </div>
        </aside>
        {/* Content */}
        <main className="flex-1 p-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-1">
            Meeting Notes
          </h2>
          <p className="text-xs text-gray-400 dark:text-gray-500 mb-5">
            Last edited 2 hours ago · #work #meeting
          </p>
          <div className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
            <p className="font-medium text-gray-500 dark:text-gray-400 text-xs uppercase tracking-wide">
              Action Items
            </p>
            {PREVIEW_TASKS.map((item) => (
              <div key={item.text} className="flex items-center gap-2">
                {/* react-best-practices: ternary over && */}
                <span
                  className={`h-3.5 w-3.5 rounded-sm border flex items-center justify-center shrink-0 transition-colors duration-150 ${
                    item.done
                      ? "bg-amber-400 border-amber-400 text-gray-900"
                      : "border-gray-300 dark:border-gray-600"
                  }`}
                >
                  {item.done ? (
                    <svg viewBox="0 0 10 10" className="h-2 w-2" fill="none" stroke="currentColor" strokeWidth={2}>
                      <polyline points="1.5,5 4,7.5 8.5,2" />
                    </svg>
                  ) : null}
                </span>
                <span className={item.done ? "line-through text-gray-400 dark:text-gray-500" : ""}>
                  {item.text}
                </span>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}

// ─── Page ──────────────────────────────────────────────────────────────────────
export default function Home() {
  return (
    <>
      {/*
        interaction-design: CSS animations + prefers-reduced-motion
        design-system: using CSS custom properties where available
      */}
      <style>{`
        @keyframes fade-up {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-up {
          animation: fade-up 0.5s cubic-bezier(0.16, 1, 0.3, 1) both;
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-fade-up { animation: none; }
        }

        /* Blinking text cursor */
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

        /* Dot grid background for hero (frontend-design: atmosphere & depth) */
        .hero-bg {
          background-image: radial-gradient(circle, #e5e7eb 1px, transparent 1px);
          background-size: 24px 24px;
        }
        .dark .hero-bg {
          background-image: radial-gradient(circle, #262626 1px, transparent 1px);
        }
      `}</style>

      <div className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-50">

        {/* Nav */}
        <header className="sticky top-0 z-10 border-b border-gray-100 dark:border-gray-900 bg-white/80 dark:bg-gray-950/80 backdrop-blur-sm">
          <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
            <div className="flex items-center gap-2">
              <BrainIcon className="h-5 w-5 text-amber-500" />
              <span className="text-sm font-semibold tracking-tight">AltBrain</span>
            </div>
            <div className="flex items-center gap-3">
              <Link
                to="/login"
                className="text-sm text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-50 transition-colors duration-150"
              >
                Sign in
              </Link>
              {/* interaction-design: scale microinteraction on CTA */}
              <Link
                to="/signup"
                className="rounded-md bg-gray-900 dark:bg-gray-50 px-3.5 py-1.5 text-sm font-medium text-white dark:text-gray-900 hover:bg-gray-700 dark:hover:bg-gray-200 active:scale-[0.97] transition-all duration-150"
              >
                Get started
              </Link>
            </div>
          </nav>
        </header>

        <main>
          {/* ── Hero: Alt key concept ──────────────────────────────────────── */}
          <section className="border-b border-gray-100 dark:border-gray-900 overflow-hidden">
            <div className="mx-auto max-w-5xl px-6 pt-12 pb-14">

              {/* Label */}
              <p
                className="text-xs font-mono text-gray-400 dark:text-gray-500 mb-6 animate-fade-up"
                style={{ animationDelay: "0ms", letterSpacing: "0.08em" }}
              >
                ALT + BRAIN = ALTBRAIN
              </p>

              {/* Row 1: animated Alt key + typewriter "Brain" */}
              <HeroTypewriter />

              {/* Row 2: tagline left, CTAs right */}
              <div
                className="flex flex-col sm:flex-row sm:items-start justify-between gap-6 animate-fade-up"
                style={{ animationDelay: "160ms" }}
              >
                <div className="space-y-1.5 max-w-sm">
                  <p
                    className="font-medium text-gray-900 dark:text-gray-50"
                    style={{ fontSize: "clamp(0.95rem, 2vw, 1.1rem)", letterSpacing: "-0.01em" }}
                  >
                    Your alternative brain.
                  </p>
                  <p className="text-sm leading-relaxed text-gray-500 dark:text-gray-400">
                    A calm, minimalist workspace for notes, tasks, and structured data.
                    No distractions — just you and your ideas.
                  </p>
                </div>

                <div className="flex gap-3 shrink-0 pt-0.5">
                  <Link
                    to="/signup"
                    className="rounded-md bg-gray-900 dark:bg-gray-50 px-5 py-2.5 text-sm font-medium text-white dark:text-gray-900 hover:bg-gray-700 dark:hover:bg-gray-200 active:scale-[0.97] transition-all duration-150"
                  >
                    Start for free
                  </Link>
                  <Link
                    to="/demo"
                    className="rounded-md border border-gray-200 dark:border-gray-800 px-5 py-2.5 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-900 active:scale-[0.97] transition-all duration-150"
                  >
                    See a demo
                  </Link>
                </div>
              </div>
            </div>
          </section>

          {/* App preview */}
          <section className="mx-auto max-w-5xl px-6 pt-12 pb-4">
            <p className="text-xs font-mono text-gray-400 dark:text-gray-500 mb-5" style={{ letterSpacing: "0.08em" }}>
              PREVIEW
            </p>
            <AppPreview />
          </section>

          {/* Features — staggered entry delay per card */}
          <section className="mx-auto max-w-5xl px-6 py-24">
            <div className="mb-12 text-center">
              <h2
                className="text-2xl font-semibold tracking-tight text-gray-900 dark:text-gray-50 mb-3"
                style={{ letterSpacing: "-0.02em" }}
              >
                Everything you need, nothing you don't
              </h2>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Focused tools for focused thinking.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {FEATURES.map((f, i) => (
                <Feature
                  key={f.title}
                  icon={f.icon}
                  title={f.title}
                  description={f.description}
                  delay={i * 60}
                />
              ))}
            </div>
          </section>

          {/* How it works */}
          <section className="border-t border-gray-100 dark:border-gray-900">
            <div className="mx-auto max-w-5xl px-6 py-24">
              <div className="mb-12 text-center">
                <h2
                  className="text-2xl font-semibold tracking-tight text-gray-900 dark:text-gray-50 mb-3"
                  style={{ letterSpacing: "-0.02em" }}
                >
                  Simple by design
                </h2>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Get from zero to productive in minutes.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
                {STEPS.map(({ step, title, body }, i) => (
                  <div
                    key={step}
                    className="space-y-3 animate-fade-up"
                    style={{ animationDelay: `${i * 100}ms` }}
                  >
                    <span className="text-xs font-mono font-medium text-amber-500">
                      {step}
                    </span>
                    <h3 className="text-base font-semibold text-gray-900 dark:text-gray-50">
                      {title}
                    </h3>
                    <p className="text-sm leading-relaxed text-gray-500 dark:text-gray-400">
                      {body}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* CTA */}
          <section className="border-t border-gray-100 dark:border-gray-900">
            <div className="relative hero-bg overflow-hidden">
              <div className="absolute inset-0 bg-linear-to-b from-white dark:from-gray-950 via-transparent to-white dark:to-gray-950 pointer-events-none" />
              <div className="relative mx-auto max-w-5xl px-6 py-24 text-center">
                <div className="mx-auto flex justify-center mb-6">
                  <BrainIcon className="h-10 w-10 text-amber-500" />
                </div>
                <h2
                  className="text-2xl font-semibold tracking-tight text-gray-900 dark:text-gray-50 mb-3"
                  style={{ letterSpacing: "-0.02em" }}
                >
                  Ready to think differently?
                </h2>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-8 max-w-sm mx-auto">
                  Join people who use AltBrain as their second brain — calm, organized, and always there.
                </p>
                <Link
                  to="/signup"
                  className="inline-flex rounded-md bg-gray-900 dark:bg-gray-50 px-6 py-3 text-sm font-medium text-white dark:text-gray-900 hover:bg-gray-700 dark:hover:bg-gray-200 active:scale-[0.97] transition-all duration-150"
                >
                  Start for free
                </Link>
              </div>
            </div>
          </section>
        </main>

        {/* Footer */}
        <footer className="border-t border-gray-100 dark:border-gray-900">
          <div className="mx-auto max-w-5xl px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-gray-400 dark:text-gray-500">
              <BrainIcon className="h-4 w-4" />
              <span className="text-xs">AltBrain</span>
            </div>
            <p className="text-xs text-gray-400 dark:text-gray-500">
              Your alternative brain. Always on, never loud.
            </p>
          </div>
        </footer>
      </div>
    </>
  );
}
