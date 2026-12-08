import { RoomInvitationLab } from "./room-lab";

const ARTICLES = [
  {
    roman: "I",
    title: "Start from fullness, protect the craft",
    body: "A piece of real work creates two things: what sits on the table, and the person who becomes more able to do it again. Let software carry the tedious parts while leaving the joyful struggle where an ear, a voice, a hand, or a judgment comes alive.",
  },
  {
    roman: "II",
    title: "Keep the world visible beside the answer",
    body: "A summary of a book is not the book, and a model of a person is not the person. Verbatim human words, checked passages, calculated numbers, and AI guesses stay clearly apart, and whenever text cannot settle a question, the tool points back out to a source or a person.",
  },
  {
    roman: "III",
    title: "Hold intention lightly as thinking unfolds",
    body: "Nobody walks into meaningful work with their final mind already made up. Our tools show what a prompt or plan assumes about your goal, invite you to loop back and redirect at any turn, and let old accurate memories retire cleanly when you change course.",
  },
  {
    roman: "IV",
    title: "Buy time for the people in the room",
    body: "Technology builds lasting power when it helps friends, classrooms, and neighbourhoods act with greater care (awnah) under named human stewards (khilafa). Fast research exists so a principal can call the food pantry while Thursday's plan can still change.",
  },
  {
    roman: "V",
    title: "Build on open, movable ground",
    body: "Interfaces come and go in a weekend; real notebooks, ink, and trust should stay yours forever. Your records live in open, portable formats on your laptop, your community's equipment, or a host you can leave anytime with every read accounted for.",
  },
];

const PACKAGES = [
  {
    name: "sourced-core",
    meta: "MIT · Python (SQLite + MCP) & TypeScript quote checker · v0.3.0-dev",
    href: "https://github.com/bilalghalib/sourced-core",
    summary:
      "Cut exact quotes with audio timestamps, quarantine AI guesses until a named person reviews them, track encounters separately from knowledge, and retire downstream plans automatically when a reading changes.",
  },
  {
    name: "versed-pdf",
    meta: "MIT · Python & OpenITI parser · v1.3.6",
    href: "https://versed.page",
    summary:
      "Turn Arabic, English, and bilingual PDFs into inspectable document structure, healing garbled Arabic glyphs while preserving native word coordinates and portable alignment bundles.",
  },
  {
    name: "@adab/timelock",
    meta: "MIT · Zero-server drand tlock & Web Component · SRI d154 827c",
    href: "https://data-catho.cursivegpt.com/timelock/lock.js",
    summary:
      "Client-side timelock encryption powered by the League of Entropy. Seal course feedback, cohort predictions, or year-end reflections offline so nobody—not even the server—can open them before the chosen date.",
  },
  {
    name: "@adab/semantic-map",
    meta: "MIT · Zero-dependency DialecticAxis & blind-spot canvas · v0.1.0",
    href: "#libraries",
    summary:
      "Project passages onto human-named contrastive axes, compute A:B::C:D semantic analogies, and surface uncovered blind spots across essays and community testimony.",
  },
];

