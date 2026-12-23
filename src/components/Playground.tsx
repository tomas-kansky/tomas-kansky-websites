import { useState } from 'react';
import { ArrowUpRight, Play, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { GitHubIcon } from './BrandIcons';
import { SectionHeader } from './SectionHeader';

export function Playground() {
  const { content } = useLanguage();
  const [expandedEmbedId, setExpandedEmbedId] = useState<string | null>(null);

  return (
    <section
      id="playground"
      aria-labelledby="playground-heading"
      className="border-b border-[#E4E4DE] bg-[#F7F7F5] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={content.playground.eyebrow}
          title={content.playground.title}
          subtitle={content.playground.subtitle}
          titleId="playground-heading"
          theme="light"
        />

        <div className="grid gap-6 lg:grid-cols-2">
          {content.playground.items.map((item) => {
            const isLive = item.status === 'live';
            const isEmbedOpen = expandedEmbedId === item.id;

            return (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-[#E4E4DE] bg-[#FFFFFF] p-6 transition-colors hover:border-[#111215]/30 sm:p-8"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E4E4DE] pb-4">
                    <span
                      className={`inline-flex items-center gap-2 rounded-full px-3 py-1 font-mono text-[11px] font-medium ${
                        isLive
                          ? 'border border-[#2563EB]/25 bg-[#2563EB]/8 text-[#2563EB]'
                          : 'border border-[#E4E4DE] bg-[#F7F7F5] text-[#525866]'
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          isLive ? 'bg-[#2563EB]' : 'bg-[#94A3B8]'
                        }`}
                      />
                      <span>{item.statusLabel}</span>
                    </span>
                    <span className="font-mono text-xs text-[#787F8E]">
                      {item.subtitle}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-2xl font-semibold text-[#111215]">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#525866]">
                    {item.description}
                  </p>

                  <div className="mt-5 rounded-xl border border-[#E4E4DE] bg-[#F7F7F5] p-4">
                    <p className="font-mono text-[10px] tracking-widest text-[#2563EB] uppercase">
                      {content.playground.demonstratesLabel}
                    </p>
                    <ul className="mt-2.5 space-y-2">
                      {item.demonstrates.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2 text-xs leading-relaxed text-[#525866]"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#2563EB]"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-6 border-t border-[#E4E4DE] pt-5">
                  <div className="flex flex-wrap gap-1.5">
                    {item.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-[#E4E4DE] bg-[#F7F7F5] px-2.5 py-1 font-mono text-[11px] text-[#525866]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {isLive && (
                    <div className="mt-5 flex flex-wrap items-center gap-2.5">
                      {item.liveUrl && (
                        <a
                          href={item.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#111215] px-4 py-2 text-xs font-medium text-[#F7F7F5] transition-colors hover:bg-[#2563EB]"
                        >
                          <span>{item.openLabel}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}

                      {item.embedUrl && (
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedEmbedId(isEmbedOpen ? null : item.id)
                          }
                          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#D4D4CE] bg-[#FFFFFF] px-4 py-2 text-xs font-medium text-[#111215] transition-colors hover:border-[#2563EB] hover:text-[#2563EB]"
                        >
                          {isEmbedOpen ? (
                            <>
                              <X className="h-3.5 w-3.5" />
                              <span>{item.embedToggleClose}</span>
                            </>
                          ) : (
                            <>
                              <Play className="h-3.5 w-3.5" />
                              <span>{item.embedToggleOpen}</span>
                            </>
                          )}
                        </button>
                      )}

                      {item.repoUrl && (
                        <a
                          href={item.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#E4E4DE] px-3.5 py-2 text-xs font-medium text-[#525866] transition-colors hover:border-[#111215] hover:text-[#111215]"
                        >
                          <GitHubIcon className="h-3.5 w-3.5" />
                          <span>{item.repoLabel}</span>
                        </a>
                      )}
                    </div>
                  )}

                  {isLive && isEmbedOpen && item.embedUrl && (
                    <div className="mt-5">
                      <div className="overflow-hidden rounded-xl border border-[#E4E4DE] bg-[#F7F7F5]">
                        <iframe
                          src={item.embedUrl}
                          title={item.title}
                          loading="lazy"
                          allow="fullscreen"
                          className="h-[560px] w-full border-0"
                        />
                      </div>
                      {item.embedDisclaimer && (
                        <p className="mt-2 font-mono text-[11px] text-[#787F8E]">
                          {item.embedDisclaimer}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
