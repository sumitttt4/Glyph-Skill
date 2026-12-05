"use client";
import { useEffect, useState } from "react";
import { Star } from "lucide-react";

const FALLBACK_STARS = 17;
const CACHE_KEY = "ds-gh-stars-v1";
const CACHE_TTL_MS = 10 * 60 * 1000;

function formatStars(n: number) {
  if (n >= 1000) return `${(n / 1000).toFixed(1).replace(/\.0$/, "")}k`;
  return n.toLocaleString("en-US");
}

export function useGitHubStars(repo = "sumitttt4/Glyph-Skill", fallback = FALLBACK_STARS) {
  const [stars, setStars] = useState<number>(fallback);

  useEffect(() => {
    let active = true;
    const key = `${CACHE_KEY}:${repo}`;
    try {
      const raw = sessionStorage.getItem(key);
      if (raw) {
        const parsed = JSON.parse(raw) as { count: number; ts: number };
        if (typeof parsed.count === "number" && Date.now() - parsed.ts < CACHE_TTL_MS) {
          setStars(parsed.count);
          return;
        }
      }
    } catch {}

    const controller = new AbortController();
    fetch(`https://api.github.com/repos/${repo}`, {
      headers: { Accept: "application/vnd.github+json" },
      signal: controller.signal,
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data || typeof data.stargazers_count !== "number") return;
        setStars(data.stargazers_count);
        try {
          sessionStorage.setItem(
            key,
            JSON.stringify({ count: data.stargazers_count, ts: Date.now() }),
          );
        } catch {}
      })
      .catch(() => {});

    return () => {
      active = false;
      controller.abort();
    };
  }, [repo]);

  return stars;
}

function GitHubMark() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

export function GitHubStarsButton({
  variant = "header",
  repo = "sumitttt4/Glyph-Skill",
  fallback = FALLBACK_STARS,
}: {
  variant?: "header" | "hero";
  repo?: string;
  fallback?: number;
}) {
  const stars = useGitHubStars(repo, fallback);
  const formatted = formatStars(stars);

  return (
    <a
      className={variant === "hero" ? "gh-stars-btn gh-stars-hero" : "gh-stars-btn"}
      href={`https://github.com/${repo}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Star ${repo} on GitHub (${formatted} stars)`}
    >
      <GitHubMark />
      <span className="gh-stars-label">{variant === "hero" ? "Star on GitHub" : "Star"}</span>
      <span className="gh-stars-count">
        <Star size={12} fill="currentColor" aria-hidden="true" />
        <span>{formatted}</span>
      </span>
    </a>
  );
}

export function GitHubStarMetric() {
  const stars = useGitHubStars();
  return <>{formatStars(stars)}</>;
}
