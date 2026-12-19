"use client";

import { motion, useReducedMotion } from "motion/react";

export default function SignalMonitor() {
  const reduceMotion = useReducedMotion();

  const waveform =
    "M0 29 H28 V12 H54 V45 H82 V29 H112 V8 H138 V45 H164 V29 H194 V17 H220 V40 H248 V29 H278 V7 H304 V48 H332 V29 H360 V15 H386 V43 H414 V29 H444 V10 H470 V46 H498 V29 H530 V19 H560";

  return (
    <div className="mt-4 overflow-hidden rounded-lg border border-white/[0.07] bg-[#040b17]/80 px-3 py-2">
      <div className="mb-1 flex items-center justify-between font-mono text-[8px] tracking-[0.18em] text-slate-500 sm:text-[9px]">
        <span>LIVE SIGNAL MONITOR</span>
        <span className="flex items-center gap-1.5 text-green-300">
          <motion.span
            className="h-1.5 w-1.5 rounded-full bg-green-400"
            animate={reduceMotion ? undefined : { opacity: [0.4, 1, 0.4], scale: [0.9, 1.15, 0.9] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
          NOMINAL
        </span>
      </div>

      <svg
        viewBox="0 0 560 58"
        className="h-12 w-full sm:h-14"
        role="img"
        aria-label="Decorative animated digital signal waveform"
      >
        <defs>
          <linearGradient id="heroSignalGradient" x1="0" x2="1">
            <stop offset="0%" stopColor="#00E5FF" />
            <stop offset="52%" stopColor="#8B5CF6" />
            <stop offset="100%" stopColor="#F472B6" />
          </linearGradient>
        </defs>
        <path
          d="M0 29 H560"
          stroke="#64748b"
          strokeOpacity=".18"
          strokeDasharray="3 7"
          fill="none"
        />
        <motion.path
          d={waveform}
          fill="none"
          stroke="url(#heroSignalGradient)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={false}
          animate={reduceMotion ? undefined : { opacity: [0.65, 1, 0.65] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />
        {!reduceMotion && (
          <circle r="3" fill="#00E5FF">
            <animateMotion dur="5s" repeatCount="indefinite" path={waveform} />
          </circle>
        )}
      </svg>
    </div>
  );
}
