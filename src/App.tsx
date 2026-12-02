import Demo from './components/Demo'
import { ASKS, CONTACT_EMAIL, MEASURED, PRODUCT_URL, PROMISES, SOURCES, STEPS } from './content'

const NAV = [
  ['How it works', '#how'],
  ['What you can ask', '#ask'],
  ['Measured', '#measured'],
  ['Your data', '#data'],
]

function Mark() {
  return (
    <svg viewBox="0 0 32 32" className="h-7 w-7" aria-hidden="true">
      <path d="M7 26 13 8l11 6-5 13z" fill="#23272B" />
      <path d="M24 3v5M29 6l-4 4M31 12h-5" stroke="#F5C518" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  )
}

function Actions() {
  return (
    <div className="flex flex-wrap gap-3">
      <a className="button-ink" href={PRODUCT_URL}>Open FLINT</a>
      {CONTACT_EMAIL && <a className="button-plain" href={`mailto:${CONTACT_EMAIL}`}>Write to us</a>}
    </div>
  )
}

export default function App() {
  return (
    <div className="min-h-screen overflow-x-hidden">
      <header className="sticky top-0 z-20 border-b border-rule bg-stone/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-page items-center justify-between px-5 sm:px-8">
          <a href="#top" className="flex items-center gap-2 font-display text-xl font-extrabold tracking-tight">
            <Mark />
            SUN-DRAM
          </a>
          <nav aria-label="Sections" className="hidden items-center gap-7 text-[0.95rem] md:flex">
            {NAV.map(([label, href]) => (
              <a key={href} href={href} className="text-graphite hover:text-flint">{label}</a>
            ))}
          </nav>
          <a className="rounded-md bg-flint px-4 py-2 text-[0.95rem] font-medium text-stone hover:bg-ink" href={PRODUCT_URL}>Open FLINT</a>
        </div>
      </header>

      <main id="top">
        <section className="mx-auto grid max-w-page gap-12 px-5 pb-20 pt-14 sm:px-8 md:pt-20 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <div className="min-w-0 lg:pt-6">
            <h1 className="text-[2.7rem] font-extrabold leading-[1.02] sm:text-6xl lg:text-[4.1rem]">Ask your data. Get a sheet you can check.</h1>
            <p className="mt-6 max-w-prose text-lg text-graphite md:text-xl">
              FLINT is our product. You give it the records your organisation already keeps and ask in your own words. It works the answer
              out, checks it, and hands you a PDF or an Excel sheet. We are starting with colleges.
            </p>
            <div className="mt-8">
              <Actions />
            </div>
          </div>
          <Demo />
        </section>

        <section id="how" className="border-t border-rule">
          <div className="section">
            <h2 className="section-title max-w-2xl">From a question to a sheet in three moves</h2>
            <ol className="mt-12 grid gap-10 md:grid-cols-3">
              {STEPS.map((s, i) => (
                <li key={s.title}>
                  <div className="font-display text-5xl font-extrabold text-flint/25">{i + 1}</div>
                  <h3 className="mt-3 text-xl font-bold">{s.title}</h3>
                  <p className="mt-2 text-graphite">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="ask" className="bg-flint text-stone">
          <div className="section">
            <h2 className="section-title max-w-2xl">Nobody builds a feature for your question</h2>
            <p className="mt-5 max-w-prose text-lg text-stone/75">
              Every college and every business words things its own way. FLINT plans each answer from your tables as they are, by joining
              them, working figures out, ranking and planning. These are examples, not a menu.
            </p>
            <div className="mt-12 grid gap-12 md:grid-cols-2">
              {ASKS.map((a) => (
                <div key={a.place}>
                  <h3 className="text-xl font-bold text-spark">{a.place}</h3>
                  <ul className="mt-4">
                    {a.items.map((t) => (
                      <li key={t} className="border-t border-stone/20 py-3 text-lg">{t}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section">
          <h2 className="section-title max-w-2xl">What it does so you can trust the sheet</h2>
          <div className="mt-12 grid gap-x-16 gap-y-10 md:grid-cols-2">
            {PROMISES.map((p) => (
              <div key={p.title} className="border-t-2 border-flint pt-4">
                <h3 className="text-xl font-bold">{p.title}</h3>
                <p className="mt-2 max-w-prose text-graphite">{p.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="measured" className="border-t border-rule">
          <div className="section">
            <h2 className="section-title max-w-2xl">What we have measured so far</h2>
            <p className="mt-5 max-w-prose text-lg text-graphite">
              We publish a figure only when a test we can rerun stands behind it, and we say what the test does not show. Our planners are
              search methods: they give good, checked answers, not a guarantee of the best one.
            </p>
            <dl className="sheet mt-10 divide-y divide-rule px-5 sm:px-8">
              {MEASURED.map((m) => (
                <div key={m.what} className="grid gap-1 py-6 md:grid-cols-[1fr_auto_1.4fr] md:items-baseline md:gap-8">
                  <dt className="font-medium">{m.what}</dt>
                  <dd className="font-display text-2xl font-bold md:w-44"><span className="marked">{m.figure}</span></dd>
                  <dd className="text-[0.95rem] text-graphite">{m.detail}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="data" className="border-t border-rule">
          <div className="section grid gap-12 md:grid-cols-2">
            <div>
              <h2 className="section-title">Your data stays where you want it</h2>
              <p className="mt-5 max-w-prose text-lg text-graphite">
                Keep it with us, or leave it in your own system and give FLINT a read-only connection. Each organisation gets its own
                space, and to plan with, the language model is shown the names of your tables and columns and the short lists a column draws from, such as
                department names. It is not shown your rows.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold">It can read from</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {SOURCES.map((s) => (
                  <li key={s} className="rounded-md border border-flint/25 bg-sheet px-3 py-1.5 text-[0.95rem]">{s}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="bg-spark">
          <div className="section !py-20">
            <h2 className="section-title max-w-2xl">Bring one spreadsheet and one question</h2>
            <p className="mt-4 max-w-prose text-lg">That is enough to see whether FLINT is useful to your exam cell, your class or your office.</p>
            <div className="mt-8">
              <Actions />
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-flint text-stone/70">
        <div className="mx-auto flex max-w-page flex-col gap-3 px-5 py-10 text-[0.95rem] sm:px-8 md:flex-row md:items-center md:justify-between">
          <p><span className="font-display font-bold text-stone">SUN-DRAM</span>, makers of FLINT</p>
          <p>© 2026 SUN-DRAM</p>
        </div>
      </footer>
    </div>
  )
}
