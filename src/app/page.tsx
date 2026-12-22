"use client";

import { motion } from "motion/react";
import CircuitBackground from "./components/CircuitBackground";
import { useEffect, useState } from "react";
import ChipVisual from "./components/ChipVisual";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

const navItems = [
  "Home",
  "About",
  "Skills",
  "Projects",
  "Practice",
  "Experience",
  "Certifications",
  "Education",
  "Research",
  "Contact",
];

const skillGroups = [
  ["Digital Design & RTL Development", "Digital Logic Design · CMOS Fundamentals · Verilog · SystemVerilog · RTL Design · RTL Simulation · Combinational and Sequential Circuits · FSM Design · Pipelined Architecture", "#00E5FF"],
  ["Design Verification & Debugging", "SystemVerilog Assertions (SVA) · Constrained-Random Verification · Functional Coverage · Testbench Development · OOP Concepts · Virtual Interfaces · Mailboxes · Semaphores · Debugging · Waveform Analysis · RTL Linting", "#8B5CF6"],
  ["ASIC Design & Physical Implementation", "RTL-to-GDSII · Logic Synthesis · Static Timing Analysis (STA) · Setup/Hold Timing · Floorplanning · Placement and Routing · Clock Tree Synthesis (CTS) · PPA Analysis · IR-Drop Analysis · GDSII Generation", "#38BDF8"],
  ["CMOS & Memory Circuit Design", "SRAM · 6T/7T SRAM · Transistor-Level Simulation · Schematic Design · Full-Custom Layout · Sense Amplifier · Precharge Circuit · Write Driver · Row Decoder · Static Noise Margin (SNM) · Power and Delay Analysis · PVT Analysis · Monte Carlo Simulation", "#F472B6"],
  ["SoC Design & Communication Protocols", "SoC Integration · AXI4-Lite · APB · AHB · UART · SPI · I2C · Memory-Mapped Peripherals · Address Decoding · Bus Interconnect", "#FACC15"],
  ["Analog Circuit Design & Simulation", "Analog Circuit Fundamentals · Amplifier Design · Common-Source Amplifier · Telescopic Cascode Amplifier · AC Analysis · Transient Analysis · Circuit Characterization", "#39FF88"],
  ["Electronic Design Automation Tools", "Synopsys VCS · Design Compiler · ICC2 · Cadence Virtuoso · Xcelium · Innovus · Xilinx Vivado · QuestaSim · Verilator · Icarus Verilog · Yosys · OpenROAD · OpenLane · Magic · KLayout · Netgen · Ngspice · Xschem · Siliwiz", "#38BDF8"],
  ["Programming & Scripting", "C · C++ · Python · Tcl · MATLAB · Linux · Git · GitHub · Script-Based Workflow Automation", "#8B5CF6"],
  ["Embedded Systems & Hardware", "ESP32 · Arduino IDE · Microcontroller Fundamentals · Sensor Interfacing · GPIO Interfacing · Embedded Systems Fundamentals", "#FACC15"],
];

const projects = [
  {
    no: "01",
    title: "5-Stage Pipelined 64-Bit ALU from RTL to GDSII",
    categories: ["DIGITAL DESIGN", "ASIC DESIGN"],
    description: "Implemented a 64-bit 5-stage pipelined ALU from RTL to GDSII, covering SystemVerilog design, functional verification, FPGA analysis, ASIC synthesis, SKY130A physical design, timing analysis, and physical verification.",
    tags: ["SystemVerilog", "OpenLane", "RTL-to-GDSII"],
    color: "#00E5FF",
    link: "https://github.com/BibhuAsish1925/Designing-and-Optimizing-a-5-Stage-Pipelined-64-Bit-ALU-from-RTL-to-GDSII.git"
  },
  {
    no: "02",
    title: "AXI4-Lite RTL Subsystem with RAM and GPIO Peripherals",
    categories: ["ASIC DESIGN", "DIGITAL DESIGN"],
    description: "Developed a SystemVerilog AXI4-Lite subsystem with memory-mapped RAM and GPIO peripherals, covering protocol verification, ASIC synthesis, timing analysis, and synthesized-netlist validation.",
    tags: ["SystemVerilog", "Xilix Vivado", "Verilator Lint"],
    color: "#8B5CF6",
    link: "https://github.com/BibhuAsish1925/AXI4-Lite-ASIC-RTL-Subsystem-with-RAM-and-GPIO-Peripherals.git"
  },
  {
    no: "03",
    title: "Power-Efficient 16x8 7T-SRAM Array Design and Layout Implementation",
    categories: ["ANALOG IC DESIGN", "MEMORY DESIGN", "LOW-POWER DESIGN"],
    description: "Designed and implemented a 16×8 7T SRAM array in 180nm CMOS using Cadence Virtuoso, including memory cells, peripheral circuits, custom layout, and DRC/LVS verification.",
    tags: ["SRAM Memory Architecture", "Cadence Virtuoso", "Netgen"],
    color: "#FACC15",
    link: "https://github.com/BibhuAsish1925/Power-Efficient-16x8-SRAM-Array-Design-and-Layout-Implementation-using-a-Low-Power-7T-SRAM-Cell.git"
  },
  {
    no: "04",
    title: "MEMS Microphone Analog Front-End IC Design",
    categories: ["ANALOG IC DESIGN", "CMOS"],
    description: "Designed a MEMS microphone analog front-end using Xschem, Ngspice, Magic and Netgen covering microphone modeling, op-amp simulation, schematic development, and layout preparation.",
    tags: ["CMOS", "Xschem", "Ngspice", "Magic"],
    color: "#F472B6",
    link: "https://github.com/BibhuAsish1925/MEMS-Microphone-Analog-Front-End-IC-Design.git"
  },
  {
    no: "05",
    title: "Power-efficient Approximate Multiplier via Clock-gating",
    categories: ["LOW-POWER DESIGN", "DIGITAL DESIGN"],
    description: "Designed a power-efficient approximate multiplier using Verilog, clock gating, and optimized adder architectures, exploring hierarchical implementations and power-area-delay-accuracy trade-offs.",
    tags: ["Verilog", "Low Power", "Xilix Vivado"],
    color: "#39FF88",
    link: "https://github.com/BibhuAsish1925/Power-efficient-Approximate-Multiplier-via-Clock-gating.git"
  },
  {
    no: "06",
    title: "Dual Ultrasonic sensor based Obstacle detection and avoidance robot",
    categories: ["EMBEDDED SYSTEMS"],
    description: "Developed an ESP32-based autonomous robot using dual ultrasonic sensors and servo-driven radar scanning for obstacle detection, avoidance, and intelligent navigation.",
    tags: ["ESP32", "Arduino IDE", "Embedded C"],
    color: "#38BDF8",
    link: "https://github.com/BibhuAsish1925/Dual-Ultrasonic-sensor-based-Obstacle-detection-and-avoidance-robot.git"
  },
  {
    no: "07",
    title: "ESP32-Based Health Monitoring System",
    categories: ["EMBEDDED SYSTEMS"],
    description: "Developed an ESP32-based IoT health monitoring system to track heart rate, SpO₂, temperature, humidity, and skin dryness, with OLED, serial, and Blynk dashboard output.",
    tags: ["ESP32", "Arduino IDE", "Embedded C"],
    color: "#FB923C",
    link: "https://github.com/BibhuAsish1925/ESP-32-based-Health-Monitoring-Mini-Project",
  },
];

