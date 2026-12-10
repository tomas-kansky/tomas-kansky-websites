import { About } from './components/About';
import { Contact } from './components/Contact';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { TechStack } from './components/TechStack';
import { Timeline } from './components/Timeline';
import { LanguageProvider, useLanguage } from './context/LanguageContext';

function PortfolioShell() {
  const { content } = useLanguage();

  return (
    <div className="min-h-screen bg-[#0B0F19] text-[#F8FAFC]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#38BDF8] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#0B0F19]"
      >
        {content.a11y.skipToContent}
      </a>

      <Navbar />

      <main id="main-content">
        <Hero />
        <About />
        <Projects />
        <TechStack />
        <Timeline />
      </main>

      <Contact />
    </div>
  );
}

export function App() {
  return (
    <LanguageProvider>
      <PortfolioShell />
    </LanguageProvider>
  );
}

export default App;
