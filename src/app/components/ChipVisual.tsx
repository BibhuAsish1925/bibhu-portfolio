"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";

type ChipVisualProps = {
  src?: string;
  alt?: string;
};

export default function ChipVisual({
  // src = "/RTL to GDSII_ From Code to Silicon.png",
  // src = "/semiconductor-chip.png",
  src = "/semiconductor-chip1.jpg",
  alt = "Semiconductor processor chip",
}: ChipVisualProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className="relative isolate mx-auto w-full max-w-[560px]"
      style={{ perspective: 1100 }}
      initial={false}
      animate={
        reduceMotion
          ? undefined
          : { y: [0, -8, 0], rotateX: [0, 1.5, 0], rotateY: [-1.5, 1.5, -1.5] }
      }
      transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
    >
      {/* Soft halo behind the package */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-[12%] -z-10 rounded-full bg-cyan-400/30 blur-[72px]"
        animate={reduceMotion ? undefined : { opacity: [0.48, 0.92, 0.48], scale: [0.9, 1.08, 0.9] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Fine circuit traces around the chip */}
      <svg
        aria-hidden="true"
        viewBox="0 0 640 440"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full overflow-visible"
        fill="none"
      >
        <g stroke="#00E5FF" strokeOpacity=".62" strokeWidth="1.2">
          <path d="M18 105H105L132 132H180" />
          <path d="M0 315H92L125 282H170" />
          <path d="M460 120H515L544 91H630" />
          <path d="M470 320H525L555 350H640" />
          <path d="M320 10V55L345 80" />
          <path d="M320 430V385L345 360" />
        </g>
        <g fill="#00E5FF">
          {[[18,105],[180,132],[0,315],[170,282],[630,91],[470,120],[640,350],[470,320],[320,10],[345,80],[320,430],[345,360]].map(([cx, cy], i) => (
            <motion.circle
              key={i}
              cx={cx}
              cy={cy}
              r="2.5"
              animate={reduceMotion ? undefined : { opacity: [0.25, 1, 0.25], scale: [0.8, 1.4, 0.8] }}
              transition={{ duration: 2.4 + (i % 3) * 0.5, repeat: Infinity, delay: i * 0.12 }}
            />
          ))}
        </g>
        {!reduceMotion && (
          <g fill="#8B5CF6">
            <circle r="3">
              <animateMotion dur="4.8s" repeatCount="indefinite" path="M18 105H105L132 132H180" />
            </circle>
            <circle r="3">
              <animateMotion dur="5.6s" repeatCount="indefinite" path="M630 91H544L515 120H460" />
            </circle>
            <circle r="3">
              <animateMotion dur="5.2s" repeatCount="indefinite" path="M0 315H92L125 282H170" />
            </circle>
          </g>
        )}
      </svg>

      {/* Chip image with layered edge lighting */}
      <div className="relative z-10 rounded-[28px] p-[1px]">
        <motion.div
          aria-hidden="true"
          className="absolute -inset-px rounded-[28px] bg-gradient-to-br from-cyan-200/95 via-violet-400/70 to-pink-300/85 blur-[1px]"
          animate={reduceMotion ? undefined : { opacity: [0.72, 1, 0.72] }}
          transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="relative overflow-hidden rounded-[27px] border border-cyan-200/45 bg-[#06101f]/90 shadow-[0_18px_70px_rgba(0,229,255,0.22),inset_0_0_35px_rgba(56,189,248,0.12)]">
          <div className="pointer-events-none absolute inset-0 z-10 bg-[linear-gradient(115deg,transparent_20%,rgba(0,229,255,0.14)_48%,transparent_72%)]" />
          <Image
            src={src}
            alt={alt}
            width={1100}
            height={820}
            priority
            className="relative z-0 h-auto w-full object-contain drop-shadow-[0_0_30px_rgba(0,229,255,0.34)]"
          />
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 z-20 h-px bg-gradient-to-r from-transparent via-cyan-300 to-transparent"
            animate={reduceMotion ? undefined : { y: ["0%", "410px", "0%"], opacity: [0.15, 0.9, 0.15] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </div>
    </motion.div>
  );
}