const labs = [
  { no: "01", title: "SystemVerilog & UVM — My Learning Journey", subtitle: "DESIGN & VERIFICATION", description: "A structured learning journey exploring SystemVerilog concepts and UVM fundamentals for developing reusable verification environments.", topics: ["Data Types", "Interfaces", "Assertions", "Randomization", "UVM Fundamentals"], link: "https://github.com/BibhuAsish1925/SystemVerilog-and-UVM-Practice-journey", label: "View SystemVerilog & UVM Repository" },
  { no: "02", title: "TCL & Automation", subtitle: "EDA SCRIPTING", description: "A practical journey into TCL scripting, command execution, and automation concepts relevant to semiconductor design and EDA workflows.", topics: ["TCL Basics", "EDA Commands", "Scripting", "Flow Automation"], link: "https://github.com/BibhuAsish1925/Tcl-Scripting-and-EDA-Journey", label: "View TCL Repository" },
  { no: "03", title: "Advanced RTL Design Practice Journey", subtitle: "ADVANCED DIGITAL DESIGN", description: "A structured journey through RTL design, arithmetic circuits, sequential systems, advanced datapaths, cryptographic hardware, and verification concepts through practical implementations.", topics: ["Digital Logic", "Arithmetic Circuits", "Sequential Systems", "Advanced Datapaths", "Cryptographic Hardware", "UVM-based Verification"], link: "https://github.com/BibhuAsish1925/Advanced-RTL-Design-Practice-Journey", label: "View Advanced RTL Repository" },
  { no: "04", title: "Verilog Practice", subtitle: "RTL DEVELOPMENT", description: "A collection of Verilog implementations covering basic digital circuits, combinational and sequential logic, counters, registers, and finite state machines.", topics: ["Combinational Logic", "Sequential Logic", "FSM", "Testbenches"], link: "https://github.com/BibhuAsish1925/Verilog-codes-for-basic-digital-circuits-DVLSI", label: "View Verilog Repository" },
  { no: "05", title: "Verilog Mini Projects", subtitle: "PRACTICAL RTL IMPLEMENTATIONS", description: "A collection of hands-on Verilog mini-projects demonstrating the application of digital design concepts through practical hardware implementations.", topics: ["Verilog", "RTL Design", "Digital Systems", "Mini Projects"], link: "https://github.com/BibhuAsish1925/Verilog-Mini-Projects---Bibhu-Asish-Panda", label: "View Verilog Mini Projects" },
];

const experience = [
  /*{ type: "VLSI VERIFICATION INTERNSHIP / TRAINING", title: "VLSI Verification", org: "Maven Silicon · Bengaluru", text: "Completed structured training in Verilog, SystemVerilog, and foundational UVM concepts. Developed an understanding of RTL verification methodologies, testbench development, and the fundamentals of functional verification in digital design.", color: "#00E5FF" },*/
  { type: "ANALOG IC DESIGN INTERNSHIP", title: "Analog IC Design Intern", org: "Silicon University · Bhubaneswar", text: "Worked on analog integrated circuit design through a MEMS microphone Analog Front-End project. Explored analog CMOS circuit design, schematic development, circuit simulation, and performance analysis using EDA tools.", color: "#F472B6" },
  { type: "DIGITAL CMOS VLSI INTERNSHIP", title: "Digital CMOS VLSI Design and Verification Intern", org: "Silicon University · Bhubaneswar", text: "Gained foundational knowledge of digital CMOS VLSI design and verification. Learned Verilog HDL and basic RTL design concepts, including the development and simulation of digital logic circuits.", color: "#8B5CF6" },
  { type: "CLOUD TECHNOLOGY INTERNSHIP", title: "AWS Masters Intern", org: "Ingenious-Tech World", text: "Completed introductory training in Amazon Web Services (AWS), gaining exposure to cloud computing concepts and the AWS environment, along with its basic services and applications.", color: "#FACC15" },
];


