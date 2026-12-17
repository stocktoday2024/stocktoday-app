"use client";

import { useState, useRef, useEffect } from "react";

interface ShareButtonProps {
  title: string;
  slug: string;
  summary?: string;
  compact?: boolean;
}

export function ShareButton({ title, slug, summary, compact = false }: ShareButtonProps) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, [open]);

  const getUrl = () => {
    if (typeof window === "undefined") return `/article/${slug}`;
    return `${window.location.origin}/article/${slug}`;
  };

  const handleShareClick = async () => {
    const url = getUrl();
    if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
      try {
        await navigator.share({
          title,
          text: summary || title,
          url,
        });
        return;
      } catch (err) {
        if ((err as Error)?.name === "AbortError") return;
      }
    }
    setOpen((prev) => !prev);
  };

  const handleCopy = async () => {
    const url = getUrl();
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => {
        setCopied(false);
        setOpen(false);
      }, 1600);
    } catch {
      // Fallback for older browsers
      const input = document.createElement("input");
      input.value = url;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
      setCopied(true);
      setTimeout(() => {
        setCopied(false);
        setOpen(false);
      }, 1600);
    }
  };

  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(`${title} — ${getUrl()}`)}`;
  const twitterHref = `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(getUrl())}`;

  return (
    <div ref={containerRef} style={{ position: "relative", display: "inline-block" }}>
      <button
        type="button"
        onClick={handleShareClick}
        aria-label={`Share ${title}`}
        title="Share article"
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 6,
          padding: compact ? "4px 8px" : "6px 12px",
          borderRadius: "var(--radius-sm)",
          border: `1px solid ${copied ? "var(--teal)" : "var(--border)"}`,
          background: copied ? "rgba(45, 212, 191, 0.15)" : "var(--panel)",
          color: copied ? "var(--teal)" : "var(--muted)",
          fontSize: compact ? "0.75rem" : "0.8rem",
          fontWeight: 600,
          cursor: "pointer",
          transition: "all 0.15s ease",
        }}
      >
        <svg
          width={compact ? 13 : 14}
          height={compact ? 13 : 14}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="18" cy="5" r="3" />
          <circle cx="6" cy="12" r="3" />
          <circle cx="18" cy="19" r="3" />
          <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
          <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
        </svg>
        <span>{copied ? "Copied!" : "Share"}</span>
      </button>

      {open && (
        <div
          role="menu"
          style={{
            position: "absolute",
            right: 0,
            bottom: compact ? "calc(100% + 6px)" : undefined,
            top: compact ? undefined : "calc(100% + 6px)",
            minWidth: 180,
            background: "var(--panel)",
            border: "1px solid var(--chip-border)",
            borderRadius: "var(--radius-sm)",
            boxShadow: "0 10px 30px rgba(0, 0, 0, 0.45)",
            padding: 6,
            zIndex: 60,
            display: "flex",
            flexDirection: "column",
            gap: 4,
          }}
        >
          <button
            type="button"
            onClick={handleCopy}
            style={{
              textAlign: "left",
              padding: "7px 10px",
              borderRadius: 6,
              border: "none",
              background: "transparent",
              color: copied ? "var(--teal)" : "var(--text)",
              fontSize: "0.8rem",
              fontWeight: 600,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <span>{copied ? "✓" : "🔗"}</span>
            <span>{copied ? "Link Copied!" : "Copy article link"}</span>
          </button>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            style={{
              padding: "7px 10px",
              borderRadius: 6,
              color: "var(--up)",
              fontSize: "0.8rem",
              fontWeight: 600,
              textDecoration: "none",
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <span>💬</span>
            <span>Share on WhatsApp</span>
          </a>

          <a
            href={twitterHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            style={{
              padding: "7px 10px",
              borderRadius: 6,
              color: "var(--text)",
              fontSize: "0.8rem",
              fontWeight: 600,
              textDecoration: "none",
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <span>𝕏</span>
            <span>Share on X</span>
          </a>
        </div>
      )}
    </div>
  );
}
