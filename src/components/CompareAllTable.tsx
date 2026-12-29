import { CaseStudy } from '../types';

interface CompareAllTableProps {
  studies: CaseStudy[];
  onOpenStudy: (id: string) => void;
}

export function CompareAllTable({ studies, onOpenStudy }: CompareAllTableProps) {
  return (
    <section className="rounded-lg border border-[#1f2b40] bg-[#111827] overflow-hidden">
      <div className="border-b border-[#1f2b40] px-5 py-4">
        <h2 className="text-base font-semibold text-[#e5eaf2]">
          Cross-Study 5-Pillar Comparative Matrix
        </h2>
        <p className="mt-0.5 text-xs text-[#9aa7bc]">
          Scroll horizontally to inspect all {studies.length} archived case studies side-by-side. Select any study heading to open its full dossier.
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[920px] border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-[#1f2b40] bg-[#0f172a] text-[#6c7a93]">
              <th className="sticky left-0 z-10 w-[180px] border-r border-[#1f2b40] bg-[#0f172a] px-4 py-3 font-medium">
                Analytical Pillar
              </th>
              {studies.map((study) => (
                <th
                  key={study.id}
                  className="min-w-[260px] border-r border-[#1f2b40] px-4 py-3 align-top last:border-r-0"
                >
                  <button
                    type="button"
                    onClick={() => onOpenStudy(study.id)}
                    className="cursor-pointer text-left transition-colors hover:text-[#22d3ee]"
                  >
                    <span className="block text-sm font-semibold text-[#e5eaf2]">
                      {study.title}
                    </span>
                    <span className="mt-0.5 block font-normal text-[#6c7a93]">
                      {study.chronology}
                      {study.isUserImported ? ' · Imported' : ''}
                    </span>
                  </button>
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-[#1f2b40]">
            {/* Row 1: Processing Method (Samskara) */}
            <tr className="align-top">
              <th className="sticky left-0 z-10 border-r border-[#1f2b40] bg-[#111827] px-4 py-4 font-medium text-[#cbd5e1]">
                <span className="font-mono-num block text-[10px] text-[#22d3ee]">01</span>
                Processing Method (Saṃskāra)
              </th>
              {studies.map((study) => (
                <td
                  key={study.id}
                  className="border-r border-[#1f2b40] px-4 py-4 leading-relaxed text-[#9aa7bc] last:border-r-0"
                >
                  <p className="font-medium text-[#e5eaf2]">
                    {study.processingMethod.samskaraClass}
                  </p>
                  <p className="mt-1.5 font-mono-num text-[11px] text-[#6c7a93]">
                    {study.parameters.temperatureLabel} · {study.parameters.phRangeLabel}
                  </p>
                  <p className="mt-1.5">{study.processingMethod.summary}</p>
                </td>
              ))}
            </tr>

            {/* Row 2: Phytochemical & Nutrient Compounds */}
            <tr className="align-top">
              <th className="sticky left-0 z-10 border-r border-[#1f2b40] bg-[#111827] px-4 py-4 font-medium text-[#cbd5e1]">
                <span className="font-mono-num block text-[10px] text-[#22d3ee]">02</span>
                Compounds (IMPPAT / FooDB)
              </th>
              {studies.map((study) => (
                <td
                  key={study.id}
                  className="border-r border-[#1f2b40] px-4 py-4 last:border-r-0"
                >
                  <ul className="space-y-2">
                    {study.compounds.map((c, idx) => (
                      <li key={idx}>
                        <span className="font-medium text-[#e5eaf2]">{c.name}</span>
                        <span className="font-mono-num ml-1.5 text-[11px] text-[#22d3ee]">
                          {c.databaseId}
                        </span>
                        <span className="block text-[11px] text-[#6c7a93]">
                          {c.chemicalClass}
                        </span>
                      </li>
                    ))}
                  </ul>
                </td>
              ))}
            </tr>

            {/* Row 3: Gut-Brain Biochemical Pathway */}
            <tr className="align-top">
              <th className="sticky left-0 z-10 border-r border-[#1f2b40] bg-[#111827] px-4 py-4 font-medium text-[#cbd5e1]">
                <span className="font-mono-num block text-[10px] text-[#22d3ee]">03</span>
                Gut-Brain Pathway
              </th>
              {studies.map((study) => (
                <td
                  key={study.id}
                  className="border-r border-[#1f2b40] px-4 py-4 leading-relaxed text-[#9aa7bc] last:border-r-0"
                >
                  <p>{study.gutBrainPathway.overview}</p>
                  {study.gutBrainPathway.steps.length > 0 && (
                    <p className="mt-2 text-[11px] text-[#6c7a93]">
                      {study.gutBrainPathway.steps.map((s) => s.label).join(' → ')}
                    </p>
                  )}
                </td>
              ))}
            </tr>

            {/* Row 4: Charaka Samhita Reference */}
            <tr className="align-top">
              <th className="sticky left-0 z-10 border-r border-[#1f2b40] bg-[#111827] px-4 py-4 font-medium text-[#cbd5e1]">
                <span className="font-mono-num block text-[10px] text-[#22d3ee]">04</span>
                Charaka Saṃhitā Reference
              </th>
              {studies.map((study) => (
                <td
                  key={study.id}
                  className="border-r border-[#1f2b40] px-4 py-4 leading-relaxed text-[#9aa7bc] last:border-r-0"
                >
                  <p className="font-mono-num text-[11px] text-[#22d3ee]">
                    {study.charakaReference.locus}
                  </p>
                  <p className="mt-1.5">{study.charakaReference.commentary}</p>
                </td>
              ))}
            </tr>

            {/* Row 5: Literature Review Summary */}
            <tr className="align-top">
              <th className="sticky left-0 z-10 border-r border-[#1f2b40] bg-[#111827] px-4 py-4 font-medium text-[#cbd5e1]">
                <span className="font-mono-num block text-[10px] text-[#22d3ee]">05</span>
                Literature Review
              </th>
              {studies.map((study) => (
                <td
                  key={study.id}
                  className="border-r border-[#1f2b40] px-4 py-4 leading-relaxed text-[#9aa7bc] last:border-r-0"
                >
                  <p className="mb-1.5 text-[11px]">
                    Evidence:{' '}
                    <span
                      className={`font-medium ${
                        study.literatureReview.evidenceStrength === 'High'
                          ? 'text-[#34d399]'
                          : study.literatureReview.evidenceStrength === 'Moderate'
                          ? 'text-[#22d3ee]'
                          : 'text-[#f59e0b]'
                      }`}
                    >
                      {study.literatureReview.evidenceStrength}
                    </span>
                  </p>
                  <p>{study.literatureReview.summary}</p>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}
