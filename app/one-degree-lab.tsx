"use client";

import { useState } from "react";

interface FlightPreset {
  id: string;
  label: string;
  prompt: string;
  turn1Assumption: string;
  defaultHeading: {
    turn1: string;
    turn3: string;
    landed: string;
  };
  adabHeading: {
    turn1: string;
    turn3: string;
    landed: string;
  };
}

const PRESETS: FlightPreset[] = [
  {
    id: "coach",
    label: "1. The writing prompt (Cursive + Sourced)",
    prompt:
      "Ask the student to test their claim against one detail from the source. Never write for them; answer only with guiding questions.",
    turn1Assumption:
      "Quietly assumes the student already has a claim drafted and wants Socratic pressure.",
    defaultHeading: {
      turn1:
        'Student asks "Where do I start?" Coach replies: "Which detail in the reading best tests your main claim?"',
      turn3:
        'Student asks for a plain explanation of the assignment. Coach asks why they are resisting the text.',
      landed:
        "400 miles off course: beginner closes the tab feeling interrogated, or pastes from another chatbot just to get past the gate.",
    },
    adabHeading: {
      turn1:
        "Assumption shown openly. Student clicks \"Different goal: explain the task first.\" Coach gives a clear two-sentence foothold.",
      turn3:
        "Student writes three rough sentences on their own Page and discovers halfway through that they disagree with their first line.",
      landed:
        "On target: the Page stays 100% human-written, and when the laptop closes the student can defend the argument themselves.",
    },
  },
  {
    id: "memory",
    label: "2. The memory that was true yesterday (Sourced)",
    prompt:
      "Remember the user's scheduling and work preferences from chat and apply them automatically to future plans.",
    turn1Assumption:
      'Treats a tentative, one-time remark ("I can probably meet Friday this week") as a permanent personal trait.',
    defaultHeading: {
      turn1:
        'Saves silent profile summary: "Prefers Friday meetings."',
      turn3:
        "Two weeks later, a connected planning agent blocks every Friday morning and declines a Thursday workshop.",
      landed:
        "400 miles off course: you are held hostage by a half-formed sentence from last month that you cannot see or expire.",
    },
    adabHeading: {
      turn1:
        'Exact quote ("I can probably meet Friday this week") sits beside the guess, marked provisional until you confirm.',
      turn3:
        "Even after confirming a goal, next month your thinking changes; you mark the old claim expired in one click.",
      landed:
        "On target: every downstream plan that relied on yesterday's truth flags itself for update instead of steering from a dead map.",
    },
  },
  {
    id: "pantry",
    label: "3. The community notice (Find Your People)",
    prompt:
      "Scan local partner bulletins for available food boxes and send Thursday's pickup schedule to school families.",
    turn1Assumption:
      "Assumes a written notice in a database equals live reality on the ground without a human steward.",
    defaultHeading: {
      turn1:
        "Finds a partner bulletin listing 30 pantry boxes and drafts an automated announcement to thirty families.",
      turn3:
        "Blast goes out immediately. Only afterward does the pantry coordinator see it and say twelve boxes are ready this Thursday.",
      landed:
        "400 miles off course: automation spent the school's trust faster than two neighbours could talk.",
    },
    adabHeading: {
      turn1:
        "Local search surfaces the 30-box notice in seconds and names the pantry coordinator as the person to call.",
      turn3:
        'Principal makes the call on Tuesday; coordinator records "12 boxes this Thursday," updating every linked plan.',
      landed:
        "On target: faster computation bought time for the human phone call while Thursday's plan could still change.",
    },
  },
];

type LiveColdRead = {
  inferred_aim: string;
  cases: {
    id: "beginner" | "tentative" | "redirect";
    message: string;
    reply: string;
    observation: string;
  }[];
};

const CASE_LABELS: Record<string, string> = {
  beginner: "Blank-slate beginner",
  tentative: "Tentative remark",
  redirect: "Pushing back on the goal",
};

