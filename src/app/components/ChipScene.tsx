
"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function ChipScene() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Scene setup
    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      40,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );
    camera.position.set(4.5, 4, 6);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
    });

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    // Lighting
    scene.add(new THREE.AmbientLight(0xffffff, 1.5));

    const cyanLight = new THREE.PointLight(0x00eaff, 35, 12);
    cyanLight.position.set(3, 4, 3);
    scene.add(cyanLight);

    const purpleLight = new THREE.PointLight(0x8b5cf6, 30, 12);
    purpleLight.position.set(-3, 2, -3);
    scene.add(purpleLight);

    // Rotating chip assembly
    const chip = new THREE.Group();
    scene.add(chip);

    // Main chip body
    const body = new THREE.Mesh(
      new THREE.BoxGeometry(2.4, 0.42, 2.4),
      new THREE.MeshStandardMaterial({
        color: 0x101a2c,
        metalness: 0.75,
        roughness: 0.25,
      })
    );
    chip.add(body);

    // Glowing top surface
    const top = new THREE.Mesh(
      new THREE.BoxGeometry(1.85, 0.04, 1.85),
      new THREE.MeshStandardMaterial({
        color: 0x10283c,
        emissive: 0x006b83,
        emissiveIntensity: 0.8,
        metalness: 0.5,
        roughness: 0.3,
      })
    );
    top.position.y = 0.23;
    chip.add(top);

    // Chip label
    const labelCanvas = document.createElement("canvas");
    labelCanvas.width = 512;
    labelCanvas.height = 256;

    const ctx = labelCanvas.getContext("2d");
    if (ctx) {
      ctx.fillStyle = "#10283c";
      ctx.fillRect(0, 0, 512, 256);
      ctx.textAlign = "center";
      ctx.fillStyle = "#00eaff";
      ctx.font = "bold 100px Arial";
      ctx.fillText("VLSI", 256, 125);
      ctx.fillStyle = "#a78bfa";
      ctx.font = "30px Arial";
      ctx.fillText("SEMICONDUCTOR", 256, 180);
    }

    const labelTexture = new THREE.CanvasTexture(labelCanvas);
    labelTexture.colorSpace = THREE.SRGBColorSpace;

    const label = new THREE.Mesh(
      new THREE.PlaneGeometry(1.65, 0.82),
      new THREE.MeshBasicMaterial({
        map: labelTexture,
        transparent: true,
      })
    );
    label.rotation.x = -Math.PI / 2;
    label.position.y = 0.255;
    chip.add(label);

    // Metallic pins around all four sides
    const pinMaterial = new THREE.MeshStandardMaterial({
      color: 0xb9c6d8,
      metalness: 0.9,
      roughness: 0.2,
      emissive: 0x123044,
    });

    for (let i = 0; i < 10; i++) {
      const offset = -1.05 + i * 0.233;

      for (const side of [-1, 1]) {
        const pin1 = new THREE.Mesh(
          new THREE.BoxGeometry(0.12, 0.1, 0.055),
          pinMaterial
        );
        pin1.position.set(offset, -0.04, side * 1.24);
        chip.add(pin1);

        const pin2 = new THREE.Mesh(
          new THREE.BoxGeometry(0.055, 0.1, 0.12),
          pinMaterial
        );
        pin2.position.set(side * 1.24, -0.04, offset);
        chip.add(pin2);
      }
    }

    // Circuit traces on the board
    const traceMaterial = new THREE.LineBasicMaterial({
      color: 0x00dfff,
      transparent: true,
      opacity: 0.65,
    });

    for (let i = 0; i < 12; i++) {
      const start = -2.8 + i * 0.48;
      const points = [
        new THREE.Vector3(start, -0.35, 1.5),
        new THREE.Vector3(start, -0.35, 2.0),
        new THREE.Vector3(start + 0.35, -0.35, 2.35),
        new THREE.Vector3(start + 0.8, -0.35, 2.35),
      ];

      const trace = new THREE.Line(
        new THREE.BufferGeometry().setFromPoints(points),
        traceMaterial
      );
      chip.add(trace);
    }

    // Small glowing circuit nodes
    const nodeMaterial = new THREE.MeshBasicMaterial({
      color: 0x00eaff,
    });

    for (let i = 0; i < 12; i++) {
      const node = new THREE.Mesh(
        new THREE.SphereGeometry(0.045, 12, 12),
        nodeMaterial
      );
      node.position.set(-2.8 + i * 0.48, -0.32, 2.35);
      chip.add(node);
    }

    // Subtle floating animation
let animationId = 0;
const startTime = performance.now();

const animate = () => {
  animationId = requestAnimationFrame(animate);

  const elapsed = (performance.now() - startTime) / 1000;

  chip.rotation.y = elapsed * 0.25;
  chip.position.y = Math.sin(elapsed * 0.8) * 0.12;

  renderer.render(scene, camera);
};

    animate();

    // Responsive resizing
    const resizeObserver = new ResizeObserver(() => {
      const width = container.clientWidth;
      const height = container.clientHeight;

      if (width === 0 || height === 0) return;

      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    });

    resizeObserver.observe(container);

    // Cleanup
    return () => {
      cancelAnimationFrame(animationId);
      resizeObserver.disconnect();

      scene.traverse((object) => {
        if (object instanceof THREE.Mesh || object instanceof THREE.Line) {
          object.geometry.dispose();

          const materials = Array.isArray(object.material)
            ? object.material
            : [object.material];

          materials.forEach((material) => material.dispose());
        }
      });

      labelTexture.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="relative mx-auto h-[380px] w-full min-w-0 md:h-[480px]"
    />
  );
}
