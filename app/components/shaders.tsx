"use client";
import { useEffect, useState } from "react";
import {
  Dithering,
  GrainGradient,
  MeshGradient,
} from "@paper-design/shaders-react";

// Shaders take literal colors, so they follow the theme and motion
// preference from the document instead of CSS variables.
export function useScene() {
  const [dark, setDark] = useState(false);
  const [still, setStill] = useState(false);
  useEffect(() => {
    const root = document.documentElement;
    const read = () => setDark(root.dataset.theme === "dark");
    read();
    const observer = new MutationObserver(read);
    observer.observe(root, { attributeFilter: ["data-theme"] });
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setStill(motion.matches);
    sync();
    motion.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", sync);
    };
  }, []);
  return { dark, still };
}

const fill = { width: "100%", height: "100%" };

export function HeroShader() {
  const { dark, still } = useScene();
  return (
    <MeshGradient
      className="shader"
      style={fill}
      colors={
        dark
          ? ["#07090d", "#14276e", "#283996", "#0b4642", "#11192e"]
          : ["#dce7ff", "#9bb8ff", "#4d78ff", "#a9e4d7", "#f0f4ff"]
      }
      distortion={0.72}
      swirl={0.42}
      grainMixer={0.1}
      grainOverlay={dark ? 0.16 : 0.08}
      speed={still ? 0 : 0.18}
    />
  );
}

export function GlazeAuroraShader() {
  const { dark, still } = useScene();
  return (
    <MeshGradient
      className="shader"
      style={fill}
      colors={
        dark
          ? ["#080d1a", "#1f42db", "#0d7a69", "#4f32c2", "#0a1628"]
          : ["#c9dcff", "#7fa6ff", "#74d8c5", "#b7a5ff", "#eef3ff"]
      }
      distortion={0.85}
      swirl={0.58}
      grainMixer={0.08}
      grainOverlay={0.08}
      speed={still ? 0 : 0.34}
    />
  );
}

const stageShapes = ["warp", "dots", "ripple", "sphere"] as const;
const stageInk = {
  light: ["#2445e6", "#6d4aff", "#0d8a6a", "#b86214"],
  dark: ["#7aa2ff", "#a78bfa", "#4cd4a9", "#f0a957"],
};

export function StageShader({ index }: { index: number }) {
  const { dark, still } = useScene();
  return (
    <Dithering
      className="shader"
      style={fill}
      colorBack={dark ? "#0e1117" : "#ffffff"}
      colorFront={stageInk[dark ? "dark" : "light"][index]}
      shape={stageShapes[index]}
      type="4x4"
      size={2}
      scale={0.9}
      speed={still ? 0 : 0.3}
    />
  );
}

export function CtaShader() {
  const { dark, still } = useScene();
  return (
    <GrainGradient
      className="shader"
      style={fill}
      colorBack={dark ? "#07090d" : "#0b142c"}
      colors={["#2445e6", "#6fa2ff", "#0d8a6a", "#5f4be8", "#182c61"]}
      shape="corners"
      softness={0.62}
      intensity={0.55}
      noise={0.32}
      speed={still ? 0 : 0.34}
    />
  );
}

// A configurable mesh field for example pages with their own palettes.
export function Mesh({
  colors,
  distortion = 0.8,
  swirl = 0.4,
  grain = 0.06,
}: {
  colors: string[];
  distortion?: number;
  swirl?: number;
  grain?: number;
}) {
  const { still } = useScene();
  return (
    <MeshGradient
      className="shader"
      style={fill}
      colors={colors}
      distortion={distortion}
      swirl={swirl}
      grainOverlay={grain}
      speed={still ? 0 : 0.18}
    />
  );
}
