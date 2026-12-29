import { ArrowRight, BookOpen, FlaskConical, Microscope, ScrollText, Waypoints } from 'lucide-react';
import { CaseStudy } from '../types';

interface FivePillarGridProps {
  study: CaseStudy;
}

export function FivePillarGrid({ study }: FivePillarGridProps) {
  return (
    <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
      {/* Pillar 1: Processing Method (Samskara) */}
      <article className="flex flex-col rounded-lg border border-[#1f2b40] bg-[#111827] p-5 xl:col-span-5">
        <div className="flex items-start justify-between gap-3 border-b border-[#1f2b40] pb-3">
          <div>
            <p className="font-mono-num text-[11px] text-[#22d3ee]">Pillar 01</p>
            <h3 className="mt-0.5 text-base font-semibold text-[#e5eaf2]">
              Processing Method (Saṃskāra)
            </h3>
          </div>
          <Microscope className="mt-1 h-4 w-4 shrink-0 text-[#6c7a93]" aria-hidden="true" />
        </div>

        <p className="mt-3 text-xs font-medium text-[#cbd5e1]">
          {study.processingMethod.samskaraClass}
        </p>
        <p className="mt-2 text-sm leading-relaxed text-[#9aa7bc]">
          {study.processingMethod.summary}
        </p>

        {study.processingMethod.steps.length > 0 && (
          <ol className="mt-4 space-y-2 border-t border-[#1f2b40] pt-4">
            {study.processingMethod.steps.map((step, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-xs leading-relaxed text-[#cbd5e1]">
                <span className="font-mono-num mt-0.5 shrink-0 text-[#6c7a93]">
                  {idx + 1}.
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        )}

        <dl className="mt-auto grid grid-cols-2 gap-x-4 gap-y-2.5 border-t border-[#1f2b40] pt-4 text-xs">
          <div>
            <dt className="text-[#6c7a93]">Matrix</dt>
            <dd className="mt-0.5 text-[#cbd5e1]">{study.parameters.matrix}</dd>
          </div>
          <div>
            <dt className="text-[#6c7a93]">Duration</dt>
            <dd className="font-mono-num mt-0.5 text-[#cbd5e1]">
              {study.parameters.durationLabel}
            </dd>
          </div>
        </dl>
      </article>

      {/* Pillar 2: Phytochemical & Nutrient Compounds (IMPPAT / FooDB IDs) */}
      <article className="flex flex-col rounded-lg border border-[#1f2b40] bg-[#111827] p-5 xl:col-span-7">
        <div className="flex items-start justify-between gap-3 border-b border-[#1f2b40] pb-3">
          <div>
            <p className="font-mono-num text-[11px] text-[#22d3ee]">Pillar 02</p>
            <h3 className="mt-0.5 text-base font-semibold text-[#e5eaf2]">
              Phytochemical &amp; Nutrient Compounds (IMPPAT / FooDB)
            </h3>
          </div>
          <FlaskConical className="mt-1 h-4 w-4 shrink-0 text-[#6c7a93]" aria-hidden="true" />
        </div>

        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[500px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-[#1f2b40] text-[#6c7a93]">
                <th className="py-2 pr-3 font-medium">Compound</th>
                <th className="px-3 py-2 font-medium">Class</th>
                <th className="px-3 py-2 font-medium">Database ID</th>
                <th className="py-2 pl-3 font-medium">Analytical Role</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1f2b40]/80">
              {study.compounds.map((c, idx) => (
                <tr key={`${c.databaseId}-${idx}`} className="align-top transition-colors hover:bg-[#162033]/50">
                  <td className="py-3 pr-3 font-medium text-[#e5eaf2]">
                    {c.name}
                    {c.abundanceNote && (
                      <span className="mt-0.5 block text-[11px] font-normal text-[#6c7a93]">
                        {c.abundanceNote}
                      </span>
                    )}
                  </td>
                  <td className="px-3 py-3 text-[#9aa7bc]">{c.chemicalClass}</td>
                  <td className="px-3 py-3 whitespace-nowrap">
                    <span className="font-mono-num text-[#22d3ee]">{c.databaseId}</span>
                    <span className="block text-[10px] text-[#6c7a93]">
                      {c.databaseSource}
                    </span>
                  </td>
                  <td className="py-3 pl-3 leading-relaxed text-[#9aa7bc]">{c.role}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </article>

      {/* Pillar 3: Gut-Brain Biochemical Pathway */}
      <article className="flex flex-col rounded-lg border border-[#1f2b40] bg-[#111827] p-5 xl:col-span-12">
        <div className="flex items-start justify-between gap-3 border-b border-[#1f2b40] pb-3">
          <div>
            <p className="font-mono-num text-[11px] text-[#22d3ee]">Pillar 03</p>
            <h3 className="mt-0.5 text-base font-semibold text-[#e5eaf2]">
              Gut-Brain Biochemical Pathway
            </h3>
          </div>
          <Waypoints className="mt-1 h-4 w-4 shrink-0 text-[#6c7a93]" aria-hidden="true" />
        </div>

        <p className="mt-3 max-w-[82ch] text-sm leading-relaxed text-[#9aa7bc]">
          {study.gutBrainPathway.overview}
        </p>

        {study.gutBrainPathway.steps.length > 0 && (
          <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-4">
            {study.gutBrainPathway.steps.map((step, idx) => (
              <div
                key={idx}
                className="relative flex flex-col justify-between border-t border-[#2e3d57] pt-3"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-num text-[11px] text-[#22d3ee]">
                      {step.stage}
                    </span>
                    {idx < study.gutBrainPathway.steps.length - 1 && (
                      <ArrowRight
                        className="hidden h-3.5 w-3.5 text-[#6c7a93] xl:block"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  <p className="mt-1 text-sm font-medium text-[#e5eaf2]">
                    {step.label}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#9aa7bc]">
                    {step.mechanism}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        <p className="mt-5 border-t border-[#1f2b40] pt-3 text-xs text-[#6c7a93]">
          Scope note: {study.gutBrainPathway.modelCaveat}
        </p>
      </article>

      {/* Pillar 4: Charaka Samhita Reference */}
      <article className="flex flex-col rounded-lg border border-[#1f2b40] bg-[#111827] p-5 xl:col-span-6">
        <div className="flex items-start justify-between gap-3 border-b border-[#1f2b40] pb-3">
          <div>
            <p className="font-mono-num text-[11px] text-[#22d3ee]">Pillar 04</p>
            <h3 className="mt-0.5 text-base font-semibold text-[#e5eaf2]">
              Charaka Saṃhitā Reference
            </h3>
          </div>
          <ScrollText className="mt-1 h-4 w-4 shrink-0 text-[#6c7a93]" aria-hidden="true" />
        </div>

        <p className="mt-3 text-xs text-[#9aa7bc]">
          <span className="font-mono-num text-[#22d3ee]">
            {study.charakaReference.locus}
          </span>
          <span aria-hidden="true" className="mx-1.5 text-[#6c7a93]">·</span>
          <span>{study.charakaReference.sectionTitle}</span>
        </p>

        {study.charakaReference.sanskritExcerpt && (
          <blockquote className="mt-3 border-t border-b border-[#1f2b40] py-3 text-sm leading-relaxed text-[#e5eaf2]">
            {study.charakaReference.sanskritExcerpt}
          </blockquote>
        )}

        <p className="mt-3 text-sm leading-relaxed text-[#9aa7bc]">
          {study.charakaReference.commentary}
        </p>

        {study.charakaReference.keyTerms.length > 0 && (
          <dl className="mt-4 divide-y divide-[#1f2b40]/80 border-t border-[#1f2b40] text-xs">
            {study.charakaReference.keyTerms.map((kt, idx) => (
              <div key={idx} className="grid grid-cols-1 gap-1 py-2.5 sm:grid-cols-3 sm:gap-3">
                <dt className="font-mono-num font-medium text-[#cbd5e1]">{kt.term}</dt>
                <dd className="text-[#9aa7bc] sm:col-span-2">{kt.gloss}</dd>
              </div>
            ))}
          </dl>
        )}
      </article>

      {/* Pillar 5: Literature Review Summary */}
      <article className="flex flex-col rounded-lg border border-[#1f2b40] bg-[#111827] p-5 xl:col-span-6">
        <div className="flex items-start justify-between gap-3 border-b border-[#1f2b40] pb-3">
          <div>
            <p className="font-mono-num text-[11px] text-[#22d3ee]">Pillar 05</p>
            <h3 className="mt-0.5 text-base font-semibold text-[#e5eaf2]">
              Literature Review Summary
            </h3>
          </div>
          <BookOpen className="mt-1 h-4 w-4 shrink-0 text-[#6c7a93]" aria-hidden="true" />
        </div>

        <p className="mt-3 text-xs text-[#9aa7bc]">
          Evidence rating:{' '}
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
          <span aria-hidden="true" className="mx-1.5 text-[#6c7a93]">·</span>
          <span>{study.evidenceType}</span>
        </p>

        <p className="mt-2.5 text-sm leading-relaxed text-[#9aa7bc]">
          {study.literatureReview.summary}
        </p>

        {study.literatureReview.citations.length > 0 && (
          <div className="mt-4 border-t border-[#1f2b40] pt-3.5">
            <h4 className="text-xs font-medium text-[#cbd5e1]">Primary references</h4>
            <ul className="mt-2 space-y-2.5 text-xs leading-relaxed">
              {study.literatureReview.citations.map((cit, idx) => (
                <li key={idx} className="text-[#9aa7bc]">
                  <span className="font-medium text-[#cbd5e1]">{cit.authors}</span>{' '}
                  <span className="font-mono-num text-[#6c7a93]">({cit.year}).</span>{' '}
                  {cit.title}.{' '}
                  {cit.journal && <em className="text-[#cbd5e1]">{cit.journal}.</em>}
                  {cit.focus && (
                    <span className="mt-0.5 block text-[11px] text-[#6c7a93]">
                      {cit.focus}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}

        {study.literatureReview.openQuestions.length > 0 && (
          <div className="mt-4 border-t border-[#1f2b40] pt-3.5">
            <h4 className="text-xs font-medium text-[#cbd5e1]">Open research questions</h4>
            <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-[#9aa7bc]">
              {study.literatureReview.openQuestions.map((q, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span aria-hidden="true" className="text-[#6c7a93]">·</span>
                  <span>{q}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </article>
    </div>
  );
}
