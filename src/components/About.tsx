import { useLanguage } from '../context/LanguageContext';

export function About() {
  const { content } = useLanguage();

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-[#E4E4DE] bg-[#F7F7F5] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left sticky editorial column */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-24">
              <p className="font-mono text-xs tracking-widest text-[#2563EB] uppercase">
                {content.about.eyebrow}
              </p>
              <h2
                id="about-heading"
                className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#111215] sm:text-4xl"
              >
                {content.about.title}
              </h2>

              {/* Editorial studio photo at laptop */}
              <figure className="mt-7 overflow-hidden rounded-2xl border border-[#E4E4DE] bg-gradient-to-b from-[#FFFFFF] to-[#ECECE6] pt-4">
                <img
                  src="/images/tomas-laptop.webp"
                  alt={content.about.photoAlt}
                  width={760}
                  height={825}
                  loading="lazy"
                  decoding="async"
                  className="mx-auto block h-auto w-[92%] max-w-[340px] object-contain object-bottom"
                />
                <figcaption className="border-t border-[#E4E4DE] bg-[#FFFFFF] px-4 py-2.5 font-mono text-[11px] text-[#525866]">
                  {content.about.photoCaption}
                </figcaption>
              </figure>

              {/* Clean architectural contractor ledger */}
              <div className="mt-8 border-t border-[#E4E4DE] pt-6">
                <p className="font-mono text-[11px] tracking-widest text-[#787F8E] uppercase">
                  {content.about.factsTitle}
                </p>
                <dl className="mt-4 divide-y divide-[#E4E4DE] border-y border-[#E4E4DE]">
                  {content.about.facts.map((fact) => (
                    <div
                      key={fact.label}
                      className="flex items-baseline justify-between gap-4 py-3"
                    >
                      <dt className="text-xs font-medium text-[#787F8E]">
                        {fact.label}
                      </dt>
                      <dd className="text-right font-mono text-xs font-medium text-[#111215]">
                        {fact.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>

          {/* Right narrative + numbered architectural rows */}
          <div className="lg:col-span-7">
            <div className="space-y-6">
              {content.about.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-base leading-relaxed text-[#525866] sm:text-[17px]"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-12 divide-y divide-[#E4E4DE] border-y border-[#E4E4DE]">
              {content.about.pillars.map((pillar) => (
                <article
                  key={pillar.number}
                  className="group grid gap-4 py-7 sm:grid-cols-12 sm:gap-6"
                >
                  <div className="sm:col-span-2">
                    <span className="font-mono text-sm font-medium text-[#2563EB]">
                      {pillar.number}
                    </span>
                  </div>

                  <div className="sm:col-span-10">
                    <h3 className="font-display text-xl font-semibold text-[#111215]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#525866]">
                      {pillar.description}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {pillar.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-[#E4E4DE] bg-[#FFFFFF] px-2.5 py-1 font-mono text-[11px] text-[#525866]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
