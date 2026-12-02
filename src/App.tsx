import { CheckCircle2, Info, AlertTriangle } from 'lucide-react';
import { LearningProvider, useLearning } from './context/LearningContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { LessonModal } from './components/LessonModal';
import { CommandSearchModal } from './components/CommandSearchModal';
import { HomePage } from './pages/HomePage';
import { RoadmapPage } from './pages/RoadmapPage';
import { SapLearningPage } from './pages/SapLearningPage';
import { SapEwmPage } from './pages/SapEwmPage';
import { AllModulesPage } from './pages/AllModulesPage';
import { ModuleDetailPage } from './pages/ModuleDetailPage';
import { PracticePage } from './pages/PracticePage';
import { ProgressPage } from './pages/ProgressPage';
import { NotesPage } from './pages/NotesPage';
import { ResourcesPage } from './pages/ResourcesPage';
import { SchedulePage } from './pages/SchedulePage';
import { LearningPathsPage } from './pages/LearningPathsPage';
import { AiMlPage } from './pages/AiMlPage';
import { ArabicPage } from './pages/ArabicPage';
import { GermanPage } from './pages/GermanPage';
import { AuthPortalModal } from './components/AuthPortalModal';

function HubShell() {
  const { route, toasts } = useLearning();

  const renderPage = () => {
    switch (route) {
      case 'home':
        return <HomePage />;
      case 'roadmap':
        return <RoadmapPage />;
      case 'sap-learning':
        return <SapLearningPage />;
      case 'sap-ewm':
        return <SapEwmPage />;
      case 'all-modules':
        return <AllModulesPage />;
      case 'module-detail':
        return <ModuleDetailPage />;
      case 'practice':
        return <PracticePage />;
      case 'schedule':
        return <SchedulePage />;
      case 'notes':
        return <NotesPage />;
      case 'resources':
        return <ResourcesPage />;
      case 'progress':
        return <ProgressPage />;
      case 'learning-paths':
        return <LearningPathsPage />;
      case 'ai-ml':
        return <AiMlPage />;
      case 'arabic':
        return <ArabicPage />;
      case 'german':
        return <GermanPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <Navbar />
      <main className="w-full pt-16 flex-1">{renderPage()}</main>
      <Footer />
      <LessonModal />
      <CommandSearchModal />
      <AuthPortalModal />

      {/* Non-blocking Toast Notifications */}
      {toasts.length > 0 && (
        <div
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm pointer-events-none"
        >
          {toasts.map((toast) => (
            <div
              key={toast.id}
              className="pointer-events-auto flex items-center gap-2.5 px-4 py-3 rounded-xl bg-inverse-surface text-inverse-on-surface shadow-lg text-[13px] font-semibold"
            >
              {toast.tone === 'warning' ? (
                <AlertTriangle className="w-4 h-4 text-primary-fixed shrink-0" />
              ) : toast.tone === 'info' ? (
                <Info className="w-4 h-4 text-primary-fixed shrink-0" />
              ) : (
                <CheckCircle2 className="w-4 h-4 text-tertiary-fixed shrink-0" />
              )}
              <span>{toast.text}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <LearningProvider>
      <HubShell />
    </LearningProvider>
  );
}