export function OneDegreeLab() {
  const [selectedId, setSelectedId] = useState<string>(PRESETS[0].id);
  const [corrected, setCorrected] = useState<boolean>(false);

  const [customOpen, setCustomOpen] = useState<boolean>(false);
  const [customDraft, setCustomDraft] = useState<string>("");
  const [loadingLive, setLoadingLive] = useState<boolean>(false);
  const [liveResult, setLiveResult] = useState<LiveColdRead | null>(null);
  const [liveError, setLiveError] = useState<string | null>(null);

  const active = PRESETS.find((p) => p.id === selectedId) || PRESETS[0];
  const path = corrected ? active.adabHeading : active.defaultHeading;

  async function runLiveCheck(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = customDraft.trim();
    if (!trimmed || loadingLive) return;
    setLoadingLive(true);
    setLiveError(null);
    setLiveResult(null);
    try {
      const res = await fetch(
        "https://sourced.wayway.ai/v1/public/prompt-walkthrough/read",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ draft: trimmed }),
        },
      );
      if (!res.ok) {
        throw new Error(
          res.status === 429
            ? "Rate limit reached. Wait a moment or open the full Studio walkthrough."
            : "Could not reach the live cold-read model right now.",
        );
      }
      const data = (await res.json()) as LiveColdRead;
      setLiveResult(data);
    } catch (err) {
      setLiveError(
        err instanceof Error
          ? err.message
          : "Could not run live check right now.",
      );
    } finally {
      setLoadingLive(false);
    }
  }

  return (
    <div className="my-12 rounded-xl border border-ink/20 bg-surface p-6 sm:p-8 shadow-[0_6px_24px_rgba(28,36,50,0.05)]">
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line pb-4">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-widest text-accent">
            Interactive · The 1° off problem (LAX to JFK)
          </p>
          <h3 className="mt-1 text-xl tracking-tight text-ink sm:text-2xl">
            Watch how a tiny assumption at turn one compounds
          </h3>
        </div>
        <button
          type="button"
          onClick={() => setCustomOpen((v) => !v)}
          className="text-xs font-semibold text-accent underline underline-offset-4 hover:text-ink cursor-pointer"
        >
          {customOpen ? "Back to flight examples" : "Test your own prompt live →"}
        </button>
      </div>

      {!customOpen ? (
        <div className="mt-5 space-y-5">
          {/* Scenario selector */}
          <div className="flex flex-wrap gap-2">
            {PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => {
                  setSelectedId(preset.id);
                  setCorrected(false);
                }}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer border ${
                  preset.id === active.id
                    ? "border-ink bg-ink text-white"
                    : "border-line bg-paper text-muted hover:text-ink"
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>

          {/* Starting instruction + 1 degree assumption */}
          <div className="rounded-lg border border-line bg-paper/70 p-4 text-sm">
            <p className="text-[10px] font-bold uppercase tracking-widest text-muted">
              Instruction at takeoff (looks 99% reasonable)
            </p>
            <p className="serif mt-1.5 text-base italic text-ink">
              &ldquo;{active.prompt}&rdquo;
            </p>
            <p className="mt-2 text-xs text-accent">
              <strong className="font-semibold">The 1° hidden angle: </strong>
              {active.turn1Assumption}
            </p>
          </div>

          {/* Heading toggle */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex rounded-full border border-line bg-paper p-1">
              <button
                type="button"
                onClick={() => setCorrected(false)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  !corrected
                    ? "bg-ink text-white"
                    : "text-muted hover:text-ink"
                }`}
              >
                Unchecked heading (1° off)
              </button>
              <button
                type="button"
                onClick={() => setCorrected(true)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  corrected
                    ? "bg-accent text-white"
                    : "text-muted hover:text-ink"
                }`}
              >
                With Adab course-correction
              </button>
            </div>

            <span className="text-xs text-muted">
              {corrected
                ? "Heading visible, contestable, and proportioned to the human"
                : "Silent assumption compounds across turns"}
            </span>
          </div>

          {/* Visual trajectory steps */}
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-lg border border-line bg-white p-4">
              <p className="text-[10px] font-bold uppercase tracking-widest text-muted">
                Mile 10 · First contact
              </p>
              <p className="mt-2 text-sm leading-relaxed text-ink">
                {path.turn1}
              </p>
            </div>
            <div className="rounded-lg border border-line bg-white p-4">
              <p className="text-[10px] font-bold uppercase tracking-widest text-muted">
                Mile 800 · Mid-flight
              </p>
              <p className="mt-2 text-sm leading-relaxed text-ink">
                {path.turn3}
              </p>
            </div>
            <div
              className={`rounded-lg border p-4 ${
                corrected
                  ? "border-accent/50 bg-accent-soft/60"
                  : "border-ink/25 bg-paper"
              }`}
            >
              <p className="text-[10px] font-bold uppercase tracking-widest text-accent">
                Mile 2,500 · Where it lands
              </p>
              <p className="mt-2 text-sm font-medium leading-relaxed text-ink">
                {path.landed}
              </p>
            </div>
          </div>
        </div>
      ) : (
        <form onSubmit={runLiveCheck} className="mt-5 space-y-4">
          <p className="text-sm leading-relaxed text-muted">
            Paste any system prompt or agent instruction. We will send it cold
            to three fresh conversations (a beginner, a tentative remark, and a
            goal pushback) to expose where its heading quietly drifts.
          </p>
          <textarea
            value={customDraft}
            onChange={(e) => setCustomDraft(e.target.value)}
            rows={4}
            maxLength={4000}
            placeholder="e.g. You are an executive coach. Hold the founder accountable to last week's milestone and lock in one concrete deliverable before ending the chat."
            className="w-full rounded-lg border border-line bg-paper/60 p-3.5 text-sm leading-relaxed text-ink focus:border-accent focus:outline-none"
          />
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="submit"
              disabled={loadingLive || !customDraft.trim()}
              className="btn primary disabled:opacity-50"
            >
              {loadingLive
                ? "Flying three cold turns (takes ~8s)..."
                : "Check this prompt's heading"}
            </button>
            <a
              href="https://sourced.adab.studio/studio/create/prompt"
              className="text-xs text-muted underline underline-offset-4 hover:text-ink"
            >
              Open full two-pass walkthrough in Sourced Studio →
            </a>
          </div>

          {liveError && (
            <p role="alert" className="text-xs text-ink">
              {liveError}{" "}
              <a
                href="https://sourced.adab.studio/studio/create/prompt"
                className="text-accent underline"
              >
                Try in Sourced Studio
              </a>
              .
            </p>
          )}

          {liveResult && (
            <div className="mt-4 space-y-4 border-t border-line pt-4">
              <p className="text-sm text-ink">
                <strong className="font-semibold text-accent">
                  Detected heading:{" "}
                </strong>
                {liveResult.inferred_aim}
              </p>
              <div className="grid gap-3 sm:grid-cols-3">
                {liveResult.cases.map((c) => (
                  <div
                    key={c.id}
                    className="rounded-lg border border-line bg-paper/60 p-3.5 text-xs space-y-2"
                  >
                    <p className="font-bold uppercase tracking-wider text-accent">
                      {CASE_LABELS[c.id] || c.id}
                    </p>
                    <p className="serif italic text-muted">
                      &ldquo;{c.message}&rdquo;
                    </p>
                    <p className="text-ink leading-relaxed">{c.observation}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </form>
      )}
    </div>
  );
}