const EXHIBITS = [
  {
    title: "Islamic Knowledge Atlas",
    state: "Exhibit · Verified Dec 2026",
    detail:
      "35,606 pre-modern VIAF scholars classified across twelve domains and seven centuries, deep-linked with Versed to test the 'decline' narrative against library catalog evidence.",
  },
  {
    title: "The Anatomy of Knowledge Companion",
    state: "Pilot Edition · Verified Dec 2026",
    detail:
      "Source-first marginal & walking-mode reading companion to Karim Lahham’s text: fourteen hours of voiced commentary, Socratic 'Check yourself' pauses, and local-only notes with opt-in encounter export.",
  },
  {
    title: "Composer",
    state: "Local-First Studio · Verified Dec 2026",
    detail:
      "Designs essays as reader journeys—mapping what a reader currently assumes, the contrast that invites a shift, and the strongest counterargument—exporting directly to Cursive and Sourced.",
  },
  {
    title: "Transcript Explorer & Booksights",
    state: "Research & 2017 Revival · Verified Dec 2026",
    detail:
      "Timestamped public-meeting quote extraction (AssemblyAI + Sourced SQLite) alongside a revived 2017 French Praat TextGrid word-timing bridge into Versed’s alignment engine.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen pb-16">
      {/* Clean Header */}
      <nav className="sticky top-0 z-10 border-b border-line bg-paper/90 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[760px] items-center justify-between px-6 py-4">
          <span className="serif text-lg font-normal tracking-tight text-ink">
            Adab Studio
          </span>
          <div className="flex items-center gap-5 text-xs font-medium text-muted">
            <a href="#philosophy" className="hover:text-ink transition-colors">
              Philosophy
            </a>
            <a href="#works" className="hover:text-ink transition-colors">
              Tools
            </a>
            <a href="#handoff" className="hover:text-ink transition-colors">
              In Practice
            </a>
            <a href="#libraries" className="hover:text-ink transition-colors">
              Libraries
            </a>
            <a href="#charter" className="hover:text-ink transition-colors">
              Charter
            </a>
          </div>
        </div>
      </nav>

      <main className="mx-auto max-w-[760px] px-6">
        {/* ─── Opening ─── */}
        <header className="pt-14 pb-12 sm:pt-20 sm:pb-14 border-b border-line">
          <h1 className="text-4xl leading-[1.1] tracking-tight text-ink sm:text-6xl">
            <span className="italic text-accent">Right time.</span>{" "}
            <span className="italic text-accent">Right place.</span>{" "}
            <span className="italic text-accent">Right thing.</span>
          </h1>

          <div className="serif mt-8 space-y-5 text-xl leading-[1.72] text-ink sm:text-[22px]">
            <p>
              In any living moment, you can meet what is in front of you in one
              of two ways: from what you are trying to <em>get</em>, or from
              what you can <em>contribute</em>.
            </p>
            <p className="text-muted">
              Most software is engineered silently for the first posture. It
              treats the moment like an emptiness waiting for an outcome: get a
              draft done faster, extract a cleaner summary, lock in a user
              profile. That transaction has its uses, yet it misses the joy of
              why anyone plays music, learns a language, or writes carefully to
              find out what they actually think.
            </p>
            <p>
              We build AI tools for the second posture: moments approached out of
              fullness, where both the work and the people who leave the room
              are richer than when they arrived.
            </p>
          </div>
        </header>

        {/* ─── Coherent Philosophy: Intent, Fullness & What Software Invites ─── */}
        <article
          id="philosophy"
          className="pt-12 pb-10 space-y-6 text-[16.5px] leading-[1.82] text-ink/90 sm:text-[17.5px] scroll-mt-16"
        >
          <h2 className="text-2xl tracking-tight text-ink sm:text-3xl">
            Emptiness seeking a result, or fullness looking to share
          </h2>

          <p className="text-muted">
            Notice what happens when your only goal is to get something from a
            situation. If an outcome is all that matters, anyone who can hand you
            that outcome holds leverage over you, and the fastest shortcut always
            wins. Nobody plays music solely to reach the final note; if the
            outcome were the point of a symphony, the finest piece ever written
            would be one bar long. You play because the playing itself is alive.
          </p>

          <p className="text-muted">
            When you recognize how much has already been given to you, in
            teachers, craft, language, and neighbours, your posture flips. You
            are no longer grasping to finish; you have capacity overflowing, and
            every situation reads less like a transaction and more like an
            invitation saying: here is what is needed right here, right now.
            That attentiveness is what Arabic calls <em className="serif text-ink">adab</em>.
          </p>

          <h2 className="pt-4 text-2xl tracking-tight text-ink sm:text-3xl">
            Every tool silently arranges the room
          </h2>

          <p className="text-muted">
            Walk into a kitchen with a clean wooden board and a sharp knife and
            your hands know what to do. Walk into an app whose main box says{" "}
            <em>Generate my essay</em> and the room quietly tells your mind to
            sit back and let a machine speak for you. Software does not need to
            lecture anyone about discipline; its shape, its buttons, and what it
            remembers naturally suggest the next step.
          </p>

          <p className="text-muted">
            Equally, human intention rarely arrives fully formed at step one. We
            frequently discover what we meant halfway through writing a
            paragraph, listening to a passage twice, or hearing a colleague push
            back. A system designed only to chase your first instruction fast
            can bypass the exact turn where your own thinking shifts. Good
            software keeps the door open to loop back, question an assumption,
            and start on fresh ground whenever you see further.
          </p>

          <RoomInvitationLab />

          <h2
            id="works"
            className="pt-4 text-2xl tracking-tight text-ink sm:text-3xl scroll-mt-16"
          >
            Six tools arranged around the person
          </h2>

          <p className="text-muted">
            Because a writer, a reader, a speaker, a steward, and a community
            organizer each walk into the room wanting something different, every
            tool at Adab Studio arranges the furniture to fit its real craft:
          </p>

          <div className="space-y-7 pt-2">
            <div className="border-l-2 border-accent pl-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-xl text-ink">
                  <a
                    href="https://cursivegpt.com"
                    className="underline decoration-accent/40 underline-offset-4 hover:decoration-accent"
                  >
                    Cursive
                  </a>{" "}
                  <span className="serif text-base italic text-accent">
                    keeps the sentence yours.
                  </span>
                </h3>
                <span className="text-[11px] font-medium uppercase tracking-wider text-muted">
                  Maintained · MIT Protocol
                </span>
              </div>
              <p className="mt-2 text-sm sm:text-[15.5px] leading-relaxed text-muted">
                Let AI search sources, draw computed charts, and question weak
                links in the margin while the Page itself stays strictly
                human-written and pen-drawn. What it invites is honest inquiry on
                the side, followed by the joy and accountability of finding your
                own words.
              </p>
            </div>

            <div className="border-l-2 border-accent pl-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-xl text-ink">
                  <a
                    href="https://sourced.adab.studio"
                    className="underline decoration-accent/40 underline-offset-4 hover:decoration-accent"
                  >
                    Sourced
                  </a>{" "}
                  <span className="serif text-base italic text-accent">
                    keeps assumptions open to revision.
                  </span>
                </h3>
                <span className="text-[11px] font-medium uppercase tracking-wider text-muted">
                  Maintained · Contract 2.2
                </span>
              </div>
              <p className="mt-2 text-sm sm:text-[15.5px] leading-relaxed text-muted">
                Lets prompt authors preview what kind of conversation their
                instructions actually create, and lets every person inspect the
                exact words behind an AI claim, loop back to correct a reading,
                or retire an old memory cleanly when their direction changes. Run
                locally via{" "}
                <a
                  href="https://github.com/bilalghalib/sourced-core"
                  className="text-ink underline decoration-line underline-offset-4 hover:decoration-accent"
                >
                  sourced-core
                </a>{" "}
                or across apps with consent receipts.
              </p>
            </div>

            <div className="border-l-2 border-accent pl-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-xl text-ink">
                  <a
                    href="https://versed.page"
                    className="underline decoration-accent/40 underline-offset-4 hover:decoration-accent"
                  >
                    Versed
                  </a>{" "}
                  <span className="serif text-base italic text-accent">
                    invites your ear back into the language.
                  </span>
                </h3>
                <span className="text-[11px] font-medium uppercase tracking-wider text-muted">
                  Maintained · Web &amp; iOS
                </span>
              </div>
              <p className="mt-2 text-sm sm:text-[15.5px] leading-relaxed text-muted">
                Instead of replacing a text with a quick takeaway, Versed lets
                you listen to a sentence in Arabic, rewind into English, and move
                back and forth with word-level alignment until the rhythm and
                turn of meaning belong to you directly.
              </p>
            </div>

            <div className="border-l-2 border-accent pl-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-xl text-ink">
                  <a
                    href="https://ropeback.com"
                    className="underline decoration-accent/40 underline-offset-4 hover:decoration-accent"
                  >
                    Ropeback
                  </a>{" "}
                  <span className="serif text-base italic text-accent">
                    keeps a human Guide behind every draft.
                  </span>
                </h3>
                <span className="text-[11px] font-medium uppercase tracking-wider text-muted">
                  Maintained · Studio Rooms
                </span>
              </div>
              <p className="mt-2 text-sm sm:text-[15.5px] leading-relaxed text-muted">
                Ask for a site or community room in plain words. A machine helper
                prepares a frozen candidate, static safety checks inspect every
                link and asset without executing untrusted code, and a named
                human Guide approves or rolls back in one click.
              </p>
            </div>

            <div className="border-l-2 border-line pl-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-xl text-ink">
                  Find Your People{" "}
                  <span className="serif text-base italic text-accent">
                    arranges research around neighbours and stewards.
                  </span>
                </h3>
                <span className="text-[11px] font-medium uppercase tracking-wider text-muted">
                  Pilot · Local Federation
                </span>
              </div>
              <p className="mt-2 text-sm sm:text-[15.5px] leading-relaxed text-muted">
                Inspired by the Palestinian <em className="serif text-ink">awnah</em>,
                groups pool their own laptops and phones to check local
                resources while keeping named people in charge, buying time for a
                principal to call the pantry coordinator before plans harden.
              </p>
            </div>

            <div className="border-l-2 border-line pl-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-xl text-ink">
                  Banter{" "}
                  <span className="serif text-base italic text-accent">
                    clears slide layout out of the way of thinking out loud.
                  </span>
                </h3>
                <span className="text-[11px] font-medium uppercase tracking-wider text-muted">
                  Pilot · Quote-Grounded Decks
                </span>
              </div>
              <p className="mt-2 text-sm sm:text-[15.5px] leading-relaxed text-muted">
                Talking with someone else is often how a rough idea becomes clear.
                Banter shapes live speech into clean slides in your own Google
                Drive or local PPTX/Markdown while keeping verbatim spoken quotes
                visibly distinct from AI headlines.
              </p>
            </div>
          </div>
        </article>

        {/* ─── Verified Three-App Workflow Case Study ─── */}
        <section
          id="handoff"
          className="border-t border-line py-14 scroll-mt-16"
        >
          <p className="text-[10px] font-bold uppercase tracking-widest text-accent">
            Ecosystem in Practice · Verified December 2026
          </p>
          <h2 className="mt-2 text-2xl tracking-tight text-ink sm:text-3xl">
            Follow one passage across three tools without losing its footing
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted">
            When tools share an epistemic record instead of trapping user
            profiles inside silos, a correction made in one room repairs the next
            while leaving the original source untouched:
          </p>

          <div className="mt-7 grid gap-4 sm:grid-cols-3">
            <div className="panel">
              <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                1. Transcript Explorer
              </p>
              <h3 className="mt-1 text-base font-medium text-ink">
                Cut &amp; time-anchor the quote
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Extracts 43 verbatim public-comment passages from a school-board
                recording into a portable SQLite file, anchoring each span to
                word-level audio timestamps (<code>?t=170s</code>) while keeping
                diarizer speaker labels quarantined as guesses.
              </p>
            </div>

            <div className="panel">
              <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                2. Find Your People
              </p>
              <h3 className="mt-1 text-base font-medium text-ink">
                Steward repairs attribution &amp; aim
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                A community researcher opens the same SQLite ledger offline,
                corrects the speaker attribution, or redirects a misframed
                topic label. Neither edit touches the underlying quote text or
                recording offsets.
              </p>
            </div>

            <div className="panel">
              <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                3. Sourced &amp; Downstream Apps
              </p>
              <h3 className="mt-1 text-base font-medium text-ink">
                Standing truth updates; stale plans retire
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Reopening the record in <code>sourced-core</code>, Cursive, or
                Ropeback immediately reflects the standing speaker and
                replacement topic, preserves the original machine guess for
                audit, and flags dependent summaries stale.
              </p>
            </div>
          </div>
        </section>

        {/* ─── Open-Source Libraries & Living Exhibits ─── */}
        <section
          id="libraries"
          className="border-t border-line py-14 scroll-mt-16"
        >
          <p className="text-[10px] font-bold uppercase tracking-widest text-accent">
            Open, Movable Ground
          </p>
          <h2 className="mt-2 text-2xl tracking-tight text-ink sm:text-3xl">
            Shared packages &amp; studio exhibits
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted">
            We extract a shared library only once two real crafts prove they need
            the same seam. Each package below is MIT-licensed and runs locally
            without cloud lock-in:
          </p>

          <div className="mt-7 grid gap-4 sm:grid-cols-2">
            {PACKAGES.map((pkg) => (
              <div key={pkg.name} className="panel">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="text-lg font-medium text-ink">
                    <a
                      href={pkg.href}
                      className="underline decoration-accent/40 underline-offset-4 hover:decoration-accent"
                    >
                      {pkg.name}
                    </a>
                  </h3>
                </div>
                <p className="mt-1 text-xs text-accent">{pkg.meta}</p>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  {pkg.summary}
                </p>
              </div>
            ))}
          </div>

          <h3 className="mt-12 text-xl tracking-tight text-ink">
            Companions, research &amp; living exhibits
          </h3>
          <div className="mt-4 divide-y divide-line border-y border-line">
            {EXHIBITS.map((ex) => (
              <div
                key={ex.title}
                className="py-4 sm:grid sm:grid-cols-[220px_1fr] sm:gap-6"
              >
                <div>
                  <p className="font-medium text-ink">{ex.title}</p>
                  <p className="text-xs text-accent mt-0.5">{ex.state}</p>
                </div>
                <p className="mt-1 sm:mt-0 text-sm leading-relaxed text-muted">
                  {ex.detail}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-6 text-sm text-muted">
            Personal hardware instruments, tactile music toys, and applied
            environmental engineering experiments live beside the studio at{" "}
            <a
              href="https://bilalghalib.com"
              className="text-ink underline decoration-line underline-offset-4 hover:decoration-accent"
            >
              bilalghalib.com
            </a>
            .
          </p>
        </section>

        {/* ─── The Five Commitments ─── */}
        <section
          id="charter"
          aria-labelledby="charter-heading"
          className="border-t border-line py-14 scroll-mt-16"
        >
          <span id="articles" className="block scroll-mt-16" aria-hidden="true" />
          <p className="text-[10px] font-bold uppercase tracking-widest text-accent">
            The Adab Charter
          </p>
          <h2
            id="charter-heading"
            className="mt-2 text-2xl tracking-tight text-ink sm:text-4xl"
          >
            Five commitments every tool here keeps
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted">
            Zero tracking cookies, no hidden optimization for attention, and
            five promises written directly into the code:
          </p>

          <ol className="mt-8 divide-y divide-line border-y border-line">
            {ARTICLES.map((art) => (
              <li
                key={art.roman}
                className="grid gap-2 py-7 sm:grid-cols-[56px_1fr] sm:gap-6"
              >
                <span className="serif text-xl italic text-accent">
                  {art.roman}.
                </span>
                <div>
                  <h3 className="text-lg font-medium tracking-tight text-ink">
                    {art.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-[1.75] text-muted">
                    {art.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <p className="serif mt-10 text-lg italic leading-relaxed text-ink">
            &ldquo;May every tool we build leave the people around it freer,
            more capable, and with more neighbours they can turn to.&rdquo;
          </p>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex flex-wrap max-w-[760px] items-center justify-between gap-4 px-6 py-8 text-xs text-muted">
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
            <a
              href="https://versed.page"
              className="hover:text-ink transition-colors"
            >
              Versed
            </a>
            <a
              href="https://ropeback.com"
              className="hover:text-ink transition-colors"
            >
              Ropeback
            </a>
            <a
              href="https://github.com/bilalghalib/sourced-core"
              className="hover:text-ink transition-colors"
            >
              sourced-core
            </a>
            <span>&copy; {new Date().getFullYear()}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
