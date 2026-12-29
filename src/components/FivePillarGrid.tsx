import { ArrowRight, BookOpen, FlaskConical, Microscope, ScrollText, Waypoints } from 'lucide-react';
import { CaseStudy } from '../types';

interface FivePillarGridProps {
  study: CaseStudy;
}

export function FivePillarGrid({ study }: FivePillarGridProps) {
  return (
    <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
      {/* Pillar 1: Processing Method (Samskara) */}
      <article className="expedition-card flex flex-col rounded-lg p-5 xl:col-span-5">
        <div className="flex items-start justify-between gap-3 border-b border-[#8a6c4b]/30 pb-3">
          <div>
            <p className="font-mono-num text-[11px] text-amber-300">Pillar 01</p>
            <h3 className="mt-0.5 text-base font-semibold text-[#f5f1e8]">
              Processing Method (Saṃskāra)
            </h3>
          </div>
          <Microscope className="mt-1 h-4 w-4 shrink-0 text-emerald-300/80" aria-hidden="true" />
        </div>

        <p className="mt-3 text-xs font-medium text-emerald-200">
          {study.processingMethod.samskaraClass}
        </p>
        <p className="mt-2 text-sm leading-relaxed text-[#d6cfc2]">
          {study.processingMethod.summary}
        </p>

        {study.processingMethod.steps.length > 0 && (
          <ol className="mt-4 space-y-2 border-t border-[#8a6c4b]/25 pt-4">
            {study.processingMethod.steps.map((step, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-xs leading-relaxed text-[#e3dccd]">
                <span className="font-mono-num mt-0.5 shrink-0 text-amber-300/80">
                  {idx + 1}.
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        )}

        <dl className="mt-auto grid grid-cols-2 gap-x-4 gap-y-2.5 border-t border-[#8a6c4b]/25 pt-4 text-xs">
          <div>
            <dt className="text-[#a8a296]">Matrix</dt>
            <dd className="mt-0.5 text-[#f5f1e8]">{study.parameters.matrix}</dd>
          </div>
          <div>
            <dt className="text-[#a8a296]">Duration</dt>
            <dd className="font-mono-num mt-0.5 text-[#f5f1e8]">
              {study.parameters.durationLabel}
            </dd>
          </div>
        </dl>
      </article>

      {/* Pillar 2: Phytochemical & Nutrient Compounds (IMPPAT / FooDB IDs) */}
      <article className="expedition-card flex flex-col rounded-lg p-5 xl:col-span-7">
        <div className="flex items-start justify-between gap-3 border-b border-[#8a6c4b]/30 pb-3">
          <div>
            <p className="font-mono-num text-[11px] text-amber-300">Pillar 02</p>
            <h3 className="mt-0.5 text-base font-semibold text-[#f5f1e8]">
              Phytochemical &amp; Nutrient Compounds (IMPPAT / FooDB)
            </h3>
          </div>
          <FlaskConical className="mt-1 h-4 w-4 shrink-0 text-teal-300/80" aria-hidden="true" />
        </div>

        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[500px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-[#8a6c4b]/30 text-[#a8a296]">
                <th className="py-2 pr-3 font-medium">Compound</th>
                <th className="px-3 py-2 font-medium">Class</th>
                <th className="px-3 py-2 font-medium">Database ID</th>
                <th className="py-2 pl-3 font-medium">Analytical Role</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#8a6c4b]/20">
              {study.compounds.map((c, idx) => (
                <tr
                  key={`${c.databaseId}-${idx}`}
                  className="align-top transition-colors hover:bg-[#1b4332]/30"
                >
                  <td className="py-3 pr-3 font-medium text-[#f5f1e8]">
                    {c.name}
                    {c.abundanceNote && (
                      <span className="mt-0.5 block text-[11px] font-normal text-[#a8a296]">
                        {c.abundanceNote}
                      </span>
                    )}
                  </td>
                  <td className="px-3 py-3 text-[#d6cfc2]">{c.chemicalClass}</td>
                  <td className="px-3 py-3 whitespace-nowrap">
                    <span className="font-mono-num text-amber-300">{c.databaseId}</span>
                    <span className="block text-[10px] text-[#a8a296]">
                      {c.databaseSource}
                    </span>
                  </td>
                  <td className="py-3 pl-3 leading-relaxed text-[#d6cfc2]">{c.role}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </article>

      {/* Pillar 3: Gut-Brain Biochemical Pathway */}
      <article className="expedition-card flex flex-col rounded-lg p-5 xl:col-span-12">
        <div className="flex items-start justify-between gap-3 border-b border-[#8a6c4b]/30 pb-3">
          <div>
            <p className="font-mono-num text-[11px] text-amber-300">Pillar 03</p>
            <h3 className="mt-0.5 text-base font-semibold text-[#f5f1e8]">
              Gut-Brain Biochemical Pathway
            </h3>
          </div>
          <Waypoints className="mt-1 h-4 w-4 shrink-0 text-emerald-300/80" aria-hidden="true" />
        </div>

        <p className="mt-3 max-w-[82ch] text-sm leading-relaxed text-[#d6cfc2]">
          {study.gutBrainPathway.overview}
        </p>

        {study.gutBrainPathway.steps.length > 0 && (
          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
            {study.gutBrainPathway.steps.map((step, idx) => (
              <div
                key={idx}
                className="relative flex flex-col justify-between border-t border-amber-500/40 pt-3"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-num text-[11px] text-emerald-300">
                      {step.stage}
                    </span>
                    {idx < study.gutBrainPathway.steps.length - 1 && (
                      <ArrowRight
                        className="hidden h-3.5 w-3.5 text-[#a8a296] xl:block"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  <p className="mt-1 text-sm font-medium text-[#f5f1e8]">
                    {step.label}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#d6cfc2]">
                    {step.mechanism}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        <p className="mt-5 border-t border-[#8a6c4b]/25 pt-3 text-xs text-[#a8a296]">
          Scope note: {study.gutBrainPathway.modelCaveat}
        </p>
      </article>

      {/* Pillar 4: Charaka Samhita Reference */}
      <article className="expedition-card flex flex-col rounded-lg p-5 xl:col-span-6">
        <div className="flex items-start justify-between gap-3 border-b border-[#8a6c4b]/30 pb-3">
          <div>
            <p className="font-mono-num text-[11px] text-amber-300">Pillar 04</p>
            <h3 className="mt-0.5 text-base font-semibold text-[#f5f1e8]">
              Charaka Saṃhitā Reference
            </h3>
          </div>
          <ScrollText className="mt-1 h-4 w-4 shrink-0 text-amber-300/80" aria-hidden="true" />
        </div>

        <p className="mt-3 text-xs text-[#d6cfc2]">
          <span className="font-mono-num text-amber-300">
            {study.charakaReference.locus}
          </span>
          <span aria-hidden="true" className="mx-1.5 text-[#8a6c4b]">·</span>
          <span>{study.charakaReference.sectionTitle}</span>
        </p>

        {study.charakaReference.sanskritExcerpt && (
          <blockquote className="mt-3 border-t border-b border-[#8a6c4b]/30 py-3 text-sm leading-relaxed text-[#f5f1e8]">
            {study.charakaReference.sanskritExcerpt}
          </blockquote>
        )}

        <p className="mt-3 text-sm leading-relaxed text-[#d6cfc2]">
          {study.charakaReference.commentary}
        </p>

        {study.charakaReference.keyTerms.length > 0 && (
          <dl className="mt-4 divide-y divide-[#8a6c4b]/20 border-t border-[#8a6c4b]/25 text-xs">
            {study.charakaReference.keyTerms.map((kt, idx) => (
              <div key={idx} className="grid grid-cols-1 gap-1 py-2.5 sm:grid-cols-3 sm:gap-3">
                <dt className="font-mono-num font-medium text-emerald-200">{kt.term}</dt>
                <dd className="text-[#d6cfc2] sm:col-span-2">{kt.gloss}</dd>
              </div>
            ))}
          </dl>
        )}
      </article>

      {/* Pillar 5: Literature Review Summary */}
      <article className="expedition-card flex flex-col rounded-lg p-5 xl:col-span-6">
        <div className="flex items-start justify-between gap-3 border-b border-[#8a6c4b]/30 pb-3">
          <div>
            <p className="font-mono-num text-[11px] text-amber-300">Pillar 05</p>
            <h3 className="mt-0.5 text-base font-semibold text-[#f5f1e8]">
              Literature Review Summary
            </h3>
          </div>
          <BookOpen className="mt-1 h-4 w-4 shrink-0 text-teal-300/80" aria-hidden="true" />
        </div>

        <p className="mt-3 text-xs text-[#d6cfc2]">
          Evidence rating:{' '}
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
          <span aria-hidden="true" className="mx-1.5 text-[#8a6c4b]">·</span>
          <span>{study.evidenceType}</span>
        </p>

        <p className="mt-2.5 text-sm leading-relaxed text-[#d6cfc2]">
          {study.literatureReview.summary}
        </p>

        {study.literatureReview.citations.length > 0 && (
          <div className="mt-4 border-t border-[#8a6c4b]/25 pt-3.5">
            <h4 className="text-xs font-medium text-[#f5f1e8]">Primary references</h4>
            <ul className="mt-2 space-y-2.5 text-xs leading-relaxed">
              {study.literatureReview.citations.map((cit, idx) => (
                <li key={idx} className="text-[#d6cfc2]">
                  <span className="font-medium text-[#f5f1e8]">{cit.authors}</span>{' '}
                  <span className="font-mono-num text-[#a8a296]">({cit.year}).</span>{' '}
                  {cit.title}.{' '}
                  {cit.journal && <em className="text-amber-200/90">{cit.journal}.</em>}
                  {cit.focus && (
                    <span className="mt-0.5 block text-[11px] text-[#a8a296]">
                      {cit.focus}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}

        {study.literatureReview.openQuestions.length > 0 && (
          <div className="mt-4 border-t border-[#8a6c4b]/25 pt-3.5">
            <h4 className="text-xs font-medium text-[#f5f1e8]">Open research questions</h4>
            <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-[#d6cfc2]">
              {study.literatureReview.openQuestions.map((q, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span aria-hidden="true" className="text-amber-300/70">·</span>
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
