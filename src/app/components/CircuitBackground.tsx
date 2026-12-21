
"use client";

import { useEffect, useRef } from "react";

type Point = { x: number; y: number };

type NodePoint = Point & {
  radius: number;
  phase: number;
  color: string;
};

type Circuit = {
  points: Point[];
  speed: number;
  offset: number;
  color: string;
};

const COLORS = [
  "#00E5FF",
  "#38BDF8",
  "#8B5CF6",
  "#F472B6",
  "#FACC15",
  "#39FF88",
];

export default function CircuitBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");

    if (!canvas || !ctx) return;

    let width = 0;
    let height = 0;
    let frameId = 0;
    let time = 0;
    let isVisible = true;

    const motionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    let reducedMotion = motionQuery.matches;

    const pointer: Point = { x: -1000, y: -1000 };

    let nodes: NodePoint[] = [];
    let circuits: Circuit[] = [];

    // Generate a denser circuit network.
    const resize = () => {
      const rect = canvas.getBoundingClientRect();

      width = rect.width;
      height = rect.height;

      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      nodes = [];
      circuits = [];

      const spacing = width < 640 ? 90 : 110;

      const columns = Math.ceil(width / spacing);
      const rows = Math.ceil(height / spacing);

      for (let row = 0; row <= rows; row++) {
        for (let col = 0; col <= columns; col++) {
          if (Math.random() > 0.62) continue;

          nodes.push({
            x: col * spacing + (Math.random() - 0.5) * 24,
            y: row * spacing + (Math.random() - 0.5) * 24,
            radius: 1 + Math.random() * 1.3,
            phase: Math.random() * Math.PI * 2,
            color: COLORS[
              Math.floor(Math.random() * COLORS.length)
            ],
          });
        }
      }

      // Connect nearby nodes using right-angle circuit traces.
      nodes.forEach((node, index) => {
        for (let j = index + 1; j < nodes.length; j++) {
          const other = nodes[j];

          const dx = Math.abs(node.x - other.x);
          const dy = Math.abs(node.y - other.y);

          const horizontal =
            dy < 20 &&
            dx > 20 &&
            dx < spacing * 1.65;

          const vertical =
            dx < 20 &&
            dy > 20 &&
            dy < spacing * 1.65;

          if (
            (!horizontal && !vertical) ||
            Math.random() > 0.34
          ) {
            continue;
          }

          circuits.push({
            points: horizontal
              ? [
                  node,
                  { x: other.x, y: node.y },
                  other,
                ]
              : [
                  node,
                  { x: node.x, y: other.y },
                  other,
                ],

            // Faster moving circuit signals.
            speed: 0.0018 + Math.random() * 0.0014,

            offset: Math.random(),

            color:
              Math.random() > 0.5
                ? node.color
                : other.color,
          });
        }
      });
    };

    // Draw an individual circuit path and its moving signal.
    const drawCircuit = (circuit: Circuit) => {
      const points = circuit.points;

      ctx.beginPath();
      ctx.moveTo(points[0].x, points[0].y);

      points.slice(1).forEach((point) => {
        ctx.lineTo(point.x, point.y);
      });

      ctx.strokeStyle = `${circuit.color}42`;
      ctx.lineWidth = 1.15;
      ctx.shadowColor = circuit.color;
      ctx.shadowBlur = 5;
      ctx.stroke();

      ctx.shadowBlur = 0;

      if (reducedMotion) return;

      const progress =
        (time * circuit.speed + circuit.offset) % 1;

      const start = points[0];
      const end = points[points.length - 1];

      const px =
        start.x + (end.x - start.x) * progress;

      const py =
        start.y + (end.y - start.y) * progress;

      const glow = ctx.createRadialGradient(
        px,
        py,
        0,
        px,
        py,
        12
      );

      glow.addColorStop(0, `${circuit.color}D0`);
      glow.addColorStop(0.4, `${circuit.color}55`);
      glow.addColorStop(1, `${circuit.color}00`);

      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(px, py, 15, 0, Math.PI * 2);
      ctx.fill();
    };

    // Digital oscilloscope square-wave signals.
    const drawSquareWaves = () => {
      if (reducedMotion) return;

      const signalRows = Math.max(
        5,
        Math.floor(height / 115)
      );

      for (let i = 0; i < signalRows; i++) {
        const y =
          45 +
          (i * (height - 90)) /
            Math.max(1, signalRows - 1);

        const amplitude = 7 + (i % 3) * 2;
        const period = 42 + (i % 4) * 12;

        // Each row has its own speed and phase.
        const speed = 1.8 + (i % 3) * 0.65;

        const offset =
          (time * speed + i * 73) % period;

        const color = COLORS[i % COLORS.length];

        ctx.save();

        ctx.beginPath();

        // Flat high/low levels with vertical transitions.
        for (let x = 0; x <= width; x += 1) {
          const phase =
            ((x + offset) % period) / period;

          const level =
            phase < 0.5 ? -amplitude : amplitude;

          const signalY = y + level;

          if (x === 0) {
            ctx.moveTo(x, signalY);
          } else {
            ctx.lineTo(x, signalY);
          }
        }

        ctx.strokeStyle = `${color}35`;
        ctx.lineWidth = 1.15;
        ctx.shadowColor = color;
        ctx.shadowBlur = 5;
        ctx.stroke();

        // Multiple moving bright signal markers.
        for (let pulse = 0; pulse < 2; pulse++) {
          const markerX =
            (
              time * speed * 2.5 +
              i * 97 +
              pulse * (width * 0.48)
            ) % width;

          const markerPhase =
            ((markerX + offset) % period) / period;

          const markerY =
            y +
            (markerPhase < 0.5
              ? -amplitude
              : amplitude);

          ctx.fillStyle = color;
          ctx.shadowBlur = 12;

          ctx.beginPath();
          ctx.arc(
            markerX,
            markerY,
            pulse === 0 ? 2.1 : 1.6,
            0,
            Math.PI * 2
          );
          ctx.fill();
        }

        ctx.restore();
      }
    };

    // Main animation loop.
    const draw = () => {
      if (!isVisible) return;

      ctx.clearRect(0, 0, width, height);

      // Original circuit network.
      circuits.forEach(drawCircuit);

      // Additional digital square-wave layer.
      drawSquareWaves();

      // Glowing circuit nodes.
      nodes.forEach((node) => {
        const dx = pointer.x - node.x;
        const dy = pointer.y - node.y;

        const distance = Math.hypot(dx, dy);

        const influence = Math.max(
          0,
          1 - distance / 170
        );

        const pulse = reducedMotion
          ? 0.5
          : 0.5 +
            Math.sin(time * 0.014 + node.phase) * 0.5;

        ctx.globalAlpha =
          0.24 +
          pulse * 0.22 +
          influence * 0.3;

        ctx.fillStyle = node.color;
        ctx.shadowColor = node.color;
        ctx.shadowBlur = 5 + influence * 12;

        ctx.beginPath();

        ctx.arc(
          node.x,
          node.y,
          node.radius + influence * 1.5,
          0,
          Math.PI * 2
        );

        ctx.fill();
      });

      ctx.globalAlpha = 1;
      ctx.shadowBlur = 0;

      // Interactive pointer glow.
      if (pointer.x > 0 && pointer.y > 0) {
        const glow = ctx.createRadialGradient(
          pointer.x,
          pointer.y,
          0,
          pointer.x,
          pointer.y,
          170
        );

        glow.addColorStop(
          0,
          "rgba(0, 229, 255, 0.12)"
        );

        glow.addColorStop(
          0.5,
          "rgba(139, 92, 246, 0.065)"
        );

        glow.addColorStop(
          1,
          "rgba(139, 92, 246, 0)"
        );

        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, width, height);
      }

      if (!reducedMotion) {
        time += 1;
        frameId = window.requestAnimationFrame(draw);
      }
    };

    const startAnimation = () => {
      cancelAnimationFrame(frameId);

      if (isVisible && !reducedMotion) {
        frameId = window.requestAnimationFrame(draw);
      } else if (isVisible) {
        draw();
      }
    };

    const handlePointerMove = (
      event: PointerEvent
    ) => {
      const rect = canvas.getBoundingClientRect();

      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
    };

    const handlePointerLeave = () => {
      pointer.x = -1000;
      pointer.y = -1000;
    };

    const handleMotionChange = (
      event: MediaQueryListEvent
    ) => {
      reducedMotion = event.matches;
      startAnimation();
    };

    const resizeObserver = new ResizeObserver(() => {
      resize();
      startAnimation();
    });

    resizeObserver.observe(canvas);

    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;

        if (isVisible) {
          startAnimation();
        } else {
          cancelAnimationFrame(frameId);
        }
      }
    );

    visibilityObserver.observe(canvas);

    canvas.addEventListener(
      "pointermove",
      handlePointerMove
    );

    canvas.addEventListener(
      "pointerleave",
      handlePointerLeave
    );

    motionQuery.addEventListener(
      "change",
      handleMotionChange
    );

    resize();
    draw();

    return () => {
      cancelAnimationFrame(frameId);

      resizeObserver.disconnect();
      visibilityObserver.disconnect();

      canvas.removeEventListener(
        "pointermove",
        handlePointerMove
      );

      canvas.removeEventListener(
        "pointerleave",
        handlePointerLeave
      );

      motionQuery.removeEventListener(
        "change",
        handleMotionChange
      );
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 h-full w-full"
    />
  );
}
