import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Methodology',
  description: 'How The Local Ledger collects and presents council data.',
}

export default function MethodologyPage() {
  return (
    <div className="max-w-content mx-auto px-4 sm:px-6 py-10">
      <div className="max-w-2xl">
        <h1 className="text-2xl sm:text-3xl font-bold text-[#1a5276] mb-2">Methodology</h1>
        <p className="text-[#666] mb-8">
          How this site collects, processes, and presents Northern Beaches Council data.
        </p>

        <div className="prose prose-sm max-w-none space-y-8 text-[#1a1a1a]">
          <section>
            <h2 className="text-lg font-semibold mb-3">Data sources</h2>
            <p className="text-[#444] leading-relaxed mb-3">
              All resolution and vote data is sourced from the{' '}
              <a
                href="https://northernbeaches.infocouncil.biz"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#1a5276] hover:underline"
              >
                Northern Beaches Council meetings portal
              </a>{' '}
              (northernbeaches.infocouncil.biz) and the{' '}
              <a
                href="https://www.northernbeaches.nsw.gov.au"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#1a5276] hover:underline"
              >
                Northern Beaches Council website
              </a>
              .
            </p>
            <p className="text-[#444] leading-relaxed">
              Meeting minutes, agendas, and business papers are public documents. The data
              presented here is drawn directly from those official records.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-3">Collection process</h2>
            <p className="text-[#444] leading-relaxed mb-3">
              Meeting documents are scraped and parsed automatically after each council
              meeting. The parser extracts:
            </p>
            <ul className="list-disc pl-5 text-[#444] space-y-1">
              <li>Resolution numbers and full motion text</li>
              <li>Individual councillor votes (For, Against, Absent, Abstain)</li>
              <li>Declared conflicts of interest</li>
              <li>Tender award amounts and recipients</li>
              <li>Other spending figures mentioned in resolutions</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-3">AI summaries</h2>
            <p className="text-[#444] leading-relaxed mb-3">
              Plain-language summaries of resolutions are generated using an AI language
              model. These summaries are intended to make the formal resolution text more
              accessible.
            </p>
            <p className="text-[#444] leading-relaxed mb-3 font-medium">
              All AI-generated summaries are reviewed by a human editor before publication.
              The original motion text is always available and takes precedence over any
              summary.
            </p>
            <p className="text-[#444] leading-relaxed">
              Where a summary has not yet been reviewed, the site shows &ldquo;Summary pending
              review.&rdquo;
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-3">Limitations</h2>
            <ul className="list-disc pl-5 text-[#444] space-y-2">
              <li>
                The parser may miss content when meeting documents use non-standard
                formatting. Known gaps are corrected manually when identified.
              </li>
              <li>
                Some routine votes are recorded as &ldquo;Carried by exception&rdquo; without
                individual councillor vote records. These resolutions show aggregate totals
                only.
              </li>
              <li>
                Spending figures are extracted from resolution text and may include figures
                mentioned in context (e.g., &ldquo;noting expenditure of $X&rdquo;) rather than
                new authorisations. The spending ledger should be read alongside the
                original resolution text.
              </li>
              <li>
                This site tracks Ordinary Council Meetings. Special meetings and committee
                meetings may not be included.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-3">Accuracy and corrections</h2>
            <p className="text-[#444] leading-relaxed">
              If you identify an error in the data presented on this site, the original
              council minutes are the authoritative source. Links to source PDFs are
              provided on each resolution page where available.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-3">Transparency</h2>
            <p className="text-[#444] leading-relaxed">
              The data backend is powered by an open API at{' '}
              <code className="bg-gray-100 px-1 py-0.5 rounded text-sm">
                nbwatchdog2.pythonanywhere.com/api
              </code>
              . Each resolution page links directly to the raw JSON for that record.
            </p>
          </section>
        </div>

        <div className="mt-10 pt-6 border-t border-gray-200">
          <Link href="/" className="text-sm text-[#1a5276] hover:underline">
            ← Back to home
          </Link>
        </div>
      </div>
    </div>
  )
}