const certificates = [
  {
    no: "01",
    title: "Best Final Year VLSI Project – 1st Position",
    type: "PROJECT AWARD · 1ST POSITION",
    org: "Silicon University, Bhubaneswar",
    description: "Secured 1st position for the final-year 16×8 7T SRAM Array Design and Implementation project.",
    pdf: "/certificates/Best%20Final%20Year%20VLSI%20Project%20-%201st%20Position.pdf",
  },
  {
    no: "02",
    title: "Best Final Year Project – 3rd Position",
    type: "PROJECT AWARD · 3RD POSITION",
    org: "Silicon University, Bhubaneswar",
    description: "Secured 3rd position for the final-year 16×8 7T SRAM Array Design and Implementation project.",
    pdf: "/certificates/Best%20Final%20Year%20Project%20-%203rd%20Position.pdf",
  },
  {
    no: "03",
    title: "VLSI Verification – Verilog, SystemVerilog & UVM Basics",
    type: "CERTIFICATE OF COMPLETION",
    org: "Maven Silicon, Bengaluru",
    description: "Completed learning in Verilog, full SystemVerilog, and fundamental UVM concepts.",
    pdf: "/certificates/782206_VLSI%20Verification_Bibhu%20Asish%20Panda.pdf",
  },
  {
    no: "04",
    title: "VLSI Verification – Campus Connect",
    type: "INTRODUCTORY TRAINING",
    org: "Maven Silicon, Bengaluru",
    description: "Fundamental introductory course in VLSI verification, providing a foundation for advanced verification learning.",
    pdf: "/certificates/275640_VLSI%20Verification%20-%20Campus%20Connect_Bibhu%20Asish%20Panda.pdf",
  },
  {
    no: "05",
    title: "Analog IC Design Summer Internship",
    type: "SUMMER INTERNSHIP · 2025",
    org: "Silicon University, Bhubaneswar",
    description: "Worked on an analog IC design project involving a MEMS microphone.",
    pdf: "/certificates/Analog%20IC%20Design%20Summer%20Internship%20-%202025.pdf",
  },
  {
    no: "06",
    title: "Digital CMOS VLSI Design and Verification",
    type: "SUMMER INTERNSHIP · 2024",
    org: "Silicon University, Bhubaneswar",
    description: "Learned Verilog concepts and developed basic RTL designs.",
    pdf: "/certificates/Digital%20CMOS%20VLSI%20design%20and%20Verification%20Summer%20Internship-2024.pdf",
  },
  {
    no: "07",
    title: "MATLAB Fundamentals",
    type: "TECHNICAL CERTIFICATION",
    org: "MATLAB",
    description: "Completed the MATLAB Fundamentals learning course.",
    pdf: "/certificates/MATLAB%20Fundamentals.pdf",
  },
  {
    no: "08",
    title: "MATLAB Onramp",
    type: "ONLINE COURSE",
    org: "MathWorks",
    description: "Completed the introductory MATLAB Onramp course.",
    pdf: "/certificates/MATLAB%20Onramp.pdf",
  },
  {
    no: "09",
    title: "The Joy of Computing Using Python",
    type: "NPTEL · UNIVERSITY MOOC",
    org: "NPTEL",
    description: "Completed as part of the university's online MOOC coursework.",
    pdf: "/certificates/The%20Joy%20of%20Coumputing%20Using%20Python%20-%20NPTEL.pdf",
  },
  {
    no: "10",
    title: "Introduction to Industry 4.0 and Industrial Internet of Things",
    type: "NPTEL · UNIVERSITY MOOC",
    org: "NPTEL",
    description: "Completed as part of the university's online MOOC coursework.",
    pdf: "/certificates/Introduction%20to%20Industry%204.0%20and%20Industrial%20internet%20of%20Things%20-%20NPTEL.pdf",
  },
  {
    no: "11",
    title: "AWS Masters Summer Internship",
    type: "SUMMER INTERNSHIP · 2023",
    org: "Ingenious-Tech World",
    description: "Gained introductory exposure to the AWS environment and its fundamentals.",
    pdf: "/certificates/AWS%20Masters%20Summer%20Internship%20-%202023.pdf",
  },
];


const interests = [
  ["Advanced RTL Design", "Efficient digital architectures, pipelining, FSM design, and RTL optimization.", "DIGITAL DESIGN", "#00E5FF"],
  ["Functional Verification", "SystemVerilog, assertions, constrained-random testing, and verification methodologies.", "VERIFICATION", "#8B5CF6"],
  ["Low-Power VLSI", "Power-aware architectures, clock gating, and energy-efficient digital circuits.", "LOW POWER", "#39FF88"],
  ["Memory Architecture", "SRAM design, memory cells, stability, and power-performance trade-offs.", "MEMORY DESIGN", "#F472B6"],
  ["Physical Design", "RTL-to-GDSII implementation, timing analysis, and physical design optimization.", "ASIC IMPLEMENTATION", "#38BDF8"],
  ["Analog & Mixed-Signal Design", "CMOS circuits, analog front-ends, and transistor-level circuit exploration.", "CIRCUIT DESIGN", "#FACC15"],
];


function SectionHeading({ index, eyebrow, title }: { index: string; eyebrow: string; title: string }) {
  return (
    <div className="mb-12">
      <p className="mb-3 font-mono text-xs tracking-[0.28em] text-sky-300">
        {index} / {eyebrow}
      </p>

      <h2 className="section-heading signal-text text-3xl font-bold tracking-tight md:text-5xl">
        {title}
      </h2>

      <div className="section-line mt-6 w-28" />
    </div>
  );
}


function Panel({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`tech-panel rounded-2xl ${className}`}>{children}</div>;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState("home");
  const [activeProjectFilter, setActiveProjectFilter] = useState("ALL");

  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(max > 0 ? (window.scrollY / max) * 100 : 0);
    };
    window.addEventListener("scroll", update, { passive: true });
    update();
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveSection(entry.target.id);
      });
    }, { rootMargin: "-30% 0px -60% 0px" });

    ["home", "about", "skills", "projects", "practice", "experience", "certifications", "education", "research", "contact"].forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050914] text-white">
      <div className="fixed left-0 top-0 z-[100] h-1 w-full bg-white/5">
        <div className="h-full bg-gradient-to-r from-cyan-400 via-violet-400 to-pink-400 shadow-[0_0_12px_#00E5FF]" style={{ width: `${scrollProgress}%` }} />
      </div>

      <div className="pointer-events-none fixed inset-0 z-0 technical-grid opacity-70" />
      <CircuitBackground />
      <div className="pointer-events-none fixed inset-0 z-0 bg-gradient-to-b from-[#050914]/10 via-transparent to-[#050914]/70" />

      <div className="relative z-10">
        
