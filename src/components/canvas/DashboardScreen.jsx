import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const W = 640;
const H = 400;

function roundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function panel(ctx, x, y, w, h) {
  roundedRect(ctx, x, y, w, h, 12);
  ctx.fillStyle = "rgba(255,255,255,0.045)";
  ctx.fill();
  ctx.strokeStyle = "rgba(139,170,255,0.2)";
  ctx.lineWidth = 1;
  ctx.stroke();
}

// Draws one frame of the dashboard. "t" is the time in seconds.
function draw(ctx, t) {
  // Background
  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, "#0a1128");
  bg.addColorStop(1, "#101c3f");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Top bar with three dots and a title
  ctx.fillStyle = "rgba(255,255,255,0.06)";
  ctx.fillRect(0, 0, W, 40);
  ["#ec4899", "#8b5cf6", "#22d3ee"].forEach((color, i) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(22 + i * 20, 20, 6, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.fillStyle = "#c3cdf0";
  ctx.font = "600 15px sans-serif";
  ctx.textBaseline = "middle";
  ctx.fillText("DATA DASHBOARD", 92, 21);

  // Three cards with animated bars (no made-up numbers)
  const accents = ["#22d3ee", "#8b5cf6", "#ec4899"];
  for (let i = 0; i < 3; i += 1) {
    const x = 24 + i * 198;
    panel(ctx, x, 56, 184, 62);
    ctx.fillStyle = "rgba(195,205,240,0.45)";
    roundedRect(ctx, x + 16, 70, 70, 8, 4);
    ctx.fill();
    const barWidth = 60 + (Math.sin(t * 0.9 + i * 1.7) + 1) * 45;
    ctx.fillStyle = accents[i];
    roundedRect(ctx, x + 16, 92, barWidth, 10, 5);
    ctx.fill();
  }

  // Bar chart
  panel(ctx, 24, 134, 290, 240);
  const baseY = 352;
  for (let i = 0; i < 8; i += 1) {
    const barHeight = 44 + (Math.sin(t * 1.3 + i * 0.8) + 1) * 42 + i * 5;
    const x = 44 + i * 32;
    const gradient = ctx.createLinearGradient(0, baseY - barHeight, 0, baseY);
    gradient.addColorStop(0, "#22d3ee");
    gradient.addColorStop(1, "#8b5cf6");
    ctx.fillStyle = gradient;
    roundedRect(ctx, x, baseY - barHeight, 22, barHeight, 5);
    ctx.fill();
  }

  // Line chart
  panel(ctx, 330, 134, 286, 116);
  const left = 346;
  const right = 600;
  const top = 150;
  const bottom = 234;
  const steps = 36;
  ctx.beginPath();
  for (let i = 0; i <= steps; i += 1) {
    const x = left + (i / steps) * (right - left);
    const wave = Math.sin(i * 0.35 + t * 1.1) + Math.sin(i * 0.17 - t * 0.7) * 0.6;
    const y = bottom - ((wave + 1.6) / 3.2) * (bottom - top);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.strokeStyle = "#22d3ee";
  ctx.lineWidth = 3;
  ctx.shadowColor = "#22d3ee";
  ctx.shadowBlur = 10;
  ctx.stroke();
  ctx.shadowBlur = 0;
  // Soft glow under the line
  ctx.lineTo(right, bottom);
  ctx.lineTo(left, bottom);
  ctx.closePath();
  const area = ctx.createLinearGradient(0, top, 0, bottom);
  area.addColorStop(0, "rgba(236,72,153,0.35)");
  area.addColorStop(1, "rgba(236,72,153,0)");
  ctx.fillStyle = area;
  ctx.fill();

  // Spinning donut chart with a legend
  panel(ctx, 330, 262, 286, 112);
  const colors = ["#22d3ee", "#8b5cf6", "#ec4899"];
  const slices = [0.45, 0.3, 0.25];
  let start = t * 0.5;
  ctx.lineWidth = 14;
  slices.forEach((share, i) => {
    const end = start + share * Math.PI * 2 - 0.06;
    ctx.beginPath();
    ctx.arc(400, 318, 34, start, end);
    ctx.strokeStyle = colors[i];
    ctx.stroke();
    start += share * Math.PI * 2;
  });
  for (let i = 0; i < 3; i += 1) {
    ctx.fillStyle = colors[i];
    ctx.beginPath();
    ctx.arc(474, 292 + i * 26, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "rgba(195,205,240,0.4)";
    roundedRect(ctx, 488, 288 + i * 26, 100 - i * 18, 8, 4);
    ctx.fill();
  }
}

export default function DashboardScreen({ width = 3.1, height = 1.94, lowPower = false, ...props }) {
  const lastDraw = useRef(0);

  // Create the hidden canvas and the 3D texture only once
  const { ctx, texture } = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    const context = canvas.getContext("2d");
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    draw(context, 0);
    tex.needsUpdate = true;
    return { ctx: context, texture: tex };
  }, []);

  useEffect(() => () => texture.dispose(), [texture]);

  // Redraw about 24 times a second (12 on phones) instead of every frame
  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (t - lastDraw.current < (lowPower ? 1 / 12 : 1 / 24)) return;
    lastDraw.current = t;
    draw(ctx, t);
    texture.needsUpdate = true;
  });

  return (
    <mesh {...props}>
      <planeGeometry args={[width, height]} />
      <meshBasicMaterial map={texture} toneMapped={false} />
    </mesh>
  );
}