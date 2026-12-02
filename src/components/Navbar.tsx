import { useState, useRef, useEffect } from 'react';
import { Menu, X, User, Search, LogIn, Award } from 'lucide-react';
import { useLearning } from '../context/LearningContext';
import { PageRoute } from '../data/curriculumData';

const NAV_ITEMS: { path: PageRoute; label: string }[] = [
  { path: 'home', label: 'Home' },
  { path: 'learning-paths', label: 'Learning Paths' },
  { path: 'roadmap', label: 'Roadmap' },
  { path: 'sap-learning', label: 'SAP Learning' },
  { path: 'sap-ewm', label: 'SAP EWM' },
  { path: 'ai-ml', label: 'AI & ML' },
  { path: 'arabic', label: 'Arabic' },
  { path: 'german', label: 'German' },
  { path: 'all-modules', label: 'All Modules' },
  { path: 'practice', label: 'Practice' },
  { path: 'schedule', label: 'Schedule' },
  { path: 'notes', label: 'Notes' },
  { path: 'resources', label: 'Resources' },
  { path: 'progress', label: 'Progress' },
];

export function Navbar() {
  const { route, navigate, openSearchModal, openAuthPortal, userName, userEmail } = useLearning();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setProfileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  const handleNav = (path: PageRoute) => {
    navigate(path);
    setMobileOpen(false);
    setProfileMenuOpen(false);
  };

  const initials = userName
    .split(/\s+/)
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase() || 'SM';

  return (
    <header className="fixed top-0 w-full z-50 bg-inverse-surface text-inverse-on-surface shadow-[0_2px_6px_rgba(29,45,62,0.12)]">
      <div className="h-16 max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-3">
        {/* Brand Zone */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="flex items-center gap-2 shrink-0 text-left focus-visible:outline-2 focus-visible:outline-primary-fixed rounded-lg"
        >
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-container to-tertiary-container flex items-center justify-center shadow-sm shrink-0">
            <svg
              viewBox="0 0 24 24"
              className="w-5 h-5 text-on-primary"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
            >
              <path d="M12 3L4 7.5v9L12 21l8-4.5v-9L12 3z" />
              <path d="M12 12l8-4.5M12 12v9M12 12L4 7.5" />
            </svg>
          </div>
          <span className="text-[15px] font-bold tracking-tight text-on-primary whitespace-nowrap shrink-0">
            Learning Hub for Syed
          </span>
        </button>

        {/* Desktop Nav Links */}
        <nav className="hidden xl:flex items-center gap-0.5" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => {
            const isActive =
              route === item.path || (route === 'module-detail' && item.path === 'all-modules');
            return (
              <button
                key={item.path}
                type="button"
                onClick={() => handleNav(item.path)}
                aria-current={isActive ? 'page' : undefined}
                className={`px-2.5 py-2 rounded-lg text-[13px] font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-primary-container text-on-primary-container'
                    : 'text-inverse-on-surface hover:bg-primary hover:text-on-primary'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right Action Zone */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={openSearchModal}
            title="Search T-Codes & Curriculum (Cmd/Ctrl + K)"
            className="inline-flex items-center gap-1.5 px-2.5 h-9 rounded-lg bg-white/10 hover:bg-white/20 text-inverse-on-surface text-[12px] font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-primary-fixed"
          >
            <Search className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Search</span>
            <kbd className="hidden md:inline-block px-1.5 py-0.5 rounded bg-white/15 font-mono text-[10px]">
              ⌘K
            </kbd>
          </button>

          {/* Profile Menu Trigger */}
          <div className="relative" ref={profileRef}>
            <button
              type="button"
              onClick={() => setProfileMenuOpen((o) => !o)}
              title={`${userName} · Profile & Sign-In Portal`}
              className="w-9 h-9 rounded-full bg-primary hover:bg-primary-container transition-colors flex items-center justify-center text-on-primary text-[12px] font-bold shrink-0 focus-visible:outline-2 focus-visible:outline-primary-fixed"
            >
              {initials || <User className="w-4 h-4" />}
            </button>

            {profileMenuOpen && (
              <div className="absolute right-0 mt-2 w-60 rounded-xl bg-surface-container-lowest text-on-surface shadow-xl border border-outline-variant/30 py-2 z-50">
                <div className="px-3.5 py-2 border-b border-surface-container">
                  <div className="text-[13px] font-bold text-on-surface">{userName}</div>
                  <div className="text-[11px] text-on-surface-variant truncate">{userEmail}</div>
                </div>
                <button
                  type="button"
                  onClick={() => handleNav('progress')}
                  className="w-full px-3.5 py-2 text-left text-[13px] font-semibold text-on-surface hover:bg-surface-container-low flex items-center gap-2 transition-colors"
                >
                  <Award className="w-4 h-4 text-primary" />
                  <span>Progress &amp; Backup</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setProfileMenuOpen(false);
                    openAuthPortal();
                  }}
                  className="w-full px-3.5 py-2 text-left text-[13px] font-semibold text-on-surface hover:bg-surface-container-low flex items-center gap-2 transition-colors"
                >
                  <LogIn className="w-4 h-4 text-tertiary" />
                  <span>Sign-In / Switch Account</span>
                </button>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="xl:hidden w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center text-on-primary transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Dropdown Navigation */}
      {mobileOpen && (
        <div className="xl:hidden bg-inverse-surface border-t border-white/10 px-4 py-3 grid grid-cols-2 sm:grid-cols-3 gap-1.5 shadow-xl">
          {NAV_ITEMS.map((item) => {
            const isActive =
              route === item.path || (route === 'module-detail' && item.path === 'all-modules');
            return (
              <button
                key={item.path}
                type="button"
                onClick={() => handleNav(item.path)}
                className={`w-full text-left px-3.5 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                  isActive
                    ? 'bg-primary-container text-on-primary-container'
                    : 'text-inverse-on-surface hover:bg-white/10'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              openAuthPortal();
            }}
            className="w-full text-left px-3.5 py-2.5 rounded-lg text-sm font-semibold text-tertiary-fixed hover:bg-white/10 transition-colors"
          >
            Sign-In Portal
          </button>
        </div>
      )}
    </header>
  );
}

