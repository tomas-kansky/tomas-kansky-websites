import { ArrowLeft } from 'lucide-react';
import { About } from '../components/About';
import { Playground } from '../components/Playground';
import { Projects } from '../components/Projects';
import { ProofSection } from '../components/ProofSection';
import { TechStack } from '../components/TechStack';
import { Timeline } from '../components/Timeline';
import { useLanguage } from '../context/LanguageContext';
import { getHomePath, useRouter } from '../context/RouterContext';

export function ProfilePage() {
  const { language, content } = useLanguage();
  const { navigate } = useRouter();
  const b = content.profileBanner;

  return (
    <div className="bg-[#F7F7F5]">
      <div className="border-b border-[#E4E4DE] bg-[#F7F7F5] py-10 sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <a
            href={getHomePath(language)}
            onClick={(e) => {
              e.preventDefault();
              navigate(getHomePath(language));
            }}
            className="inline-flex items-center gap-2 font-mono text-xs text-[#525866] transition-colors hover:text-[#111215]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{b.backToInteractive}</span>
          </a>

          <p className="mt-6 font-mono text-xs tracking-widest text-[#2563EB] uppercase">
            {b.eyebrow}
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#111215] sm:text-5xl">
            {b.title}
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#525866] sm:text-lg">
            {b.subtitle}
          </p>
        </div>
      </div>

      <About />
      <Projects />
      <Playground />
      <ProofSection />
      <TechStack />
      <Timeline />
    </div>
  );
}
