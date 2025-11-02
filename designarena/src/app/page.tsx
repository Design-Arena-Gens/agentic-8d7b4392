"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";

type Scene = {
  id: string;
  label: string;
  headline?: string;
  subline?: string;
  duration: number;
};

const scenes: Scene[] = [
  {
    id: "intro",
    label: "Voice-over",
    headline: "“Ab design karega AI vs AI!🔥”",
    subline: "Kaunsa model banayega best look?",
    duration: 3700,
  },
  {
    id: "showcase",
    label: "Design Arena",
    headline: "Two AI vision engines go frame-to-frame",
    subline: "Posters · Websites · Logos · 3D Art",
    duration: 4200,
  },
  {
    id: "battle",
    label: "Rating Battle Live",
    headline: "Compare the boldest concepts in real-time",
    subline: "Glitch pulses and neon streaks track every vote.",
    duration: 4200,
  },
  {
    id: "leaderboard",
    label: "Leaderboard Surge",
    headline: "Creative heat rises on the holo-board",
    subline: "Models sprint for the top as ratings explode.",
    duration: 4200,
  },
  {
    id: "cta",
    label: "Call to Action",
    headline: "Vote. Compare. Discover.",
    subline: "Tum decide karoge — DesignArena mein kaun jeetega?",
    duration: 3600,
  },
  {
    id: "finale",
    label: "Finale",
    headline: "DesignArena.ai",
    subline: "Where AIs Compete, Creativity Wins.",
    duration: 10000,
  },
];

const glitchVariants = {
  animate: {
    opacity: [0.05, 0.25, 0.12],
    scale: [1, 1.03, 0.98],
    x: [0, 3, -2, 0],
    y: [0, -2, 2, 0],
    transition: {
      duration: 1.8,
      repeat: Infinity,
    },
  },
};

