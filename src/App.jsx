import Sidebar from "./components/Sidebar.jsx";
import CodeBackground from "./components/CodeBackground.jsx";
import HomeDashboard from "./components/HomeDashboard.jsx";
import About from "./components/About.jsx";
import Projects from "./components/Projects.jsx";
import Services from "./components/Services.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import useRoute, { ROUTES } from "./useRoute.js";
import useTheme from "./useTheme.js";

export default function App() {
  const { route, navigate, announcement } = useRoute();
  const { theme, toggleTheme } = useTheme();

  const renderPage = () => {
    switch (route) {
      case ROUTES.about:
        return <About onNavigate={navigate} />;
      case ROUTES.projects:
        return <Projects onNavigate={navigate} />;
      case ROUTES.services:
        return <Services onNavigate={navigate} />;
      case ROUTES.contact:
        return <Contact onNavigate={navigate} />;
      case ROUTES.home:
      default:
        return <HomeDashboard onNavigate={navigate} />;
    }
  };

  return (
    <div className="page-backdrop relative min-h-dvh">
      <a
        href="#main-content"
        className="visually-hidden focus:not-sr-only fixed left-4 top-4 z-[70] rounded-xl bg-accent px-4 py-2 text-sm font-semibold text-canvas shadow-lg"
      >
        Skip to content
      </a>
      <p className="visually-hidden" role="status" aria-live="polite">
        {announcement}
      </p>
      <CodeBackground theme={theme} />
      <div className="noise-overlay pointer-events-none fixed inset-0 z-0 opacity-35" aria-hidden="true" />
      <div className="theme-horizon-beam pointer-events-none fixed inset-x-0 z-[90]" aria-hidden="true" />
      <Sidebar route={route} onNavigate={navigate} theme={theme} onToggleTheme={toggleTheme} />

      <div
        id="page-scroll-container"
        className="desktop-fit-viewport relative z-10 flex min-h-dvh flex-col lg:pl-[280px] xl:pl-[320px]"
      >
        <main
          id="main-content"
          className="desktop-fit-main mx-auto flex w-full max-w-[1180px] flex-1 flex-col px-4 py-5 sm:px-6 sm:py-6 lg:px-8 lg:py-5 xl:px-11 xl:py-5"
        >
          <div className="desktop-fit-main flex flex-1 flex-col">{renderPage()}</div>
          <div className="lg:hidden">
            <Footer route={route} onNavigate={navigate} />
          </div>
        </main>
      </div>
    </div>
  );
}
