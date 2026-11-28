"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "adab_charter_held_v1";

export function CharterConsentBar() {
  const [mounted, setMounted] = useState(false);
  const [notedAt, setNotedAt] = useState<string | null>(null);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    try {
      const saved =
        window.localStorage.getItem(STORAGE_KEY) ||
        window.localStorage.getItem("adab_charter_accepted_v1");
      if (saved) setNotedAt(saved);
    } catch {
      // Ignore storage access errors in private browsing modes.
    }
    setMounted(true);
  }, []);

  function handleHoldUsToIt() {
    const stamp = new Date().toISOString().slice(0, 10);
    setNotedAt(stamp);
    try {
      window.localStorage.setItem(STORAGE_KEY, stamp);
    } catch {
      // Ignore storage errors; state still updates for this session.
    }
  }

  function handleReopen() {
    setNotedAt(null);
    setDismissed(false);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
      window.localStorage.removeItem("adab_charter_accepted_v1");
    } catch {
      // Ignore storage errors.
    }
  }

  if (!mounted) return null;

  if (notedAt) {
    return (
      <div className="mx-auto max-w-[780px] px-6 pb-8 text-center">
        <p className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-line bg-surface px-4 py-1.5 text-xs text-muted">
          <span
            className="inline-block h-1.5 w-1.5 rounded-full bg-accent"
            aria-hidden="true"
          />
          <span>
            Adab Studio signed this Charter · Noted on this browser ({notedAt})
            · Zero tracking cookies.
          </span>
          <button
            type="button"
            onClick={handleReopen}
            className="underline underline-offset-2 hover:text-ink cursor-pointer"
          >
            Show notice
          </button>
        </p>
      </div>
    );
  }

  if (dismissed) return null;

  return (
    <aside
      role="region"
      aria-label="Adab Charter commitment notice"
      className="fixed inset-x-0 bottom-0 z-50 border-t-2 border-ink bg-paper/95 shadow-[0_-8px_30px_rgba(28,36,50,0.12)] backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-[960px] flex-col gap-4 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="max-w-[620px] space-y-1">
          <p className="text-[11px] font-bold uppercase tracking-widest text-accent">
            No tracking cookies · Signed by us, not imposed on you
          </p>
          <p className="text-sm leading-relaxed text-ink">
            Other banners ask you to surrender to surveillance. We store zero ad
            or analytics cookies, and we already signed the five articles below:
            no ghostwriting your voice, no freezing you inside yesterday&apos;s
            memory, and no locked silos.
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleHoldUsToIt}
            className="btn primary"
          >
            Hold us to it
          </button>
          <a
            href="#articles"
            onClick={() => setDismissed(true)}
            className="btn ghost"
          >
            Read what binds us
          </a>
        </div>
      </div>
    </aside>
  );
}
