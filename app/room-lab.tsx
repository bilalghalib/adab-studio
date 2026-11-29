"use client";

import { useState } from "react";

interface RoomExample {
  id: string;
  label: string;
  toGetTitle: string;
  toGetPrompt: string;
  toGetRoom: string;
  toGiveTitle: string;
  toGiveRoom: string;
  whatChanges: string;
}

const ROOMS: RoomExample[] = [
  {
    id: "writing",
    label: "1. The writing desk (Cursive)",
    toGetTitle: "Designed to get a finished paper",
    toGetPrompt: "Write a clear 5-paragraph essay arguing why print spread slowly in the Ottoman Empire.",
    toGetRoom:
      "The cursor waits inside a box marked Generate Draft. You hand over the blank page, accept five tidy paragraphs, and walk away with a product you did not struggle through or change your mind inside.",
    toGiveTitle: "Designed to leave a stronger writer",
    toGiveRoom:
      "Your Page on the right admits only your own words and pen ink. In the margin on the left, software searches real historical passages, tests your weakest claim, and steps back so you write the next paragraph yourself.",
    whatChanges:
      "Midway through paragraph two, you realize you disagree with your own opening sentence. Because you did the writing, that shift changes you, and you can defend the whole piece with the laptop closed.",
  },
  {
    id: "coaching",
    label: "2. The conversation (Sourced)",
    toGetTitle: "Designed to get a clean profile",
    toGetPrompt:
      "Remember the user's preferences and quiz them on their stated goal at every turn.",
    toGetRoom:
      'You casually mention "I might meet Friday this week," and the system quietly saves "Always available Fridays." When you ask where to start, it insists on quizzing you toward an outcome you have not chosen yet.',
    toGiveTitle: "Designed to keep intent alive",
    toGiveRoom:
      'Every inference sits beside your exact words. The prompt states what goal it expects, welcomes "Wrong goal, just show me how this works first," and lets you retire yesterday\'s note when today looks different.',
    whatChanges:
      "You are not steered by a hidden rubric or locked inside a half-formed remark from last month. You loop back, correct what was misread, and keep moving freely.",
  },
  {
    id: "community",
    label: "3. The school hall (Find Your People)",
    toGetTitle: "Designed to automate the schedule",
    toGetPrompt: "Find food box availability and broadcast Thursday pickup times immediately.",
    toGetRoom:
      "Search finds an older bulletin promising thirty boxes and fires off an announcement right away. By the time the pantry coordinator sees it, only twelve boxes can actually make Thursday.",
    toGiveTitle: "Designed to buy time for neighbours",
    toGiveRoom:
      "Local search surfaces the thirty-box notice in seconds and puts the coordinator's name at the top. The principal picks up the phone on Tuesday, hears twelve boxes are ready, and updates everyone before anything goes out.",
    whatChanges:
      "Speed serves the room instead of bypassing it. Both people leave the moment with more trust than when they walked in.",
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
  beginner: "Starting cold",
  tentative: "Thinking out loud",
  redirect: "Asking to change course",
};

export function RoomInvitationLab() {
  const [selectedId, setSelectedId] = useState<string>(ROOMS[0].id);
  const [posture, setPosture] = useState<"get" | "give">("give");

  const [liveOpen, setLiveOpen] = useState(false);
  const [customDraft, setCustomDraft] = useState("");
  const [loadingLive, setLoadingLive] = useState(false);
  const [liveResult, setLiveResult] = useState<LiveColdRead | null>(null);
  const [liveError, setLiveError] = useState<string | null>(null);

  const active = ROOMS.find((r) => r.id === selectedId) || ROOMS[0];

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
            ? "Rate limit reached. Try again in a moment or open Sourced Studio."
            : "Could not complete the live prompt check right now.",
        );
      }
      setLiveResult((await res.json()) as LiveColdRead);
    } catch (err) {
      setLiveError(
        err instanceof Error
          ? err.message
          : "Could not run the live check right now.",
      );
    } finally {
      setLoadingLive(false);
    }
  }

  return (
    <div className="my-12 rounded-xl border border-line bg-surface p-6 sm:p-8 shadow-[0_6px_24px_rgba(28,36,50,0.04)]">
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line pb-4">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-widest text-accent">
            See it in the room
          </p>
          <h3 className="mt-1 text-xl tracking-tight text-ink sm:text-2xl">
            How a small shift in intent changes what a tool invites next
          </h3>
        </div>
        <button
          type="button"
          onClick={() => setLiveOpen((v) => !v)}
          className="text-xs font-semibold text-accent underline underline-offset-4 hover:text-ink cursor-pointer"
        >
          {liveOpen ? "Back to the three rooms" : "Try your own prompt live →"}
        </button>
      </div>

      {!liveOpen ? (
        <div className="mt-5 space-y-5">
          <div className="flex flex-wrap gap-2">
            {ROOMS.map((room) => (
              <button
                key={room.id}
                type="button"
                onClick={() => setSelectedId(room.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer border ${
                  room.id === active.id
                    ? "border-ink bg-ink text-white"
                    : "border-line bg-paper text-muted hover:text-ink"
                }`}
              >
                {room.label}
              </button>
            ))}
          </div>

          <div className="inline-flex rounded-full border border-line bg-paper p-1">
            <button
              type="button"
              onClick={() => setPosture("get")}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                posture === "get"
                  ? "bg-ink text-white"
                  : "text-muted hover:text-ink"
              }`}
            >
              Built to get an outcome
            </button>
            <button
              type="button"
              onClick={() => setPosture("give")}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                posture === "give"
                  ? "bg-accent text-white"
                  : "text-muted hover:text-ink"
              }`}
            >
              Built to strengthen the room
            </button>
          </div>

          <div className="rounded-xl border border-line bg-paper/60 p-5 sm:p-6 space-y-4">
            <h4 className="serif text-xl text-ink">
              {posture === "give" ? active.toGiveTitle : active.toGetTitle}
            </h4>
            <p className="text-[15px] leading-relaxed text-ink/90">
              {posture === "give" ? active.toGiveRoom : active.toGetRoom}
            </p>
            {posture === "give" ? (
              <p className="border-t border-line pt-3 text-sm leading-relaxed text-muted">
                <strong className="font-semibold text-accent">
                  Why it matters:{" "}
                </strong>
                {active.whatChanges}
              </p>
            ) : (
              <p className="border-t border-line pt-3 text-xs leading-relaxed text-muted">
                Typical starting prompt: &ldquo;{active.toGetPrompt}&rdquo;
              </p>
            )}
          </div>
        </div>
      ) : (
        <form onSubmit={runLiveCheck} className="mt-5 space-y-4">
          <p className="text-sm leading-relaxed text-muted">
            Paste any prompt you use today. Sourced will test it cold across a
            beginner, someone thinking out loud, and someone asking to change
            course, so you can see what kind of room those words quietly create.
          </p>
          <textarea
            value={customDraft}
            onChange={(e) => setCustomDraft(e.target.value)}
            rows={4}
            maxLength={6000}
            placeholder="e.g. You are a thoughtful tutor. Help me prepare a 10-minute talk on a book I just finished."
            className="w-full rounded-lg border border-line bg-paper/60 p-3.5 text-sm leading-relaxed text-ink focus:border-accent focus:outline-none"
          />
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="submit"
              disabled={loadingLive || !customDraft.trim()}
              className="btn primary disabled:opacity-50"
            >
              {loadingLive
                ? "Testing three live turns..."
                : "See what this prompt invites"}
            </button>
            <a
              href="https://sourced.adab.studio/studio/create/prompt"
              className="text-xs text-muted underline underline-offset-4 hover:text-ink"
            >
              Rewrite with your own context in Sourced Studio →
            </a>
          </div>

          {liveError && (
            <p role="alert" className="text-xs text-ink">
              {liveError}{" "}
              <a
                href="https://sourced.adab.studio/studio/create/prompt"
                className="text-accent underline"
              >
                Open Sourced Studio
              </a>
              .
            </p>
          )}

          {liveResult && (
            <div className="mt-4 space-y-4 border-t border-line pt-4">
              <p className="text-sm text-ink leading-relaxed">
                <strong className="font-semibold text-accent">
                  What this prompt seems to ask of the room:{" "}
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