<nav className="fixed top-0 z-50 w-full border-b border-sky-300/10 bg-[#050914]/90 px-4 py-4 backdrop-blur-xl md:px-8">
  <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
    {/* Logo */}
    <a
      href="#home"
      className="shrink-0 font-mono text-2xl font-bold tracking-wider text-cyan-300"
    >
      BP<span className="text-pink-400">.</span>
    </a>

    {/* Desktop navigation */}
    <div className="hidden items-center gap-3 lg:flex xl:gap-5">
      {navItems.map((item) => {
        const sectionId = item.toLowerCase();

        return (
          <a
            key={item}
            href={`#${sectionId}`}
            className={`whitespace-nowrap rounded-md px-2 py-2 text-xs transition-colors ${
              activeSection === sectionId
                ? "text-cyan-300"
                : "text-slate-300 hover:text-cyan-200"
            }`}
          >
            {item}
          </a>
        );
      })}
    </div>

    {/* Connect button */}
    <a
      href="#contact"
      className="hidden shrink-0 rounded-lg border border-cyan-300/30 px-3 py-2 text-xs text-cyan-200 transition hover:bg-cyan-300/10 xl:block"
    >
      LET'S CONNECT ↗
    </a>

    {/* Mobile menu button */}
    <button
      onClick={() => setMenuOpen(!menuOpen)}
      className="text-2xl text-cyan-300 lg:hidden"
      aria-label="Toggle navigation menu"
      aria-expanded={menuOpen}
    >
      {menuOpen ? "×" : "☰"}
    </button>
  </div>

  {/* Mobile navigation */}
  {menuOpen && (
    <div className="mx-auto mt-4 flex max-w-7xl flex-col gap-3 border-t border-white/10 pt-4 lg:hidden">
      {navItems.map((item) => {
        const sectionId = item.toLowerCase();

        return (
          <a
            key={item}
            href={`#${sectionId}`}
            onClick={() => setMenuOpen(false)}
            className={`py-1 text-sm transition-colors ${
              activeSection === sectionId
                ? "text-cyan-300"
                : "text-slate-300 hover:text-cyan-200"
            }`}
          >
            {item}
          </a>
        );
      })}
    </div>
  )}
</nav>


        


{/* HERO */}
<section
  id="home"
  className="relative flex min-h-screen scroll-mt-24 items-center overflow-hidden px-6 pb-16 pt-28 md:px-12 lg:px-16"
>
  {/* BACKGROUND GLOW */}
  <div className="pointer-events-none absolute left-[10%] top-[20%] h-72 w-72 rounded-full bg-cyan-400/[0.07] blur-[110px]" />
  <div className="pointer-events-none absolute right-[10%] top-[20%] h-80 w-80 rounded-full bg-violet-500/[0.08] blur-[120px]" />

  <div className="mx-auto grid w-full max-w-7xl items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">

    {/* LEFT: SEMICONDUCTOR VISUAL */}
    <motion.div
      initial={{ opacity: 0, scale: 0.94, y: 22 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.9, delay: 0.2 }}
      className="relative order-1 mx-auto w-full max-w-2xl"
    >
      <div className="absolute inset-12 rounded-full bg-cyan-400/[0.09] blur-[100px]" />

      <Panel className="relative overflow-hidden p-4 shadow-[0_0_65px_rgba(0,229,255,0.06)] sm:p-6">

        {/* PANEL HEADER */}
        <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-3 font-mono text-[10px] tracking-[0.16em] sm:text-xs">
          <span className="flex items-center gap-2 text-green-300">
            <span className="signal-pulse h-2 w-2 rounded-full bg-green-400" />
            SYSTEM ACTIVE
          </span>
        </div>

        {/* CHIP VISUAL AND CIRCUIT TRACES */}
        <div className="relative">
          <svg
            viewBox="0 0 600 390"
            className="pointer-events-none absolute inset-0 z-10 h-full w-full"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="traceGradient">
                <stop stopColor="#00E5FF" />
                <stop offset=".5" stopColor="#8B5CF6" />
                <stop offset="1" stopColor="#F472B6" />
              </linearGradient>
            </defs>

            <path
              d="M0 90 H85 V125 H145 M600 90 H520 V125 H455 M0 300 H80 V265 H145 M600 300 H520 V265 H455"
              fill="none"
              stroke="url(#traceGradient)"
              strokeWidth="1.5"
              opacity=".45"
            />

            <circle r="3" fill="#00E5FF">
              <animateMotion
                dur="5s"
                repeatCount="indefinite"
                path="M0 90 H85 V125 H145"
              />
            </circle>

            <circle r="3" fill="#F472B6">
              <animateMotion
                dur="6s"
                repeatCount="indefinite"
                path="M600 300 H520 V265 H455"
              />
            </circle>
          </svg>

          <ChipVisual />
        </div>

        {/* CHIP INFORMATION */}
        <div className="mt-3 grid grid-cols-3 gap-2 border-t border-white/10 pt-4 text-center font-mono">
          {[
            ["DESIGN", "RTL", "#00E5FF"],
            ["VERIFY", "SYSTEMVERILOG", "#FACC15"],
            ["IMPLEMENT", "ASIC", "#39FF88"],
          ].map(([label, value, color]) => (
            <div key={label}>
              <p className="text-[9px] tracking-widest text-slate-500">
                {label}
              </p>
              <p className="mt-1 text-[10px] sm:text-xs" style={{ color }}>
                {value}
              </p>
            </div>
          ))}
        </div>
      </Panel>

      {/* FLOATING CHIP LABEL */}
      <div className="absolute -bottom-4 -left-2 rounded-md border border-green-300/30 bg-[#071323]/95 px-3 py-2 font-mono text-[10px] text-green-200 shadow-lg sm:-left-5 sm:text-xs">
        [ CHIP DESIGN ]
      </div>
    </motion.div>

    {/* RIGHT: PROFESSIONAL INTRODUCTION */}
    <div className="order-2 text-center lg:text-left">

      {/* PROFESSIONAL DESIGNATION */}
      <motion.p
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="mb-4 font-mono text-[11px] tracking-[0.22em] text-cyan-300 sm:text-xs"
      >
        ASPIRING VLSI / ASIC ENGINEER
      </motion.p>

      {/* NAME */}
      <motion.h1
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-4xl font-bold leading-[1.12] tracking-tight sm:text-5xl xl:text-6xl"
      >
        <span className="signal-text whitespace-nowrap">
          Bibhu Asish Panda
        </span>
      </motion.h1>

      {/* GRADIENT DIVIDER */}
      <motion.div
        initial={{ opacity: 0, width: 0 }}
        animate={{ opacity: 1, width: 90 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="mx-auto mt-5 h-[3px] rounded-full bg-gradient-to-r from-cyan-400 via-violet-400 to-pink-400 lg:mx-0"
      />



      {/* PROFESSIONAL HEADLINE */}
      <motion.h2
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.25 }}
        className="mt-6 text-base font-semibold leading-relaxed text-slate-200 sm:text-lg"
      >
        RTL Design & Semiconductor Engineering
      </motion.h2>

      {/* SHORT PROFESSIONAL BIO */}
      <motion.p
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-300 lg:mx-0"
      >
        Electronics and Communication Engineering graduate focused on RTL
        design, functional verification, memory architectures, and ASIC
        implementation. Passionate about semiconductor technology, digital
        design, and transforming innovative ideas into silicon.
      </motion.p>


      {/* HERO ACTION BUTTONS */}
