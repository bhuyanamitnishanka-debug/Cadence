import { CaseStudy } from '../types';

interface CompareAllTableProps {
  studies: CaseStudy[];
  onOpenStudy: (id: string) => void;
}

export function CompareAllTable({ studies, onOpenStudy }: CompareAllTableProps) {
  return (
    <section className="expedition-card overflow-hidden rounded-lg">
      <div className="border-b border-[#8a6c4b]/30 px-5 py-4">
        <h2 className="text-base font-semibold text-[#f5f1e8]">
          Cross-Study 5-Pillar Comparative Matrix
        </h2>
        <p className="mt-0.5 text-xs text-[#b8b2a6]">
          Scroll horizontally to inspect all {studies.length} archived case studies side-by-side. Select any study heading to open its full dossier.
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[920px] border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-[#8a6c4b]/30 bg-[#081a13] text-[#a8a296]">
              <th className="sticky left-0 z-10 w-[180px] border-r border-[#8a6c4b]/30 bg-[#081a13] px-4 py-3 font-medium">
                Analytical Pillar
              </th>
              {studies.map((study) => (
                <th
                  key={study.id}
                  className="min-w-[260px] border-r border-[#8a6c4b]/25 px-4 py-3 align-top last:border-r-0"
                >
                  <button
                    type="button"
                    onClick={() => onOpenStudy(study.id)}
                    className="cursor-pointer text-left transition-colors hover:text-amber-300"
                  >
                    <span className="block text-sm font-semibold text-[#f5f1e8]">
                      {study.title}
                    </span>
                    <span className="mt-0.5 block font-normal text-[#a8a296]">
                      {study.chronology}
                      {study.isUserImported ? ' · Added' : ''}
                    </span>
                  </button>
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-[#8a6c4b]/25">
            <tr className="align-top">
              <th className="sticky left-0 z-10 border-r border-[#8a6c4b]/30 bg-[#0c231a] px-4 py-4 font-medium text-[#f5f1e8]">
                <span className="font-mono-num block text-[10px] text-amber-300">01</span>
                Processing Method (Saṃskāra)
              </th>
              {studies.map((study) => (
                <td
                  key={study.id}
                  className="border-r border-[#8a6c4b]/20 px-4 py-4 leading-relaxed text-[#d6cfc2] last:border-r-0"
                >
                  <p className="font-medium text-emerald-200">
                    {study.processingMethod.samskaraClass}
                  </p>
                  <p className="font-mono-num mt-1.5 text-[11px] text-[#a8a296]">
                    {study.parameters.temperatureLabel} · {study.parameters.phRangeLabel}
                  </p>
                  <p className="mt-1.5">{study.processingMethod.summary}</p>
                </td>
              ))}
            </tr>

            <tr className="align-top">
              <th className="sticky left-0 z-10 border-r border-[#8a6c4b]/30 bg-[#0c231a] px-4 py-4 font-medium text-[#f5f1e8]">
                <span className="font-mono-num block text-[10px] text-amber-300">02</span>
                Compounds (IMPPAT / FooDB)
              </th>
              {studies.map((study) => (
                <td
                  key={study.id}
                  className="border-r border-[#8a6c4b]/20 px-4 py-4 last:border-r-0"
                >
                  <ul className="space-y-2">
                    {study.compounds.map((c, idx) => (
                      <li key={idx}>
                        <span className="font-medium text-[#f5f1e8]">{c.name}</span>
                        <span className="font-mono-num ml-1.5 text-[11px] text-amber-300">
                          {c.databaseId}
                        </span>
                        <span className="block text-[11px] text-[#a8a296]">
                          {c.chemicalClass}
                        </span>
                      </li>
                    ))}
                  </ul>
                </td>
              ))}
            </tr>

            <tr className="align-top">
              <th className="sticky left-0 z-10 border-r border-[#8a6c4b]/30 bg-[#0c231a] px-4 py-4 font-medium text-[#f5f1e8]">
                <span className="font-mono-num block text-[10px] text-amber-300">03</span>
                Gut-Brain Pathway
              </th>
              {studies.map((study) => (
                <td
                  key={study.id}
                  className="border-r border-[#8a6c4b]/20 px-4 py-4 leading-relaxed text-[#d6cfc2] last:border-r-0"
                >
                  <p>{study.gutBrainPathway.overview}</p>
                  {study.gutBrainPathway.steps.length > 0 && (
                    <p className="mt-2 text-[11px] text-[#a8a296]">
                      {study.gutBrainPathway.steps.map((s) => s.label).join(' → ')}
                    </p>
                  )}
                </td>
              ))}
            </tr>

            <tr className="align-top">
              <th className="sticky left-0 z-10 border-r border-[#8a6c4b]/30 bg-[#0c231a] px-4 py-4 font-medium text-[#f5f1e8]">
                <span className="font-mono-num block text-[10px] text-amber-300">04</span>
                Charaka Saṃhitā Reference
              </th>
              {studies.map((study) => (
                <td
                  key={study.id}
                  className="border-r border-[#8a6c4b]/20 px-4 py-4 leading-relaxed text-[#d6cfc2] last:border-r-0"
                >
                  <p className="font-mono-num text-[11px] text-amber-300">
                    {study.charakaReference.locus}
                  </p>
                  <p className="mt-1.5">{study.charakaReference.commentary}</p>
                </td>
              ))}
            </tr>

            <tr className="align-top">
              <th className="sticky left-0 z-10 border-r border-[#8a6c4b]/30 bg-[#0c231a] px-4 py-4 font-medium text-[#f5f1e8]">
                <span className="font-mono-num block text-[10px] text-amber-300">05</span>
                Literature Review
              </th>
              {studies.map((study) => (
                <td
                  key={study.id}
                  className="border-r border-[#8a6c4b]/20 px-4 py-4 leading-relaxed text-[#d6cfc2] last:border-r-0"
                >
                  <p className="mb-1.5 text-[11px]">
                    Evidence:{' '}
                    <span
                      className={`font-medium ${
                        study.literatureReview.evidenceStrength === 'High'
                          ? 'text-emerald-300'
                          : study.literatureReview.evidenceStrength === 'Moderate'
                          ? 'text-teal-300'
                          : 'text-amber-300'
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