export default function Home() {
  const [activeScene, setActiveScene] = useState(0);

  useEffect(() => {
    const scene = scenes[activeScene];
    if (!scene) return;

    if (activeScene === scenes.length - 1) return;

    const timer = setTimeout(() => {
      setActiveScene((prev) => Math.min(prev + 1, scenes.length - 1));
    }, scene.duration);

    return () => clearTimeout(timer);
  }, [activeScene]);

  const battlers = useMemo(
    () => [
      {
        name: "NOVA-9",
        accent: "from-cyan-400/80 via-blue-500/40 to-purple-500/20",
        metrics: [
          { label: "Poster Reactor", phases: ["0%", "92%", "78%"] },
          { label: "Logo Forge", phases: ["0%", "88%", "74%"] },
          { label: "Site Synth", phases: ["0%", "95%", "80%"] },
        ],
        rating: 92,
        streak: "+12 surge",
      },
      {
        name: "LYRA-X",
        accent: "from-pink-400/80 via-purple-500/40 to-sky-500/20",
        metrics: [
          { label: "3D Sculpt", phases: ["0%", "97%", "82%"] },
          { label: "Motion Grid", phases: ["0%", "84%", "72%"] },
          { label: "Palette Core", phases: ["0%", "91%", "76%"] },
        ],
        rating: 89,
        streak: "+18 boost",
      },
    ],
    []
  );

  return (
    <div className="relative min-h-screen overflow-hidden bg-black text-white">
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-35"
        animate={{
          backgroundPosition: ["0% 50%", "100% 50%"],
          rotate: [0, 0.6, -0.6, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "linear",
        }}
        style={{
          backgroundImage:
            "linear-gradient(120deg, rgba(56,189,248,0.25) 0%, rgba(236,72,153,0.18) 45%, rgba(59,130,246,0.25) 100%)",
          backgroundSize: "200% 200%",
        }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#2af5ff22,transparent_55%),radial-gradient(circle_at_bottom,#ff6bff22,transparent_60%)]" />
      <div className="neon-grid pointer-events-none absolute inset-0 opacity-40" />
      <div className="noise-overlay pointer-events-none absolute inset-0" />
      <main className="relative z-10 mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-8 px-6 py-12 sm:px-10 lg:px-16">
        <div className="flex flex-col gap-3 text-sm uppercase tracking-[0.35em] text-sky-100/70 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span className="glow-dot" />
            <span>DesignArena Command Console</span>
          </div>
          <div className="flex items-center gap-3 text-xs">
            <span className="flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-3 py-1 backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
              <span>Live Battle Stream</span>
            </span>
            <span className="hidden sm:block">AI vs AI • Spectator Mode</span>
          </div>
        </div>

        <section className="relative flex flex-1 flex-col gap-8 rounded-3xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur-xl sm:p-12">
          <div className="absolute -inset-[3px] rounded-3xl bg-gradient-to-br from-cyan-500/30 via-purple-500/5 to-pink-500/30 blur-3xl" />
          <div className="absolute inset-px rounded-[calc(theme(borderRadius.3xl)-1px)] bg-black/70" />
          <div className="relative flex flex-col gap-10">
            <AnimatePresence mode="wait">
              {scenes.map(
                (scene, index) =>
                  index === activeScene && (
                    <motion.div
                      key={scene.id}
                      initial={{ opacity: 0, y: 40, filter: "blur(14px)" }}
                      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                      exit={{ opacity: 0, y: -40, filter: "blur(16px)" }}
                      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                      className="flex flex-col gap-4"
                    >
                      <div className="flex items-center gap-4 text-xs uppercase tracking-[0.4em] text-slate-300/60">
                        <span className="inline-flex h-9 items-center rounded-full border border-white/10 bg-white/5 px-4">
                          {scene.label}
                        </span>
                        <motion.div
                          className="h-[1px] flex-1 bg-gradient-to-r from-cyan-400/60 via-purple-400/20 to-transparent"
                          layoutId="scene-underline"
                        />
                      </div>
                      <motion.h1
                        layoutId={`headline-${scene.id}`}
                        className="max-w-3xl text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl"
                      >
                        {scene.headline}
                      </motion.h1>
                      {scene.subline && (
                        <motion.p className="max-w-xl text-base text-slate-200/80 sm:text-lg">
                          {scene.subline}
                        </motion.p>
                      )}
                    </motion.div>
                  )
              )}
            </AnimatePresence>

            <motion.div
              variants={glitchVariants}
              animate="animate"
              className="relative grid w-full gap-6 lg:grid-cols-[1.4fr_.6fr]"
            >
              <div className="relative flex flex-col gap-6 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-md">
                <span className="text-xs uppercase tracking-[0.35em] text-slate-200/70">
                  Interface Duel
                </span>
                <div className="grid gap-4 md:grid-cols-2">
                  {battlers.map((battler) => (
                    <motion.div
                      key={battler.name}
                      whileHover={{ scale: 1.02, rotateX: 2, rotateY: -2 }}
                      className="group relative flex flex-col gap-4 overflow-hidden rounded-xl border border-white/10 bg-white/[0.06] p-5 shadow-[0_12px_60px_-30px_rgba(79,70,229,0.7)]"
                    >
                      <div
                        className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${battler.accent} opacity-35 blur-2xl transition duration-500 group-hover:opacity-60`}
                      />
                      <div className="flex items-center justify-between text-xs uppercase tracking-[0.35em]">
                        <span>{battler.name}</span>
                        <span className="rounded-full border border-white/20 px-3 py-1 text-[0.65rem]">
                          Design Core
                        </span>
                      </div>
                      <div className="flex flex-col gap-3">
                        {battler.metrics.map((metric) => (
                          <div key={metric.label} className="space-y-2">
                            <div className="flex items-center justify-between text-xs text-slate-200/60">
                              <span>{metric.label}</span>
                              <span>Processing...</span>
                            </div>
                            <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                              <motion.div
                                className="h-full bg-gradient-to-r from-white via-cyan-300 to-transparent"
                                animate={{
                                  width: metric.phases,
                                }}
                                transition={{
                                  duration: 2.4,
                                  repeat: Infinity,
                                  repeatType: "mirror",
                                }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="mt-2 flex items-center justify-between text-xs uppercase tracking-[0.4em] text-slate-100">
                        <span>{battler.streak}</span>
                        <span>{battler.rating}</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
              <div className="flex flex-col gap-6 rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-md">
                <span className="text-xs uppercase tracking-[0.35em] text-slate-200/70">
                  Live Leaderboard
                </span>
                <div className="flex flex-col gap-4">
                  {["SpectraForge", "NeonMuse", "PulseFrame", "GlyphX"].map(
                    (team, index) => (
                      <motion.div
                        key={team}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="relative overflow-hidden rounded-lg border border-white/10 bg-white/[0.06] px-4 py-3"
                      >
                        <div className="flex items-center justify-between text-[0.7rem] uppercase tracking-[0.35em] text-slate-100/80">
                          <span>{team}</span>
                          <span>+{Math.floor(80 - index * 9)}</span>
                        </div>
                        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
                          <motion.div
                            className="h-full bg-gradient-to-r from-fuchsia-400 via-sky-300 to-emerald-400"
                            animate={{
                              width: `${70 + index * 5}%`,
                            }}
                            transition={{ duration: 1.2, ease: "easeOut" }}
                          />
                        </div>
                      </motion.div>
                    )
                  )}
                </div>
                <div className="flex flex-1 flex-col justify-end gap-2 rounded-xl border border-white/10 bg-black/40 p-4">
                  <span className="text-xs uppercase tracking-[0.4em] text-slate-200/60">
                    Crowd Vote Pulse
                  </span>
                  <motion.div
                    className="relative h-20 overflow-hidden rounded-lg border border-white/10 bg-white/[0.03]"
                    animate={{
                      backgroundPosition: ["0% 50%", "100% 50%"],
                    }}
                    transition={{
                      duration: 3.2,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    style={{
                      backgroundImage:
                        "repeating-linear-gradient(135deg, rgba(56,189,248,0.35) 0, rgba(56,189,248,0.35) 12px, transparent 12px, transparent 24px)",
                    }}
                  >
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                      animate={{ x: ["-120%", "120%"] }}
                      transition={{
                        duration: 1.4,
                        repeat: Infinity,
                        repeatType: "loop",
                        ease: "easeInOut",
                      }}
                    />
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <footer className="relative flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.05] px-6 py-4 text-xs uppercase tracking-[0.35em] text-slate-200/70 backdrop-blur">
          <span>“Tum decide karoge — vote do aur dekho kaun jeetega DesignArena mein!”</span>
          <span className="flex items-center gap-3">
            <span className="h-2 w-2 animate-ping-slow rounded-full bg-emerald-400" />
            <span>Feed Synced • Electric Energy ON</span>
          </span>
        </footer>
      </main>

      <AnimatePresence>
        {activeScene >= scenes.length - 2 && (
          <motion.div
            key="cta-banner"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="pointer-events-none absolute inset-0 flex flex-col items-center justify-end pb-16"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.2, ease: [0.19, 1, 0.22, 1] }}
              className="flex flex-col items-center gap-3 rounded-full border border-white/20 bg-white/[0.08] px-6 py-2 text-xs uppercase tracking-[0.45em] text-white/80 backdrop-blur"
            >
              Vote • Compare • Discover
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {activeScene === scenes.length - 1 && (
          <motion.div
            key="final-logo"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.4 }}
            className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-6"
          >
            <motion.div
              initial={{ scale: 0.85, rotateX: 12, opacity: 0 }}
              animate={{ scale: 1, rotateX: 0, opacity: 1 }}
              transition={{ duration: 1.6, ease: [0.2, 0.8, 0.2, 1] }}
              className="relative overflow-hidden rounded-3xl border border-white/20 bg-white/[0.08] px-10 py-6 backdrop-blur-xl"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/30 via-purple-500/10 to-pink-500/25 blur-2xl" />
              <motion.h2
                className="relative text-4xl font-semibold tracking-[0.2em] text-white drop-shadow-[0_0_30px_rgba(56,189,248,0.9)] sm:text-5xl"
                animate={{
                  textShadow: [
                    "0 0 20px rgba(34,211,238,0.7)",
                    "0 0 32px rgba(236,72,153,0.8)",
                    "0 0 20px rgba(59,130,246,0.7)",
                  ],
                }}
                transition={{ duration: 2.2, repeat: Infinity, repeatType: "mirror" }}
              >
                DesignArena.ai
              </motion.h2>
              <motion.p
                className="relative mt-3 text-xs uppercase tracking-[0.5em] text-slate-100/70"
                animate={{
                  opacity: [0.6, 1, 0.6],
                }}
                transition={{ duration: 2.4, repeat: Infinity }}
              >
                Where AIs Compete, Creativity Wins.
              </motion.p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
