import { CharterConsentBar } from "./charter-bar";

const SCENES = [
  {
    place: "The ear",
    scene:
      "A reader plays an Arabic sentence again, then rewinds to the English, until she hears for herself where the meaning turns.",
    outcome: "She leaves with an ear she did not have an hour ago.",
  },
  {
    place: "The page",
    scene:
      "A writer tests a claim against a source, writes three paragraphs of his own, and realizes halfway through that he disagrees with his opening sentence.",
    outcome: "He shares the paragraph that changed his mind, and can defend every line of it.",
  },
  {
    place: "The call",
    scene:
      "A school notice says the food pantry has thirty boxes. Fast search surfaces who to ask so the coordinator can reply that twelve are ready for Thursday.",
    outcome: "The human answer arrives while Thursday's plan can still change.",
  },
];

const WORKS = [
  {
    name: "Cursive",
    href: "https://cursivegpt.com",
    status: "Active",
    tagline: "Leaves the sentence to the writer",
    handOver: "Searching sources, checking claims against passages, and keeping provenance.",
    sorryToMiss: "Writing on the Page itself, discovering what you think mid-sentence, and defending the work with the laptop closed.",
    body: "A writing and ink workspace with bounded AI tools beside every Page. The tools question, challenge, and surface passages, then stop talking so you can write.",
  },
  {
    name: "Versed",
    href: undefined,
    status: "Active",
    tagline: "Supplies a voice so the reader develops an ear",
    handOver: "Clean bilingual pronunciation and sentence-by-sentence alignment.",
    sorryToMiss: "Replaying a line in Arabic and English until the cadence and meaning land in you.",
    body: "Hear a paragraph in Arabic, rewind, and hear it in English, back and forth until the meaning lands without anglicizing or summarizing the text away.",
  },
  {
    name: "Sourced",
    href: "https://sourced.adab.studio",
    status: "Active",
    tagline: "Lets an accurate old memory expire when you change",
    handOver: "Keeping exact quotes tied to every AI guess and flagging downstream plans when a claim changes.",
    sorryToMiss: "Deciding what you actually meant, redirecting a goal that does not fit, and outgrowing who you were yesterday.",
    body: "Tests what prompts quietly assume before they meet real people, keeps verbatim quotes beside interpretations, and lets people confirm, correct, or retire what apps carry forward.",
  },
  {
    name: "Find Your People",
    href: undefined,
    status: "Pilot",
    tagline: "Buys time for the phone call that changes the plan",
    handOver: "Searching local notices and checking claims across neighbours' Macs, PCs, and phones.",
    sorryToMiss: "Picking up the phone before an announcement goes out, and keeping a named human steward on every decision.",
    body: "Modeled on the Palestinian awnah, where neighbours gather for the olive harvest. Community devices help find the person with the answer and carry their correction back to everyone relying on it.",
  },
  {
    name: "Banter",
    href: undefined,
    status: "Active",
    tagline: "Lays out the slides while you talk to discover what you think",
    handOver: "Structuring live speech into clean slides saved directly in your own Google Drive.",
    sorryToMiss: "Talking an unformed idea out loud in the room until you hear what you actually believe.",
    body: "When speaking is how you think, nudging text boxes is not the craft you came to practice. Banter carries the layout and leaves the deck in your Drive, never locked in a platform.",
  },
];

const ARTICLES = [
  {
    roman: "Article I",
    axis: "Formation",
    title: "Practice Over Replacement",
    body: "Every piece of work makes two things: the work on the table, and the person who becomes able to do it again. We automate the drudgery a person gladly hands over and protect the struggle where an ear, a hand, a voice, or a judgment is formed. Scaffolding exists so the learner outgrows it.",
  },
  {
    roman: "Article II",
    axis: "Reality",
    title: "Provenance Over Fluency",
    body: "A picture of the world is not the world, and a model of a person is not the person. Verbatim human words, read source passages, code-computed numbers, and machine guesses remain visibly distinct. Machine prose never quietly passes as a human voice on a page, and where text cannot settle a question, our tools point back outside themselves: go read the passage, run the check, or ask the person.",
  },
  {
    roman: "Article III",
    axis: "Becoming",
    title: "Living Intent Over Frozen Profiles",
    body: "People rarely hold their real intent finished at turn one; we discover what we meant by doing the work or hearing an objection. Our tools expose what a prompt assumes about your goal, accept a change of direction without friction, and let even an accurate memory from yesterday expire because the person who said it has grown or changed their mind.",
  },
  {
    roman: "Article IV",
    axis: "Stewardship",
    title: "Named Humans Over Faceless Automation",
    body: "Human capacity scales safely through classrooms, studios, and neighbourhoods modeled on mutual aid (awnah), where every consequential choice keeps a named, reachable human steward (khilafa). Faster computation must buy people time to make the call while Thursday's plan can still change, never spend their trust before anyone picks up the phone.",
  },
  {
    roman: "Article V",
    axis: "Sovereignty",
    title: "Open Ground Over Walled Silos",
    body: "Any interface can be re-coded in a weekend; earned trust and personal history cannot. Your notebooks, ink strokes, community notices, and confirmed context belong in open, documented formats on ground you choose: a file on your own laptop, a server run by your school or community, or a host you can leave at any hour with your record intact and every external read logged by receipt.",
  },
];

