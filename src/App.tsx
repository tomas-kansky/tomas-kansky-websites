import { About } from './components/About';
import { Contact } from './components/Contact';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Playground } from './components/Playground';
import { Projects } from './components/Projects';
import { ProofSection } from './components/ProofSection';
import { TechStack } from './components/TechStack';
import { Timeline } from './components/Timeline';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { RouterProvider, useRouter } from './context/RouterContext';
import { BlogPage } from './pages/BlogPage';
import { BlogPostPage } from './pages/BlogPostPage';
import { CaseStudyPage } from './pages/CaseStudyPage';
import { ServicesPage } from './pages/ServicesPage';

function PortfolioShell() {
  const { content } = useLanguage();
  const { route } = useRouter();

  return (
    <div className="min-h-screen bg-[#F7F7F5] text-[#111215]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[#111215] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[#F7F7F5]"
      >
        {content.a11y.skipToContent}
      </a>

      <Navbar />

      <main id="main-content">
        {route.kind === 'project' ? (
          <CaseStudyPage slug={route.slug} />
        ) : route.kind === 'services' ? (
          <ServicesPage />
        ) : route.kind === 'blog' ? (
          <BlogPage />
        ) : route.kind === 'blogPost' ? (
          <BlogPostPage slug={route.slug} />
        ) : (
          <>
            <Hero />
            <About />
            <Projects />
            <Playground />
            <ProofSection />
            <TechStack />
            <Timeline />
          </>
        )}
      </main>

      <Contact />
    </div>
  );
}

export function App() {
  return (
    <RouterProvider>
      <LanguageProvider>
        <PortfolioShell />
      </LanguageProvider>
    </RouterProvider>
  );
}

export default App;
