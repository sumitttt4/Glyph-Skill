"use client";
import { useRef, useState } from "react";
import { Dithering } from "@paper-design/shaders-react";
import { useScene } from "./shaders";

const shapes = ["warp", "dots", "ripple", "sphere"] as const;
const colors = {
  light: ["#2445e6", "#0d8a6a", "#6d4aff", "#c46214"],
  dark: ["#7aa2ff", "#4cd4a9", "#b08cff", "#f0a957"],
} as const;

export function DitherCard({
  as = "article",
  className = "",
  shapeIndex = 0,
  children,
}: {
  as?: "article" | "li" | "div";
  className?: string;
  shapeIndex?: number;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const { dark, still } = useScene();
  const [mounted, setMounted] = useState(false);
  const [hovered, setHovered] = useState(false);

  function onPointerEnter(e: React.PointerEvent<HTMLElement>) {
    if (e.pointerType !== "mouse") return;
    setMounted(true);
    setHovered(true);
    updateCoords(e);
  }

  function onPointerMove(e: React.PointerEvent<HTMLElement>) {
    if (e.pointerType !== "mouse") return;
    updateCoords(e);
  }

  function onPointerLeave() {
    setHovered(false);
  }

  function updateCoords(e: React.PointerEvent<HTMLElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  }

  const Tag = as;

  return (
    <Tag
      ref={ref as never}
      className={`dither-card ${hovered ? "is-hovered" : ""} ${className}`}
      onPointerEnter={onPointerEnter}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      <div className="dither-bg" aria-hidden="true">
        {mounted && (
          <Dithering
            className="shader"
            style={{ width: "100%", height: "100%" }}
            colorBack={dark ? "#111114" : "#ffffff"}
            colorFront={colors[dark ? "dark" : "light"][shapeIndex % colors.dark.length]}
            shape={shapes[shapeIndex % shapes.length]}
            type="4x4"
            size={2}
            scale={0.95}
            speed={still || !hovered ? 0 : 0.45}
          />
        )}
      </div>
      {children}
    </Tag>
  );
}
