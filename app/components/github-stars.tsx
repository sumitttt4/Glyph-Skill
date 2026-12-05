"use client";
import { useEffect, useState } from "react";
import { Star } from "lucide-react";

const REPO = "sumitttt4/Glyph-Skill";
const FALLBACK = 17;
const KEY = "ds-gh-stars";

// Shows the live star count; falls back to the last known number offline.
export function GitHubStars() {
  const [stars, setStars] = useState(FALLBACK);
  useEffect(() => {
    try {
      const cached = JSON.parse(sessionStorage.getItem(KEY) || "null");
      if (cached && Date.now() - cached.ts < 600000) {
        setStars(cached.n);
        return;
      }
    } catch {}
    const ctrl = new AbortController();
    fetch(`https://api.github.com/repos/${REPO}`, { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (typeof d?.stargazers_count !== "number") return;
        setStars(d.stargazers_count);
        try {
          sessionStorage.setItem(KEY, JSON.stringify({ n: d.stargazers_count, ts: Date.now() }));
        } catch {}
      })
      .catch(() => {});
    return () => ctrl.abort();
  }, []);
  return (
    <span className="gh-stars" aria-label={`${stars} stars`}>
      <Star size={12} aria-hidden="true" />
      {stars.toLocaleString("en-US")}
    </span>
  );
}