<motion.div
  initial={{ opacity: 0, y: 15 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6, delay: 0.5 }}
  className="mt-8 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap lg:justify-start"
>
  {/* RESUME */}
<a
  href="/Bibhu Asish Panda-SY02.pdf"
  target="_blank"
  rel="noopener noreferrer"
  className="flex items-center justify-center rounded-lg border border-cyan-400/30 bg-cyan-400/10 px-4 py-3 text-center text-xs font-semibold text-cyan-300 transition hover:-translate-y-1 hover:border-cyan-400/60 hover:bg-cyan-400/20 sm:px-5 sm:text-sm"
>
  View Resume ↗
</a>

  {/* EXPLORE PROJECTS */}
  <a
    href="#projects"
    className="flex items-center justify-center rounded-lg bg-gradient-to-r from-cyan-600 to-blue-700 px-4 py-3 text-center text-xs font-semibold text-white transition hover:-translate-y-1 hover:from-cyan-500 hover:to-blue-600 hover:shadow-[0_0_22px_rgba(0,229,255,0.22)] sm:px-5 sm:text-sm"
  >
    Explore Projects →
  </a>

  {/* GITHUB */}
  <a
    href="https://github.com/BibhuAsish1925"
    target="_blank"
    rel="noopener noreferrer"
    className="flex items-center justify-center rounded-lg border border-violet-400/30 bg-violet-400/10 px-4 py-3 text-center text-xs font-semibold text-violet-300 transition hover:-translate-y-1 hover:border-violet-400/60 hover:bg-violet-400/20 sm:px-5 sm:text-sm"
  >
    GitHub ↗
  </a>

  {/* LINKEDIN */}
  <a
    href="https://www.linkedin.com/in/bibhu-asish-panda-05332b288"
    target="_blank"
    rel="noopener noreferrer"
    className="flex items-center justify-center rounded-lg border border-pink-400/30 bg-pink-400/10 px-4 py-3 text-center text-xs font-semibold text-pink-300 transition hover:-translate-y-1 hover:border-pink-400/60 hover:bg-pink-400/20 sm:px-5 sm:text-sm"
  >
    LinkedIn ↗
  </a>
</motion.div>
   

      {/* BOTTOM TAGLINE */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="mt-8 font-mono text-[9px] tracking-[0.2em] text-slate-500"
      >
        DESIGNING AT THE SILICON LEVEL
      </motion.p>
    </div>
  </div>

  {/* SCROLL INDICATOR */}
  <motion.div
    animate={{ y: [0, 7, 0] }}
    transition={{ duration: 2.8, repeat: Infinity }}
    className="absolute bottom-4 left-1/2 -translate-x-1/2 font-mono text-[9px] tracking-[0.2em] text-slate-500"
  >
    SCROLL TO EXPLORE ↓
  </motion.div>
</section>





      
{/* ABOUT */}
<section
  id="about"
  className="relative scroll-mt-24 px-6 py-28 md:px-12 lg:px-20"
>
  <div className="mx-auto max-w-7xl">

    <SectionHeading
      index="01"
      eyebrow="PROFILE"
      title="About Me"
    />

    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65 }}
      className="mt-14 grid grid-cols-1 items-center gap-12 lg:grid-cols-[0.75fr_1.6fr] lg:gap-20"
    >

      {/* LEFT: CIRCULAR PROFILE */}
      <div className="flex flex-col items-center text-center">

        <div className="about-photo-frame">
          <div className="about-photo-inner">
            <img
              src="/profile.jpeg"
              alt="Portrait of Bibhu Asish Panda"
              className="about-profile-image"
            />
          </div>
        </div>

        <h3 className="mt-7 text-xl font-semibold text-white">
          Bibhu Asish Panda
        </h3>

        <p className="mt-2 font-mono text-[11px] tracking-[0.18em] text-cyan-300">
          VLSI ENGINEER
        </p>

        <p className="mt-2 text-sm text-slate-400">
          Electronics & Communication Engineering
        </p>

        <div className="mt-5 flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-green-400 shadow-[0_0_10px_#39FF88]" />
          <span className="font-mono text-[10px] tracking-wider text-slate-400">
            OPEN TO RELEVANT OPPORTUNITIES
          </span>
        </div>
      </div>


      {/* ENGINEERING FOCUS */}
<div className="pt-3">
  <h4 className="mb-4 text-center font-mono text-xs font-semibold tracking-[0.2em] text-cyan-300">
    ENGINEERING FOCUS
  </h4>

  <div className="flex flex-wrap justify-center gap-2">
    {[
      "RTL DESIGN",
      "VERIFICATION",
      "MEMORY DESIGN",
      "PHYSICAL DESIGN",
      "RTL → GDSII",
      "ASIC FLOW",
      "EMBEDDED SYSTEMS",
    ].map((item, index) => (
      <span
        key={item}
        className={`rounded-md border px-3 py-2 font-mono text-[9px] tracking-wider transition duration-300 hover:-translate-y-0.5 sm:text-[10px] ${
          [
            "border-cyan-400/30 bg-cyan-400/10 text-cyan-300",
            "border-violet-400/30 bg-violet-400/10 text-violet-300",
            "border-pink-400/30 bg-pink-400/10 text-pink-300",
            "border-amber-400/30 bg-amber-400/10 text-amber-300",
            "border-emerald-400/30 bg-emerald-400/10 text-emerald-300",
            "border-orange-400/30 bg-orange-400/10 text-orange-300",
            "border-indigo-400/30 bg-indigo-400/10 text-indigo-300",
          ][index]
        }`}
      >
        {item}
      </span>
    ))}
  </div>
