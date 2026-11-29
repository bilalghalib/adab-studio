import { CharterConsentBar } from "./charter-bar";
import { OneDegreeLab } from "./one-degree-lab";

const ARTICLES = [
  {
    roman: "I",
    title: "Practice Over Replacement",
    body: "Every piece of work makes two things: the work on the table, and the person who becomes able to do it again. Automate the drudgery a person gladly hands over; guard the struggle where an ear, a hand, a voice, or a judgment is formed. Scaffolding exists so the learner outgrows it.",
  },
  {
    roman: "II",
    title: "Provenance Over Fluency",
    body: "A picture of the world is not the world, and a model of a person is not the person. Verbatim human words, read passages, code-computed numbers, and machine guesses remain visibly distinct. Where text cannot settle a question, honest software points back outside itself: go read the source, run the check, or call the person.",
  },
  {
    roman: "III",
    title: "Living Intent Over Frozen Profiles",
    body: "People rarely hold their real intent finished at turn one; we discover what we mean halfway through writing a paragraph or hearing an objection. Software must show what a prompt assumes about your goal, accept a change of direction, and let even an accurate memory from yesterday expire because the person who said it has grown.",
  },
  {
    roman: "IV",
    title: "Named Humans Over Faceless Automation",
    body: "Human capacity scales safely through classrooms, studios, and neighbourhoods modeled on mutual aid (awnah), where every consequential choice keeps a named, reachable human steward (khilafa). Faster computation must buy people time to pick up the phone while Thursday's plan can still change, never spend their trust before anyone is asked.",
  },
  {
    roman: "V",
    title: "Open Ground Over Walled Silos",
    body: "Any interface can be re-coded in a weekend; earned trust and personal history cannot. Your notebooks, ink strokes, community notices, and confirmed context belong in open formats on ground you choose: a file on your own laptop, equipment run by your school or community, or a host you can leave at any hour with read receipts intact.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen pb-28">
      {/* Minimal Header */}
      <nav className="sticky top-0 z-10 border-b border-line bg-paper/90 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[760px] items-center justify-between px-6 py-4">
          <span className="serif text-lg font-normal tracking-tight text-ink">
            Adab Studio
          </span>
          <div className="flex items-center gap-5 text-xs font-medium text-muted">
            <a href="#why" className="hover:text-ink transition-colors">
              Why
            </a>
            <a href="#works" className="hover:text-ink transition-colors">
              Instruments
            </a>
            <a href="#articles" className="hover:text-ink transition-colors">
              Charter
            </a>
          </div>
        </div>
      </nav>

      <main className="mx-auto max-w-[760px] px-6">
        {/* ─── ABOVE THE FOLD: Short, Electric, Hopeful (~150 words) ─── */}
        <header className="pt-14 pb-12 sm:pt-20 sm:pb-14 border-b border-line">
          <h1 className="text-4xl leading-[1.1] tracking-tight text-ink sm:text-6xl">
            <span className="italic text-accent">Right time.</span>{" "}
            <span className="italic text-accent">Right place.</span>{" "}
            <span className="italic text-accent">Right thing.</span>
          </h1>

          <div className="serif mt-8 space-y-5 text-xl leading-[1.72] text-ink sm:text-[22px]">
            <p>
              You have been told there is only one track left in AI: hand the
              wheel to ever larger models, watch apprentices and PhD students
              wonder why to bother mastering a craft, and accept a future where
              unliving machines do the thinking while people manage the buttons.
            </p>
            <p className="text-muted">
              That bleakness is not caused by how capable the engines have
              become. It comes from a one-degree error in where we aimed them at
              takeoff. Fly out of Los Angeles for New York just one degree off
              heading and the first ten minutes look fine; two thousand miles
              later you are over open ocean.
            </p>
            <p>
              Correct that heading by a few degrees and a wide-open second
              frontier appears: harnesses built not to replace the human player,
              but to leave behind{" "}
              <em className="text-accent">more people you can turn to</em>.
            </p>
          </div>
        </header>

        {/* ─── CONTINUOUS ESSAY: Philosophy + Real Stakes + Live Lab ─── */}
        <article
          id="why"
          className="pt-12 pb-14 space-y-6 text-[16.5px] leading-[1.82] text-ink/90 sm:text-[17.5px] scroll-mt-16"
        >
          <h2 className="text-2xl tracking-tight text-ink sm:text-3xl">
            Why the standard human kit is not a bug to optimize away
          </h2>

          <p className="text-muted">
            In one-design sailing or spec-series racing, every competitor gets
            the exact same factory hull. Nobody wins by bolting on a jet engine;
            the whole beauty of the race is seeing what a human being can do
            inside shared limits. Human life is the ultimate one-design class: a
            twenty-watt brain, twenty-four hours in a day, one mortal lifespan,
            the need for sleep, family, courage, apologies, and reconciliation.
          </p>

          <p className="text-muted">
            That is why watching Michael Jordan at the edge of exhaustion makes
            you want to go lace up your shoes and practice, whereas watching a
            forklift dunk a basketball at two hundred miles an hour makes you
            feel nothing at all. In physics, a life is power integrated over
            time. Hand someone raw, instantaneous horsepower without the years
            of road feel it takes to steer it and you just crash the McLaren.
          </p>

          <p className="text-muted">
            Even the researchers training frontier language models agree on what
            they actually are: philosophical zombies. Nearly all our recent
            leaps have come not from machines waking up, but from clever
            harnesses wrapping next-word prediction in search, code, and agent
            loops. String six or seven of those automated loops between a vague
            prompt and an action in the world and you get a seven-jointed
            pendulum: chaotic, unanswerable, and severed from the moment where
            doing the work would have changed your own mind.
          </p>

          <p className="serif text-xl italic text-ink py-2">
            If the magic is in the harness, then we can build harnesses with a
            completely different geometry.
          </p>

          <p className="text-muted">
            In Arabic literary and Sufi tradition, <em className="serif text-ink">adab</em>{" "}
            means knowing what a moment, a craft, and a relationship ask of you.
            Not politeness, closer to proportion: reading the room before you
            speak, knowing which burden someone will gladly hand over, and
            knowing which struggle they would be sorry to miss. For engineers
            and researchers tired of optimizing engagement or human replacement,
            building for proportion is a serious, wide-open technical frontier.
          </p>

          {/* LIVE INLINE LAB: Show, Don't Just Tell */}
          <OneDegreeLab />

          <h2
            id="works"
            className="pt-6 text-2xl tracking-tight text-ink sm:text-3xl scroll-mt-16"
          >
            Five instruments exploring this second track
          </h2>

          <p className="text-muted">
            Because different crafts ask for different proportions, our tools
            deliberately draw the line in different places rather than forcing
            every human activity through one chat box:
          </p>

          <div className="space-y-7 pt-2">
            <div className="border-l-2 border-accent pl-5">
              <h3 className="text-xl text-ink">
                <a
                  href="https://cursivegpt.com"
                  className="underline decoration-accent/40 underline-offset-4 hover:decoration-accent"
                >
                  Cursive
                </a>{" "}
                <span className="serif text-base italic text-accent">
                  leaves the sentence to the writer.
                </span>
              </h3>
              <p className="mt-2 text-sm sm:text-[15.5px] leading-relaxed text-muted">
                Let the machine search passages, compute charts from your rows,
                and test counter-arguments in the margin, then go quiet so only
                your words and pen ink touch the Page. Writing a paragraph and
                realizing halfway through that you disagree with your opening
                sentence is not friction; it is thought happening. When the
                laptop closes, you can still reconstruct and defend what you
                made.
              </p>
            </div>

            <div className="border-l-2 border-accent pl-5">
              <h3 className="text-xl text-ink">
                <a
                  href="https://sourced.adab.studio"
                  className="underline decoration-accent/40 underline-offset-4 hover:decoration-accent"
                >
                  Sourced
                </a>{" "}
                <span className="serif text-base italic text-accent">
                  makes hidden assumptions visible and lets old memories expire.
                </span>
              </h3>
              <p className="mt-2 text-sm sm:text-[15.5px] leading-relaxed text-muted">
                Before a conversation starts, prompt authors can test where
                their instructions quietly drift one degree off on beginners or
                sceptics. During and after, every inference an AI draws about a
                person sits beside their verbatim quote, unusable until they
                agree, with one-click power to redirect the goal or retire an
                accurate memory from yesterday when their thinking evolves.
                Available locally as open-source{" "}
                <a
                  href="https://github.com/bilalghalib/sourced-core"
                  className="text-ink underline decoration-line underline-offset-4 hover:decoration-accent"
                >
                  sourced-core
                </a>{" "}
                on one SQLite file, or across apps with consent receipts.
              </p>
            </div>

            <div className="border-l-2 border-line pl-5">
              <h3 className="text-xl text-ink">
                Versed{" "}
                <span className="serif text-base italic text-accent">
                  supplies a voice so the reader develops an ear.
                </span>
              </h3>
              <p className="mt-2 text-sm sm:text-[15.5px] leading-relaxed text-muted">
                Instead of flattening a classical text into an English summary,
                Versed pronounces every Arabic phrase cleanly and lets you
                rewind between Arabic and English sentence by sentence until you
                hear where the meaning turns in your own ear.
              </p>
            </div>

            <div className="border-l-2 border-line pl-5">
              <h3 className="text-xl text-ink">
                Find Your People{" "}
                <span className="serif text-base italic text-accent">
                  buys time for the phone call that changes Thursday&apos;s plan.
                </span>
              </h3>
              <p className="mt-2 text-sm sm:text-[15.5px] leading-relaxed text-muted">
                Modeled on the Palestinian <em className="serif text-ink">awnah</em>,
                where neighbours gather to bring in the olive harvest together.
                Schools and communities pool their own Macs, PCs, and phones to
                search local research and partner notices under named human
                stewards (<em className="serif text-ink">khilafa</em>), so a
                partner&apos;s update reaches everyone before an automated blast
                spends the room&apos;s trust.
              </p>
            </div>

            <div className="border-l-2 border-line pl-5">
              <h3 className="text-xl text-ink">
                Banter{" "}
                <span className="serif text-base italic text-accent">
                  carries the slide layout while you talk to discover what you
                  mean.
                </span>
              </h3>
              <p className="mt-2 text-sm sm:text-[15.5px] leading-relaxed text-muted">
                Sometimes speaking out loud to another person is how you find
                your real argument, and nudging slide rectangles is drudgery you
                gladly hand over. Banter structures live speech into decks saved
                straight in your own Google Drive, never locked in a platform.
              </p>
            </div>
          </div>
        </article>

        {/* ─── THE ADAB CHARTER: Five Orthogonal Articles Binding Us ─── */}
        <section
          id="articles"
          aria-labelledby="charter-heading"
          className="border-t border-line py-16 scroll-mt-16"
        >
          <p className="text-[10px] font-bold uppercase tracking-widest text-accent">
            The Adab Charter · Signed by Adab Studio
          </p>
          <h2
            id="charter-heading"
            className="mt-2 text-2xl tracking-tight text-ink sm:text-4xl"
          >
            Five articles you can hold every tool here to
          </h2>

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
            &ldquo;If the machine disappeared tomorrow, what would remain in the
            work, in your community, and in you?&rdquo;
          </p>
        </section>
      </main>

      <CharterConsentBar />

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
