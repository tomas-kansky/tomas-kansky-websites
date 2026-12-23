import { ArrowUpRight, Gamepad2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { SectionHeader } from './SectionHeader';

export function Playground() {
  const { content } = useLanguage();
  const isSingleItem = content.playground.items.length === 1;

  return (
    <section
      id="playground"
      aria-labelledby="playground-heading"
      className="border-t border-white/10 bg-[#0E1014] py-16 text-[#F5F5F3] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={content.playground.eyebrow}
          title={content.playground.title}
          subtitle={content.playground.subtitle}
          titleId="playground-heading"
          theme="dark"
        />

        <div className={isSingleItem ? 'grid gap-6' : 'grid gap-6 md:grid-cols-2'}>
          {content.playground.items.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#151820] p-6 transition-colors duration-200 hover:border-white/30 sm:p-8"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-[#60A5FA]">
                      {item.index}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-300">
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-emerald-400"
                      />
                      {item.statusLabel}
                    </span>
                  </div>

                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-[11px] text-[#9CA3AF] transition-colors hover:text-[#60A5FA]"
                  >
                    <span>{item.subdomain}</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </div>

                <div
                  className={
                    isSingleItem ? 'mt-6 grid gap-6 lg:grid-cols-12 lg:gap-8' : 'mt-6'
                  }
                >
                  <div className={isSingleItem ? 'lg:col-span-7' : ''}>
                    <div className="flex items-start gap-3">
                      <div className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#0E1014] text-[#60A5FA]">
                        <Gamepad2 className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="font-display text-xl font-semibold leading-snug text-[#F5F5F3] sm:text-2xl">
                          {item.title}
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-[#9CA3AF] sm:text-[15px]">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div
                    className={`${
                      isSingleItem ? 'lg:col-span-5 lg:mt-0' : 'mt-5'
                    } rounded-xl border border-white/10 bg-[#0E1014] p-4`}
                  >
                    <p className="font-mono text-[10px] tracking-widest text-[#60A5FA] uppercase">
                      {item.craftLabel}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-[#D1D5DB]">
                      {item.craftSummary}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                <div className="flex flex-wrap gap-1.5">
                  {item.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/10 bg-[#0E1014] px-2.5 py-1 font-mono text-[11px] text-[#D1D5DB]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#F5F5F3] px-5 py-2 text-xs font-semibold text-[#0E1014] transition-colors hover:bg-[#60A5FA] hover:text-[#0E1014] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA]"
                >
                  <span>{item.ctaLabel}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