</div> 




      {/* RIGHT: PROFESSIONAL PROFILE */}
      <div className="relative">

        <div className="absolute -left-5 top-0 hidden h-full w-px bg-gradient-to-b from-cyan-400/70 via-violet-400/30 to-transparent lg:block" />

        <div className="space-y-6 lg:pl-8">

          <div>
            <p className="font-mono text-xs tracking-[0.2em] text-cyan-300">
              WHO I AM
            </p>

            <h3 className="mt-3 text-2xl font-semibold leading-snug text-white sm:text-3xl">
              
              <span className="signal-text"> Exploring semiconductor technology through design and innovation.</span>
            </h3>
          </div>

          <p className="text-sm leading-8 text-slate-300 sm:text-base">
            I am an Electronics and Communication Engineering graduate
            with a strong passion for semiconductor technology and
            integrated circuit design. I am particularly interested in
            understanding how electronic systems work at the silicon
            level and how innovative engineering shapes modern computing.
          </p>

          <p className="text-sm leading-8 text-slate-300 sm:text-base">
            My technical interests span digital design, RTL development,
            functional verification, ASIC implementation, CMOS circuits,
            and memory architectures. I enjoy translating theoretical
            concepts into practical engineering implementations while
            continuously strengthening my technical capabilities.
          </p>

          <p className="text-sm leading-8 text-slate-300 sm:text-base">
            My professional ambition is to contribute to meaningful
            semiconductor and hardware development, grow as a versatile
            VLSI engineer, and collaborate with professionals working
            on innovative chip design technologies.
          </p>

          
{/* ENGINEERING FOCUS
<div className="pt-3">
  <h4 className="mb-4 text-center font-mono text-xs font-semibold tracking-[0.2em] text-cyan-300">
    ENGINEERING FOCUS
  </h4>

  <div className="flex flex-wrap justify-center gap-2">
    {[
      "RTL DESIGN",
      "VERIFICATION",
      "MEMORY DESIGN",
      "PHYSICAL DESIGN",
      "RTL → GDSII",
      "ASIC FLOW",
      "EMBEDDED SYSTEMS",
    ].map((item, index) => (
      <span
        key={item}
        className={`rounded-md border px-3 py-2 font-mono text-[9px] tracking-wider transition duration-300 hover:-translate-y-0.5 sm:text-[10px] ${
          [
            "border-cyan-400/30 bg-cyan-400/10 text-cyan-300",
            "border-violet-400/30 bg-violet-400/10 text-violet-300",
            "border-pink-400/30 bg-pink-400/10 text-pink-300",
            "border-amber-400/30 bg-amber-400/10 text-amber-300",
            "border-emerald-400/30 bg-emerald-400/10 text-emerald-300",
            "border-orange-400/30 bg-orange-400/10 text-orange-300",
            "border-indigo-400/30 bg-indigo-400/10 text-indigo-300",
          ][index]
        }`}
      >
        {item}
      </span>
    ))}
  </div>
</div> */}


        </div>
      </div>
    </motion.div>
  </div>
