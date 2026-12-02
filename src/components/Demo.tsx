import { useState } from 'react'
import { EXAMPLES } from '../content'

// The first hall of the seating example, as the engine placed it: two courses, alternating, ten seats to a row.
function Seats() {
  return (
    <div className="mt-5" aria-label="Hall E1-101: seats alternate between CSE301 and CSE101">
      <div className="grid w-fit grid-cols-10 gap-1">
        {Array.from({ length: 30 }, (_, i) => (
          <span key={i} className={`h-4 w-4 rounded-sm sm:h-5 sm:w-5 ${i % 2 ? 'border border-flint/50 bg-sheet' : 'bg-flint'}`} />
        ))}
      </div>
      <p className="mt-2 text-sm text-graphite">
        Hall E1-101, first three rows. <span className="mr-1 inline-block h-3 w-3 translate-y-0.5 rounded-sm bg-flint" />CSE301{' '}
        <span className="ml-2 mr-1 inline-block h-3 w-3 translate-y-0.5 rounded-sm border border-flint/50" />CSE101
      </p>
    </div>
  )
}

export default function Demo() {
  const [at, setAt] = useState(0)
  const e = EXAMPLES[at]
  return (
    <div className="min-w-0">
      <div role="tablist" aria-label="Example questions" className="flex flex-wrap gap-2">
        {EXAMPLES.map((x, i) => (
          <button
            key={x.who}
            role="tab"
            aria-selected={i === at}
            onClick={() => setAt(i)}
            className={`rounded-md px-3.5 py-2 text-[0.95rem] font-medium transition-colors ${i === at ? 'bg-flint text-stone' : 'bg-flint/[0.07] text-flint hover:bg-flint/15'}`}
          >
            {x.who}
          </button>
        ))}
      </div>

      <p className="mt-5 border-l-[3px] border-ink pl-4 text-lg font-medium leading-snug text-ink md:text-xl">{e.question}</p>

      <article key={at} role="tabpanel" className="sheet settle mt-6 px-5 py-6 sm:px-8 sm:py-7">
        {e.cannot ? (
          <p className="max-w-prose text-lg leading-relaxed">{e.cannot}</p>
        ) : (
          <>
            <p className="max-w-prose text-[0.95rem] text-graphite">
              <span className="font-semibold text-flint">Read as:</span> {e.read}
            </p>
            <ol className="mt-4 list-decimal space-y-1 pl-5 text-[0.95rem] text-graphite marker:text-flint">
              {e.steps.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
            <div className="mt-5 overflow-x-auto">
              <table className="w-full min-w-[26rem] border-collapse text-left text-[0.95rem]">
                <thead>
                  <tr className="border-y border-flint">
                    {e.columns!.map((c) => (
                      <th key={c} className="py-2 pr-4 font-semibold">{c}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {e.rows!.map((r) => (
                    <tr key={r[0]} className="border-b border-rule">
                      {r.map((v, i) => (
                        <td key={i} className={`py-2 pr-4 ${r[1] === '' ? 'text-graphite' : ''}`} colSpan={r[1] === '' && i === 0 ? r.length : undefined} hidden={r[1] === '' && i > 0}>
                          {i === e.marked && v ? <span className="marked">{v}</span> : v}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {e.seats && <Seats />}
            <p className="mt-5 text-[0.95rem] font-medium">{e.check}</p>
          </>
        )}
        <footer className="mt-6 flex items-baseline justify-between border-t border-rule pt-3 text-sm text-graphite">
          <span className="font-display text-base font-bold tracking-tight text-flint">FLINT</span>
          <span>{e.cannot ? 'Nothing was made up' : 'PDF or Excel'}</span>
        </footer>
      </article>
      <p className="mt-3 text-sm text-graphite">Figures from our test run on an invented college of 5,040 students. No real student appears here.</p>
    </div>
  )
}