function ArrowIcon() {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="none"
      aria-hidden="true"
      className="translate-x-0 transition-transform group-hover:translate-x-0.5"
    >
      <path
        d="M2 6h8M7 3l3 3-3 3"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen pb-24">
      {/* Top Bar */}
      <nav className="sticky top-0 z-10 border-b border-line bg-paper/90 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[920px] items-center justify-between px-6 py-4">
          <span className="serif text-lg font-normal tracking-tight text-ink">
            Adab Studio
          </span>
          <div className="flex items-center gap-5 text-xs font-medium text-muted">
            <a href="#works" className="hover:text-ink transition-colors">
              Works
            </a>
            <a href="#practice" className="hover:text-ink transition-colors">
              The Practice
            </a>
            <a href="#articles" className="hover:text-ink transition-colors">
              The Charter
            </a>
          </div>
        </div>
      </nav>

      <main className="mx-auto max-w-[920px] px-6">
        {/* 1. SHOW FIRST: Opening & Three Living Scenes */}
        <section className="pt-14 pb-16 sm:pt-20 sm:pb-20">
          <h1 className="text-4xl leading-[1.12] tracking-tight text-ink sm:text-6xl">
            <span className="italic text-accent">Right time.</span>{" "}
            <span className="italic text-accent">Right place.</span>{" "}
            <span className="italic text-accent">Right thing.</span>
          </h1>

          <div className="mt-7 max-w-[690px] space-y-4 text-lg leading-[1.75] text-muted sm:text-xl">
            <p className="text-ink">
              We make tools for things people want to get good at, and things
              worth doing together. We want powerful AI in those moments, and we
              want the people involved to come away with more they can do for
              one another.
            </p>
            <p className="text-base sm:text-lg">
              You are never moved to master something by a lecture about effort.
              You watch another person do something remarkable, feel it in your
              chest, and want to go practice. Over time a student becomes
              someone a classmate asks for help, and a participant becomes
              someone who can host the next gathering:{" "}
              <strong className="serif font-normal italic text-ink">
                more people you can turn to.
              </strong>
            </p>
          </div>

          {/* Three concrete scenes */}
          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {SCENES.map((item) => (
              <div
                key={item.place}
                className="rounded-xl border border-line bg-surface p-6 flex flex-col justify-between"
              >
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-accent">
                    {item.place}
                  </p>
                  <p className="serif mt-2.5 text-base leading-relaxed text-ink">
                    {item.scene}
                  </p>
                </div>
                <p className="mt-4 border-t border-line pt-3 text-xs leading-relaxed text-muted">
                  {item.outcome}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 2. THE PRACTICE: The Three Questions & Five Works */}
        <section
          id="practice"
          aria-labelledby="practice-heading"
          className="border-t border-line py-16 sm:py-20"
        >
          <div className="max-w-[680px]">
            <p className="text-[10px] font-bold uppercase tracking-widest text-accent">
              The practice of adab
            </p>
            <h2
              id="practice-heading"
              className="mt-2.5 text-2xl tracking-tight text-ink sm:text-3xl"
            >
              Three questions decide where each tool draws the line
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted">
              In Arabic, <em className="serif text-ink">adab</em> means knowing
              what a moment and a relationship ask of you. That is why our tools
              do not all draw the boundary in the same place. Each design
              answers three questions:
            </p>
          </div>

          <ol className="mt-8 grid gap-4 sm:grid-cols-3">
            {[
              "What did this person come here to do?",
              "Which part would they gladly hand over?",
              "Which part would they be sorry to miss?",
            ].map((q, idx) => (
              <li
                key={q}
                className="border-l-2 border-accent/40 py-1.5 pl-4"
              >
                <span className="text-[10px] font-bold uppercase tracking-widest text-accent">
                  0{idx + 1}
                </span>
                <p className="serif mt-1 text-lg leading-snug text-ink">{q}</p>
              </li>
            ))}
          </ol>

          {/* Five Works */}
          <div id="works" className="mt-12 grid gap-6 sm:grid-cols-2 scroll-mt-20">
            {WORKS.map((work) => {
              const inner = (
                <div className="flex h-full flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-xl tracking-tight text-ink">
                        {work.name}
                      </h3>
                      <span className="rounded-full bg-accent-soft px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-accent shrink-0">
                        {work.status}
                      </span>
                    </div>
                    <p className="serif mt-1 text-sm italic text-accent">
                      {work.tagline}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      {work.body}
                    </p>
                  </div>

                  <div className="mt-5 space-y-2 border-t border-line pt-4 text-xs leading-relaxed">
                    <p className="text-muted">
                      <strong className="font-semibold text-ink">
                        Gladly handed over:{" "}
                      </strong>
                      {work.handOver}
                    </p>
                    <p className="text-muted">
                      <strong className="font-semibold text-ink">
                        Sorry to miss:{" "}
                      </strong>
                      {work.sorryToMiss}
                    </p>
                    {work.href ? (
                      <span className="pt-2 inline-flex items-center gap-1 text-xs font-medium text-accent opacity-85 transition-opacity group-hover:opacity-100">
                        Open {work.name}
                        <ArrowIcon />
                      </span>
                    ) : null}
                  </div>
                </div>
              );

              return work.href ? (
                <a
                  key={work.name}
                  href={work.href}
                  className="panel group block no-underline"
                >
                  {inner}
                </a>
              ) : (
                <div key={work.name} className="panel block">
                  {inner}
                </div>
              );
            })}
          </div>
        </section>

        {/* 3. DECLARE SECOND: The Adab Charter (What Binds Us) */}
        <section
          id="articles"
          aria-labelledby="charter-heading"
          className="border-t border-line py-16 sm:py-20 scroll-mt-16"
        >
          <div className="max-w-[680px]">
            <p className="text-[10px] font-bold uppercase tracking-widest text-accent">
              The Adab Charter · Signed by Adab Studio
            </p>
            <h2
              id="charter-heading"
              className="mt-2.5 text-2xl tracking-tight text-ink sm:text-4xl"
            >
              Five articles you can hold every tool here to
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted">
              Language models are extraordinary harnesses around statistical
              prediction, not living beings who can carry responsibility for
              what happens next. To keep human craft, judgment, and community in
              the lead, we bind every project we ship to five independent
              commitments.
            </p>
          </div>

          <ol className="mt-10 divide-y divide-line border-y border-line">
            {ARTICLES.map((art) => (
              <li
                key={art.roman}
                className="grid gap-3 py-8 sm:grid-cols-[150px_1fr] sm:gap-8"
              >
                <div>
                  <span className="serif text-base italic text-accent block">
                    {art.roman}
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-muted">
                    {art.axis}
                  </span>
                </div>
                <div>
                  <h3 className="text-xl tracking-tight text-ink">
                    {art.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-[1.78] text-muted">
                    {art.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-10 rounded-xl border border-line bg-surface p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <p className="serif text-lg italic leading-relaxed text-ink">
                &ldquo;If the machine disappeared tomorrow, what would remain in
                the work, in your community, and in you?&rdquo;
              </p>
              <p className="mt-2 text-xs uppercase tracking-widest text-muted">
                The measure: more people you can turn to · Signed by Adab Studio
              </p>
            </div>
          </div>
        </section>
      </main>

      <CharterConsentBar />

      {/* Footer */}
      <footer className="border-t border-line">
        <div className="mx-auto flex flex-wrap max-w-[920px] items-center justify-between gap-4 px-6 py-8 text-xs text-muted">
          <span className="serif text-sm text-ink">Adab Studio</span>
          <div className="flex items-center gap-5">
            <a
              href="https://cursivegpt.com"
              className="hover:text-ink transition-colors"
            >
              Cursive
            </a>
            <a
              href="https://sourced.adab.studio"
              className="hover:text-ink transition-colors"
            >
              Sourced
            </a>
            <span>&copy; {new Date().getFullYear()}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
