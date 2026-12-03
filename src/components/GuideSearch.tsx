"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import type { SearchEntry } from "@/lib/manual";

/**
 * The guide's search: ⌘K (Mac) or Ctrl+K opens it from any guide page, as does the button in the
 * top bar. Every word typed must appear in a topic or step; titles rank first. Arrows move,
 * Enter opens, Esc closes.
 */
export function GuideSearch({ entries }: { entries: SearchEntry[] }) {
  const router = useRouter();
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [q, setQ] = useState("");
  const [at, setAt] = useState(0);
  // ⌘K on Apple devices, Ctrl K elsewhere; the server renders ⌘K.
  const mac = useSyncExternalStore(() => () => {}, () => /Mac|iPhone|iPad/.test(navigator.platform), () => true);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        open();
      }
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, []);

  const results = useMemo(() => {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    if (!words.length) return entries.filter((e) => !e.href.includes("#")).slice(0, 8); // nothing typed: the topics
    return entries
      .map((e) => {
        const title = e.title.toLowerCase(), all = `${title} ${e.line} ${e.topic} ${e.text}`.toLowerCase();
        if (!words.every((w) => all.includes(w))) return null;
        return { e, score: words.filter((w) => title.includes(w)).length * 3 + words.filter((w) => e.line.toLowerCase().includes(w)).length };
      })
      .filter((x): x is { e: SearchEntry; score: number } => !!x)
      .sort((a, b) => b.score - a.score)
      .slice(0, 8)
      .map((x) => x.e);
  }, [q, entries]);

  function open() {
    setQ("");
    setAt(0);
    dialog.current?.showModal();
    requestAnimationFrame(() => input.current?.focus());
  }
  function go(e: SearchEntry | undefined) {
    if (!e) return;
    dialog.current?.close();
    router.push(e.href);
  }

  return (
    <>
      <button type="button" className="nx-search-btn" onClick={open} aria-keyshortcuts="Meta+K Control+K">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
          <circle cx="11" cy="11" r="7" />
          <path d="M20 20l-3.5-3.5" />
        </svg>
        Search the guide
        <kbd>{mac ? "⌘K" : "Ctrl K"}</kbd>
      </button>
      <dialog ref={dialog} className="nx-search" aria-label="Search the guide" onClick={(e) => e.target === dialog.current && dialog.current?.close()}>
        <div className="nx-search-box">
          <input
            ref={input}
            type="search"
            value={q}
            placeholder="Search every feature and step…"
            role="combobox"
            aria-expanded="true"
            aria-controls="nx-search-list"
            aria-activedescendant={results[at] ? `nx-r-${at}` : undefined}
            onChange={(e) => {
              setQ(e.target.value);
              setAt(0);
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") { e.preventDefault(); setAt((a) => Math.min(a + 1, results.length - 1)); }
              if (e.key === "ArrowUp") { e.preventDefault(); setAt((a) => Math.max(a - 1, 0)); }
              if (e.key === "Enter") { e.preventDefault(); go(results[at]); }
            }}
          />
          <ul id="nx-search-list" role="listbox" className="nx-search-list">
            {results.map((r, i) => (
              <li key={r.href} id={`nx-r-${i}`} role="option" aria-selected={i === at} onMouseEnter={() => setAt(i)} onClick={() => go(r)}>
                <small>{r.topic}</small>
                <b>{r.title}</b>
                <span>{r.line}</span>
              </li>
            ))}
            {!results.length && <li className="nx-search-none">Nothing matches “{q}”. Try fewer words, or a button&apos;s name.</li>}
          </ul>
        </div>
      </dialog>
    </>
  );
}
