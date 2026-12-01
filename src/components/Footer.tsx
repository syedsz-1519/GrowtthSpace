import { useLearning } from '../context/LearningContext';
import { PageRoute } from '../data/curriculumData';

const FOOTER_LINKS: { path: PageRoute; label: string }[] = [
  { path: 'home', label: 'Home' },
  { path: 'roadmap', label: 'Roadmap' },
  { path: 'sap-learning', label: 'SAP Learning' },
  { path: 'sap-ewm', label: 'SAP EWM' },
  { path: 'all-modules', label: 'All Modules' },
  { path: 'practice', label: 'Practice' },
  { path: 'schedule', label: 'Schedule' },
  { path: 'notes', label: 'Notes' },
  { path: 'resources', label: 'Resources' },
  { path: 'progress', label: 'Progress' },
];

export function Footer() {
  const { navigate } = useLearning();

  return (
    <footer className="w-full bg-surface-container-low py-8 border-t border-surface-container-high">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex flex-col gap-1 text-center md:text-left">
          <span className="text-[16px] font-semibold text-on-surface">
            Learning Hub for Syed
          </span>
          <span className="text-[14px] text-on-surface-variant">
            SAP EWM-first warehouse management learning
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-5">
          {FOOTER_LINKS.map((link) => (
            <button
              key={link.path}
              type="button"
              onClick={() => navigate(link.path)}
              className="text-[12px] font-semibold text-on-surface-variant hover:text-primary transition-colors whitespace-nowrap"
            >
              {link.label}
            </button>
          ))}
          <a
            href="./ewm-learning-hub/"
            className="text-[12px] font-semibold text-primary hover:underline whitespace-nowrap"
          >
            EWM learning companion
          </a>
        </div>

        <div className="text-[11px] font-semibold text-on-surface-variant">
          © 2025 Learning Hub for Syed. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
