"use client";
import { useRef, useState } from "react";
import { Dithering } from "@paper-design/shaders-react";
import { useScene } from "./shaders";

const shapes = ["warp", "dots", "ripple", "sphere"] as const;
const colors = {
  light: ["#1a45e8", "#0d8a6a", "#1a45e8", "#b85c12"],
  dark: ["#6d95ff", "#4cd4a9", "#6d95ff", "#f0a957"],
} as const;

export function DitherCard({
  as = "article",
  className = "",
  shapeIndex = 0,
  children,
}: {
  as?: "article" | "li" | "div" | "section";
  className?: string;
  shapeIndex?: number;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const { dark, still } = useScene();
  const [mounted, setMounted] = useState(false);
  const [hovered, setHovered] = useState(false);

  function updateCoords(e: React.PointerEvent<HTMLElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  }

  function onPointerEnter(e: React.PointerEvent<HTMLElement>) {
    if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
    setMounted(true);
    setHovered(true);
    updateCoords(e);
  }

  function onPointerMove(e: React.PointerEvent<HTMLElement>) {
    if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
    updateCoords(e);
  }

  function onPointerDown(e: React.PointerEvent<HTMLElement>) {
    if (e.pointerType === "touch") {
      setMounted(true);
      setHovered(true);
      updateCoords(e);
    }
  }

  function onPointerLeave() {
    setHovered(false);
  }

  const Tag = as;

  return (
    <Tag
      ref={ref as never}
      className={`dither-card ${hovered ? "is-hovered" : ""} ${className}`}
      onPointerEnter={onPointerEnter}
      onPointerMove={onPointerMove}
      onPointerDown={onPointerDown}
      onPointerLeave={onPointerLeave}
    >
      <div className="dither-bg" aria-hidden="true">
        {mounted && (
          <Dithering
            className="shader"
            style={{ width: "100%", height: "100%" }}
            colorBack={dark ? "#0d0e12" : "#ffffff"}
            colorFront={colors[dark ? "dark" : "light"][shapeIndex % colors.dark.length]}
            shape={shapes[shapeIndex % shapes.length]}
            type="4x4"
            size={2}
            scale={0.95}
            speed={still || !hovered ? 0 : 0.4}
          />
        )}
      </div>
      <div className="dither-sheen" aria-hidden="true" />
      {children}
    </Tag>
  );
}
