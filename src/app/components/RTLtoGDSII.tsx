
"use client";

import { useEffect, useState } from "react";

const stages = [
  {
    name: "RTL DESIGN",
    subtitle: "Register Transfer Level",
    detail: "Writing synthesizable Verilog / SystemVerilog",
    symbol: "</>",
    color: "#00E5FF",
    code: ["module cpu (", "  input logic clk,", "  input logic [31:0] din,", "  output logic [31:0] dout", ");", "  always_ff @(posedge clk)", "    dout <= din;", "endmodule"],
  },
  {
    name: "SYNTHESIS",
    subtitle: "RTL to Gate-Level Netlist",
    detail: "Logic optimization and technology mapping",
    symbol: "⚙",
    color: "#8B5CF6",
    code: ["RTL INPUT", "      ↓", "Logic Optimization", "      ↓", "Technology Mapping", "      ↓", "GATE-LEVEL NETLIST"],
  },
  {
    name: "VERIFICATION",
    subtitle: "Functional Validation",
    detail: "Simulation, testbenches and waveform analysis",
    symbol: "∿",
    color: "#FACC15",
    code: ["clk   _|‾|_|‾|_|‾|_", "rst_n ‾‾‾|________", "din   _|‾‾|__|‾‾|_", "dout  ___|‾‾|___|‾", "", "✓ ALL TESTS PASSED"],
  },
  {
    name: "FLOORPLANNING",
    subtitle: "Core and I/O Planning",
    detail: "Power planning, utilization and macro placement",
    symbol: "▦",
    color: "#38BDF8",
    code: ["┌──────────────────┐", "│ CPU  │ MEMORY    │", "│──────┼───────────│", "│ GPIO │  LOGIC    │", "│──────┴───────────│", "│     I/O PINS     │", "└──────────────────┘"],
  },
  {
    name: "PLACEMENT",
    subtitle: "Standard Cell Placement",
    detail: "Optimized placement of standard cells",
    symbol: "▦",
    color: "#39FF88",
    code: ["[■][■][■][■][■][■]", "[■][■][■][■][■][■]", "[■][■][■][■][■][■]", "[■][■][■][■][■][■]", "[■][■][■][■][■][■]", "CELL PLACEMENT READY"],
  },
  {
    name: "ROUTING",
    subtitle: "Physical Interconnect",
    detail: "Signal routing, clock routing and optimization",
    symbol: "⌁",
    color: "#F472B6",
    code: ["╔═══╦══════╗", "║ ╔═╝ ╔══╗ ║", "╚═╝ ╔═╝  ║ ║", "╔═══╝ ╔══╝ ║", "╚═════╩════╝", "SIGNAL ROUTING READY"],
  },
  {
    name: "GDSII",
    subtitle: "Final Layout Database",
    detail: "Physical verification and tapeout preparation",
    symbol: "▤",
    color: "#8B5CF6",
    code: ["✓ DRC CHECK", "✓ LVS CHECK", "✓ LAYOUT VERIFIED", "✓ GDSII GENERATED", "", "TAPEOUT READY"],
  },
  {
    name: "FINAL CHIP",
    subtitle: "RTL to Silicon",
    detail: "A complete physical chip design",
    symbol: "▣",
    color: "#00E5FF",
    code: ["┌─────────────────┐", "│  ◈  ◈  ◈  ◈  ◈  │", "│  ◈  SILICON  ◈  │", "│  ◈  ◈  ◈  ◈  ◈  │", "└─────────────────┘", "", "RTL → GDSII  ✓"],
  },
];

export default function RTLtoGDSII() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActive((current) => (current + 1) % stages.length);
    }, 1000);

    return () => window.clearInterval(interval);
  }, []);

  const stage = stages[active];

  return (
    <div className="rtl-flow relative mx-auto w-full max-w-[600px] overflow-hidden rounded-xl border border-cyan-400/20 bg-[#050914] p-4 sm:p-6">
      <div className="absolute inset-0 rtl-grid opacity-40" />

      <div className="relative z-10">
        <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-3 font-mono text-[10px] tracking-[0.16em]">
          <span className="text-cyan-300">ASIC DESIGN FLOW</span>
          <span className="flex items-center gap-2 text-green-300">
            <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />
            PROCESS ACTIVE
          </span>
        </div>

        <div className="relative flex min-h-[260px] flex-col items-center justify-center">
          <div
            key={active}
            className="rtl-stage-card w-full text-center"
            style={{ "--stage-color": stage.color } as React.CSSProperties}
          >
            <div className="mb-3 font-mono text-[10px] tracking-[0.3em] text-slate-500">
              STAGE 0{active + 1} / 08
            </div>

            <div
              className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-xl border text-4xl shadow-[0_0_30px_var(--stage-color)]"
              style={{
                color: stage.color,
                borderColor: `${stage.color}70`,
                background: `${stage.color}12`,
              }}
            >
              {stage.symbol}
            </div>

            <h3
              className="font-mono text-xl font-bold tracking-[0.12em] sm:text-2xl"
              style={{ color: stage.color }}
            >
              {stage.name}
            </h3>

            <p className="mt-2 text-sm font-semibold text-slate-200">
              {stage.subtitle}
            </p>

            <p className="mt-1 text-xs text-slate-400">
              {stage.detail}
            </p>

            <div
              className="mx-auto mt-5 max-w-[390px] rounded-lg border bg-black/50 p-3 text-left font-mono text-[10px] leading-5 sm:text-xs"
              style={{ borderColor: `${stage.color}45` }}
            >
              {stage.code.map((line, index) => (
                <div
                  key={`${active}-${index}`}
                  style={{
                    color: line.includes("✓") || line.includes("PASSED")
                      ? "#39FF88"
                      : stage.color,
                  }}
                >
                  {line || "\u00A0"}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-5">
          <div className="mb-2 flex justify-between font-mono text-[9px] tracking-widest text-slate-500">
            <span>DESIGN PROGRESS</span>
            <span>{Math.round(((active + 1) / stages.length) * 100)}%</span>
          </div>

          <div className="flex gap-1">
            {stages.map((item, index) => (
              <div
                key={item.name}
                className="h-1.5 flex-1 rounded-full transition-all duration-300"
                style={{
                  background: index <= active ? item.color : "#1e293b",
                  boxShadow: index === active ? `0 0 10px ${item.color}` : "none",
                }}
              />
            ))}
          </div>

          <div className="mt-3 flex justify-between font-mono text-[8px] tracking-wider text-slate-500 sm:text-[9px]">
            <span>RTL</span>
            <span>VERIFICATION</span>
            <span>PHYSICAL DESIGN</span>
            <span>GDSII</span>
          </div>
        </div>
      </div>

      <style jsx>{`
        .rtl-flow {
          min-height: 390px;
          box-shadow: 0 0 55px rgba(0, 229, 255, 0.07);
        }

        .rtl-grid {
          background-image:
            linear-gradient(rgba(0, 229, 255, 0.07) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 229, 255, 0.07) 1px, transparent 1px);
          background-size: 28px 28px;
        }

        .rtl-stage-card {
          animation: stage-enter 0.55s ease both;
        }

        @keyframes stage-enter {
          from {
            opacity: 0;
            transform: translateY(12px) scale(0.98);
            filter: blur(4px);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
            filter: blur(0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .rtl-stage-card {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
}