</section>



        {/* SKILLS */}
        <section id="skills" className="scroll-mt-24 px-6 py-24 md:px-12 lg:px-20">
          <div className="mx-auto max-w-7xl">
          <SectionHeading index="02" eyebrow="TECHNICAL EXPERTISE" title="Technical Skills" />            <p className="mb-10 max-w-3xl text-sm leading-7 text-slate-400 sm:text-base">A comprehensive overview of my technical knowledge, tools, and engineering capabilities across digital design, verification, ASIC implementation, and semiconductor technologies.</p>
            <div className="flex flex-col gap-4">
              {skillGroups.map(([title, description, color], i) => <motion.div key={title} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.45, delay: i * 0.035 }} className="tech-panel group rounded-xl px-6 py-5 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-300/30 hover:shadow-[0_8px_30px_rgba(0,229,255,0.06)]" style={{ borderLeft: `2px solid ${color}88` }}>
                <div className="mb-3 flex items-center gap-3"><span className="font-mono text-xs" style={{ color }}>{String(i + 1).padStart(2, "0")}</span><h3 className="text-base font-semibold sm:text-lg" style={{ color }}>{title}</h3></div>
                <p className="text-sm leading-7 text-slate-300">{description}</p>
              </motion.div>)}
            </div>
          </div>
        </section>

        
        {/* PROJECTS */}
        <section id="projects" className="scroll-mt-24 px-6 py-24 md:px-12 lg:px-20">
          <div className="mx-auto max-w-7xl">
          <SectionHeading index="03" eyebrow="SELECTED WORK" title="Featured Projects" />

            <p className="mt-[-1.5rem] max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
              A selection of digital design, ASIC, memory, analog, and hardware engineering projects.
            </p>

            {/* PROJECT FILTER BUTTONS */}
            <div className="mt-10 flex flex-wrap gap-3">
              {[
                "ALL",
                "DIGITAL DESIGN",
                "ASIC DESIGN",
                "MEMORY DESIGN",
                "ANALOG IC DESIGN",
                "LOW-POWER DESIGN",
                "EMBEDDED SYSTEMS",
              ].map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveProjectFilter(filter)}
                  className={`rounded-lg border px-4 py-2 text-xs transition-all duration-300 ${
                    activeProjectFilter === filter
                      ? "border-cyan-400 bg-cyan-400/15 text-cyan-300 shadow-[0_0_15px_rgba(0,229,255,0.15)]"
                      : "border-white/10 bg-white/[0.03] text-gray-400 hover:border-cyan-400/40 hover:text-white"
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>

            {/* PROJECT CARDS */}
            <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {projects
                .filter(
                  (project) =>
                    activeProjectFilter === "ALL" ||
                    project.categories.includes(activeProjectFilter)
                )
                .map((project, i) => (
                  <motion.article
                    key={project.no}
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.12 }}
                    transition={{ duration: 0.45, delay: i * 0.05 }}
                    whileHover={{ y: -5 }}
                    className="project-card tech-panel group flex flex-col overflow-hidden rounded-2xl p-6"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs tracking-widest" style={{ color: project.color }}>
                        PROJECT / {project.no}
                      </span>
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{
                          background: project.color,
                          boxShadow: `0 0 10px ${project.color}`,
                        }}
                      />
                    </div>

                    <div className="mt-7 flex flex-wrap gap-2">
  {project.categories.map((category) => (
    <span
      key={category}
      className="rounded-md border px-2 py-1 font-mono text-[9px] tracking-wider"
      style={{
        color: project.color,
        borderColor: `${project.color}40`,
        backgroundColor: `${project.color}0D`,
      }}
    >
      {category}
    </span>
  ))}
</div>

                    <h3 className="mt-3 text-lg font-semibold leading-7 text-white transition group-hover:text-cyan-200">
                      {project.title}
                    </h3>

                    <p className="mt-4 flex-1 text-sm leading-7 text-slate-400">
                      {project.description}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1.5 text-[10px] text-slate-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div
                      className="mt-6 h-px w-full"
                      style={{
                        background: `linear-gradient(90deg, ${project.color}88, transparent)`,
                      }}
                    />

                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-cyan-200 transition hover:text-white"
                    >
                      Explore on GitHub ↗
                    </a>
                  </motion.article>
                ))}
            </div>
          </div>
        </section>


        {/* PRACTICE */}
        <section id="practice" className="relative scroll-mt-24 border-y border-sky-300/10 bg-gradient-to-br from-[#081426]/90 via-[#071323]/80 to-[#11142d]/70 px-6 py-24 md:px-12 lg:px-20">
          <div className="mx-auto max-w-7xl">
          <SectionHeading index="04" eyebrow="HANDS-ON DEVELOPMENT" title="HDL & Scripting Lab" />            <p className="mt-[-1.5rem] max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">A growing collection of coding exercises, RTL experiments, verification examples, and automation scripts documenting my continuous learning journey in VLSI and digital design.</p>
            <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {labs.map((lab, i) => <motion.article key={lab.no} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.45, delay: i * 0.05 }} whileHover={{ y: -5 }} className="tech-panel group flex flex-col rounded-2xl p-6">
                <div className="flex items-center justify-between"><span className="font-mono text-xs text-violet-200">LAB / {lab.no}</span><span className="h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_10px_#00E5FF]" /></div>
                <p className="mt-7 font-mono text-[10px] tracking-[0.2em] text-cyan-200">{lab.subtitle}</p>
                <h3 className="mt-3 text-lg font-semibold leading-7 text-white group-hover:text-cyan-200">{lab.title}</h3>
                <p className="mt-4 flex-1 text-sm leading-7 text-slate-400">{lab.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">{lab.topics.map((topic) => <span key={topic} className="rounded-md border border-violet-300/15 bg-violet-300/[0.04] px-2.5 py-1.5 text-[10px] text-slate-300">{topic}</span>)}</div>
                <div className="mt-6 h-px bg-gradient-to-r from-violet-300/50 to-transparent" />
                <a href={lab.link} target="_blank" rel="noopener noreferrer" className="mt-5 text-xs text-cyan-200 transition hover:text-white">{lab.label} ↗</a>
              </motion.article>)}
            </div>
            <div className="mt-9 text-center"><a href="https://github.com/BibhuAsish1925" target="_blank" rel="noopener noreferrer" className="inline-flex rounded-lg border border-cyan-300/30 px-6 py-3 text-sm text-cyan-200 transition hover:bg-cyan-300/10">Browse All GitHub Repositories ↗</a></div>
          </div>
        </section>

        {/* EXPERIENCE */}
        <section id="experience" className="scroll-mt-24 px-6 py-24 md:px-12 lg:px-20">
          <div className="mx-auto max-w-6xl">
          <SectionHeading index="05" eyebrow="PROFESSIONAL JOURNEY" title="Experience & Training" />
            <p className="mb-10 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base"> Academic project awards, professional certifications, technical training, internships, and learning achievements throughout my journey in electronics and semiconductor engineering.</p>
            <div className="space-y-5 border-l border-sky-300/25 pl-6">
              {experience.map((item) => <motion.article key={item.title} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.5 }} className="relative">
                <span className="absolute -left-[31px] top-7 h-3 w-3 rounded-full border-2 bg-[#050914]" style={{ borderColor: item.color, boxShadow: `0 0 12px ${item.color}66` }} />
                <Panel className="p-6 transition-all duration-300 hover:-translate-y-1 hover:border-sky-300/30 hover:shadow-[0_10px_35px_rgba(0,229,255,0.06)]"><p className="font-mono text-[10px] tracking-[0.18em]" style={{ color: item.color }}>{item.type}</p><h3 className="mt-3 text-lg font-semibold text-white sm:text-xl">{item.title}</h3><p className="mt-1 text-sm text-slate-400">{item.org}</p><p className="mt-4 text-sm leading-7 text-slate-300">{item.text}</p></Panel>
              </motion.article>)}
            </div>
          </div>
        </section>

        {/* CERTIFICATIONS */}
        <section id="certifications" className="relative scroll-mt-24 border-y border-violet-300/10 bg-gradient-to-br from-[#081426]/80 via-[#071323]/85 to-[#11142d]/75 px-6 py-24 md:px-12 lg:px-20">
          <div className="mx-auto max-w-7xl">
          <SectionHeading index="06" eyebrow="CREDENTIALS & MILESTONES" title="Certifications & Achievements" />
            <p className="mb-10 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">Professional certifications, technical training, internships, and academic learning completed throughout my journey in electronics and semiconductor engineering.</p>
            
<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
  {certificates.map((item) => (
    <article
      key={item.no}
      className="tech-panel flex flex-col rounded-xl border border-sky-300/15 p-5 transition duration-300 hover:-translate-y-1 hover:border-sky-300/40"
    >
      <div className="mb-5 flex items-center justify-between">
        <span className="font-mono text-xs tracking-widest text-cyan-200">
          CREDENTIAL / {item.no}
        </span>
        <span className="text-lg text-amber-300">✦</span>
      </div>

      <p className="font-mono text-[9px] tracking-wider text-amber-200">
        {item.type}
      </p>

      <h3 className="mt-3 text-base font-semibold leading-6 text-white">
        {item.title}
      </h3>

      {item.org && (
        <p className="mt-3 text-xs text-cyan-200">{item.org}</p>
      )}

      <p className="mt-3 flex-1 text-xs leading-6 text-slate-400">
        {item.description}
      </p>

      {item.pdf && (
        <a
          href={item.pdf}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center justify-center gap-2 rounded-lg border border-cyan-300/30 px-3 py-2.5 text-xs font-semibold text-cyan-200 transition hover:bg-cyan-300 hover:text-[#04101b]"
        >
          Explore Certificate ↗
        </a>
      )}
    </article>
  ))}
</div>

          </div>
        </section>

        {/* EDUCATION */}
        <section id="education" className="scroll-mt-24 px-6 py-24 md:px-12 lg:px-20">
          <div className="mx-auto max-w-6xl">
          <SectionHeading index="07" eyebrow="ACADEMICS" title="Education" />
            <div className="max-w-4xl space-y-5">
              {[
                ["2022 – 2026", "B.Tech — Electronics and Communication Engineering", "Silicon University, Bhubaneswar", "CGPA: 9.06"],
                ["2019 – 2021", "Class 12", "D.A.V. Public School, Chandrasekharpur", "Percentage: 95.6%"],
                ["2006 – 2019", "Class 10", "O.D.M. Public School, Chandrasekharpur", "Percentage: 95%"],
              ].map(([date, degree, school, score], i) => <Panel key={degree} className="p-6 sm:p-7"><p className="font-mono text-xs tracking-wider text-cyan-200">{date}</p><h3 className="mt-3 text-lg font-semibold text-white sm:text-xl">{degree}</h3><p className="mt-2 text-sm text-slate-400">{school}</p><p className="mt-3 text-sm font-medium" style={{ color: i === 0 ? "#39FF88" : "#FACC15" }}>{score}</p></Panel>)}
            </div>
          </div>
        </section>

        {/* RESEARCH */}
        <section id="research" className="relative scroll-mt-24 border-y border-green-300/10 bg-gradient-to-br from-[#081426]/80 via-[#071323]/85 to-[#11142d]/75 px-6 py-24 md:px-12 lg:px-20">
          <div className="mx-auto max-w-7xl">
          <SectionHeading index="08" eyebrow="BEYOND THE DESIGN" title="Research & Technical Interests" />            <p className="mb-10 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">Exploring concepts and emerging technologies shaping the future of semiconductor design.</p>
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {interests.map(([title, description, tag, color]) => <Panel key={title} className="group p-6 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-300/30 hover:shadow-[0_10px_35px_rgba(0,229,255,0.06)]"><p className="font-mono text-[10px] tracking-[0.18em]" style={{ color }}>{tag}</p><h3 className="mt-4 text-lg font-semibold text-white">{title}</h3><p className="mt-3 text-sm leading-7 text-slate-400">{description}</p><div className="mt-5 h-px w-16" style={{ background: color }} /></Panel>)}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="scroll-mt-24 px-6 py-24 md:px-12 lg:px-20">
          <div className="mx-auto max-w-4xl text-center">
            <p className="font-mono text-xs tracking-[0.25em] text-cyan-200">// ESTABLISH CONNECTION</p>
            <h2 className="mt-4 text-3xl font-bold text-white md:text-5xl">Let's Build Something <span className="signal-text">Remarkable.</span></h2>
            <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-slate-400 sm:text-base">Interested in VLSI design, semiconductor technology, or collaboration? Feel free to connect with me.</p>
            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <a href="mailto:bibhuasish1925@gmail.com" className="rounded-lg border border-cyan-300/35 px-6 py-3 text-sm text-cyan-200 transition hover:bg-cyan-300 hover:text-[#04101b]">Email Me ↗</a>
              <a href="https://github.com/BibhuAsish1925" target="_blank" rel="noopener noreferrer" className="rounded-lg border border-violet-300/35 px-6 py-3 text-sm text-violet-200 transition hover:bg-violet-300/10">GitHub ↗</a>             
              <a href="https://www.linkedin.com/in/bibhu-asish-panda-05332b288" target="_blank" rel="noopener noreferrer" className="rounded-lg border border-blue-300/35 px-6 py-3 text-sm text-blue-200 transition hover:bg-blue-300/10"> LinkedIn ↗ </a>
            </div>
            <p className="mt-5 text-sm text-slate-400">bibhuasish1925@gmail.com</p>
            <Panel className="mt-12 p-7"><p className="font-mono text-[10px] tracking-[0.2em] text-slate-500">CONNECTION STATUS</p><p className="mt-3 text-lg font-semibold text-green-300">Open to Relevant Opportunities</p><p className="mt-2 text-sm text-slate-400">VLSI Design · RTL Development · Functional Verification</p></Panel>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="border-t border-sky-300/10 bg-[#050914]/90 px-6 py-9 md:px-10">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 text-center md:flex-row md:text-left">
            <div><a href="#home" className="font-mono text-xl font-bold tracking-wider text-cyan-300">BP<span className="text-pink-400">.</span></a><p className="mt-2 text-xs text-slate-500">VLSI Engineer · Semiconductor Design & Development</p></div>
            <div className="flex flex-wrap justify-center gap-5 text-xs text-slate-400"><a href="#about" className="hover:text-cyan-200">About</a><a href="#projects" className="hover:text-cyan-200">Projects</a><a href="#research" className="hover:text-cyan-200">Research</a><a href="#contact" className="hover:text-cyan-200">Contact</a></div>
            <p className="text-[10px] text-slate-500">© 2026 Bibhu Asish Panda. All rights reserved.</p>
          </div>
        </footer>

        <a href="#home" aria-label="Back to top" className="fixed bottom-6 right-6 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-cyan-300/30 bg-[#0b1728] text-xl text-cyan-200 shadow-lg transition hover:-translate-y-1 hover:bg-cyan-300 hover:text-[#04101b]">↑</a>
      </div>
    </main>
  );
}
