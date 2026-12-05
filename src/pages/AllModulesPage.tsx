import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

interface Module {
  id: string;
  code: string;
  title: string;
  description: string;
  lessons: number;
  progress: number;
  category: string;
  isCoreFocus?: boolean;
  icon: string;
  iconBg: string;
}

const modules: Module[] = [
  {
    id: 'fi',
    code: 'FI',
    title: 'Financial Accounting',
    description: 'General Ledger, Accounts Payable, Accounts Receivable, and Asset Accounting fundamentals.',
    lessons: 12,
    progress: 50,
    category: 'Finance',
    icon: 'account_balance',
    iconBg: 'bg-primary-fixed text-on-primary-fixed',
  },
  {
    id: 'co',
    code: 'CO',
    title: 'Controlling',
    description: 'Cost center accounting, internal orders, profitability analysis, and product costing.',
    lessons: 10,
    progress: 30,
    category: 'Finance',
    icon: 'analytics',
    iconBg: 'bg-primary-fixed text-on-primary-fixed',
  },
  {
    id: 'mm',
    code: 'MM',
    title: 'Materials Management',
    description: 'Procure-to-pay lifecycle, vendor master data, purchasing, and inventory valuation.',
    lessons: 14,
    progress: 65,
    category: 'Logistics',
    isCoreFocus: true,
    icon: 'inventory_2',
    iconBg: 'bg-primary text-on-primary',
  },
  {
    id: 'sd',
    code: 'SD',
    title: 'Sales & Distribution',
    description: 'Order-to-cash processes, pricing procedures, delivery scheduling, and billing.',
    lessons: 13,
    progress: 45,
    category: 'Logistics',
    isCoreFocus: true,
    icon: 'local_shipping',
    iconBg: 'bg-primary text-on-primary',
  },
  {
    id: 'pp',
    code: 'PP',
    title: 'Production Planning',
    description: 'BOMs, work centers, MRP, and shop floor orders.',
    lessons: 11,
    progress: 25,
    category: 'Logistics',
    icon: 'precision_manufacturing',
    iconBg: 'bg-primary-fixed text-on-primary-fixed',
  },
  {
    id: 'ewm',
    code: 'EWM',
    title: 'Extended Warehouse Management',
    description: 'Storage bins, putaway, picking, RF queues, and advanced warehouse configuration.',
    lessons: 18,
    progress: 15,
    category: 'Warehouse',
    isCoreFocus: true,
    icon: 'warehouse',
    iconBg: 'bg-tertiary-fixed text-on-tertiary-fixed',
  },
];

export function AllModulesPage() {
  const { user, logout } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Finance', 'Logistics', 'Warehouse', 'Cross-Functional'];

  const filteredModules = modules.filter((module) => {
    const matchesCategory = selectedCategory === 'All' || module.category === selectedCategory;
    const matchesSearch =
      searchTerm === '' ||
      module.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      module.code.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="bg-surface font-body-md text-body-md text-on-surface min-h-screen">
      {/* Header */}
      <header className="fixed top-0 w-full z-50 bg-inverse-surface text-inverse-on-surface shadow-[0_2px_6px_rgba(29,45,62,0.12)]">
        <div className="h-16 max-w-7xl mx-auto px-margin flex items-center justify-between gap-space-md">
          <div className="flex items-center gap-space-sm shrink-0">
            <img alt="Learning Hub for Syed Logo" className="h-8 w-auto object-contain" src="/logo.png" />
            <div className="flex flex-col leading-none">
              <span className="font-title-md text-title-md text-on-primary">Learning Hub</span>
              <span className="font-label-sm text-label-sm text-inverse-primary">for Syed</span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-space-xs">
            <a
              className="px-space-md py-space-sm font-label-lg text-label-lg text-inverse-on-surface hover:bg-primary hover:text-on-primary rounded-lg transition-colors"
              href="/app/dashboard"
            >
              Home
            </a>
            <a
              className="px-space-md py-space-sm font-label-lg text-label-lg text-inverse-on-surface hover:bg-primary hover:text-on-primary rounded-lg transition-colors"
              href="#learning"
            >
              Learning
            </a>
            <a
              aria-current="page"
              className="px-space-md py-space-sm font-label-lg transition-colors bg-primary-container text-on-primary-container rounded-lg"
              href="#"
            >
              All Modules
            </a>
            <a
              className="px-space-md py-space-sm font-label-lg text-label-lg text-inverse-on-surface hover:bg-primary hover:text-on-primary rounded-lg transition-colors"
              href="#practice"
            >
              Practice
            </a>
            <a
              className="px-space-md py-space-sm font-label-lg text-label-lg text-inverse-on-surface hover:bg-primary hover:text-on-primary rounded-lg transition-colors"
              href="#progress"
            >
              Progress
            </a>
          </nav>

          <div className="flex items-center gap-space-md shrink-0">
            <div className="hidden sm:flex items-center gap-space-xs">
              <span className="text-label-md">{user?.displayName || user?.email?.split('@')[0] || 'User'}</span>
            </div>
            <div
              className="w-8 h-8 rounded-full bg-primary flex items-center justify-center cursor-pointer hover:bg-primary-container transition-colors"
              onClick={logout}
              title="Click to logout"
            >
              <span className="material-symbols-outlined text-on-primary text-[18px]">person</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="w-full pt-16 bg-surface min-h-screen">
        <div className="max-w-7xl mx-auto px-margin py-space-lg">
          {/* Header Section */}
          <section className="relative overflow-hidden rounded-xl bg-surface-container-low p-6 md:p-8 mb-8 shadow-sm">
            <div className="absolute -right-16 -top-16 w-64 h-64 rounded-full bg-primary/10 blur-3xl pointer-events-none"></div>
            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="flex flex-col gap-2 max-w-2xl">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed font-label-sm text-label-sm uppercase tracking-wider">
                    Curriculum Directory
                  </span>
                  <span className="text-on-surface-variant font-label-sm text-label-sm">•</span>
                  <span className="text-on-surface-variant font-label-sm text-label-sm">{modules.length} SAP ERP Modules</span>
                </div>
                <h1 className="font-headline-lg text-headline-lg text-on-surface">All SAP Modules</h1>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Explore the complete 3-month SAP & SAP EWM Level 1 curriculum. Filter by functional domain or jump directly into your Core Focus tracks.
                </p>
              </div>
              <div className="flex items-center gap-6 bg-surface-container-lowest rounded-xl p-4 shadow-sm shrink-0">
                <div className="relative w-14 h-14 flex items-center justify-center shrink-0">
                  <svg className="w-14 h-14 -rotate-90 text-primary" viewBox="0 0 56 56">
                    <circle cx="28" cy="28" fill="none" r="23" stroke="currentColor" strokeOpacity="0.15" strokeWidth="5"></circle>
                    <circle
                      cx="28"
                      cy="28"
                      fill="none"
                      r="23"
                      stroke="currentColor"
                      strokeDasharray="144.5"
                      strokeDashoffset="98.3"
                      strokeLinecap="round"
                      strokeWidth="5"
                    ></circle>
                  </svg>
                  <span className="absolute font-label-md text-label-md text-on-surface">32%</span>
                </div>
                <div className="flex flex-col">
                  <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">
                    Overall Mastery
                  </span>
                  <span className="font-title-md text-title-md text-on-surface">{modules.length * 2} / 132 Lessons</span>
                  <span className="font-label-sm text-label-sm text-primary">3 Core Focus Modules</span>
                </div>
              </div>
            </div>
          </section>

          {/* Search & Filters */}
          <section className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div className="relative w-full md:w-80 shrink-0">
              <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px]">
                search
              </span>
              <input
                className="w-full pl-11 pr-4 py-2.5 rounded-lg bg-surface-container-lowest text-on-surface placeholder:text-on-surface-variant font-body-md text-body-md shadow-sm focus:outline-none focus:bg-surface-container-lowest"
                placeholder="Search modules (e.g. EWM, FI, MM)..."
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  className={`px-4 py-2 rounded-full font-label-md text-label-md shadow-sm transition-all cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface'
                  }`}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </section>

          {/* Module Count */}
          <div className="flex items-center justify-between mb-4">
            <span className="font-label-md text-label-md text-on-surface-variant">
              Showing {filteredModules.length} of {modules.length} modules
            </span>
            <span className="font-label-sm text-label-sm text-on-surface-variant hidden sm:inline">
              Level 1 Certification Track
            </span>
          </div>

          {/* Modules Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredModules.map((module) => (
              <article
                key={module.id}
                className="flex flex-col justify-between bg-surface-container-lowest rounded-lg p-6 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 min-w-0"
              >
                <div className="flex flex-col gap-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <div className={`w-11 h-11 rounded-lg ${module.iconBg} flex items-center justify-center shrink-0`}>
                        <span className="material-symbols-outlined text-[24px]">{module.icon}</span>
                      </div>
                      <span className="px-2 py-0.5 rounded bg-surface-container text-on-surface font-label-sm text-label-sm">
                        {module.code}
                      </span>
                      {module.isCoreFocus && (
                        <span className="px-2.5 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm inline-flex items-center gap-1">
                          <span className="material-symbols-outlined text-[14px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                            star
                          </span>
                          Core Focus
                        </span>
                      )}
                    </div>
                    <div className="relative w-11 h-11 flex items-center justify-center shrink-0">
                      <svg className="w-11 h-11 -rotate-90 text-primary" viewBox="0 0 44 44">
                        <circle cx="22" cy="22" fill="none" r="18" stroke="currentColor" strokeOpacity="0.15" strokeWidth="4"></circle>
                        <circle
                          cx="22"
                          cy="22"
                          fill="none"
                          r="18"
                          stroke="currentColor"
                          strokeDasharray={`${113.1 * (module.progress / 100)} 113.1`}
                          strokeLinecap="round"
                          strokeWidth="4"
                        ></circle>
                      </svg>
                      <span className="absolute font-label-sm text-label-sm text-on-surface">{module.progress}%</span>
                    </div>
                  </div>
                  <div>
                    <h2 className="font-title-md text-title-md text-on-surface mb-1 truncate">{module.title}</h2>
                    <p className="font-body-md text-body-md text-on-surface-variant line-clamp-2">{module.description}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between pt-5 mt-5">
                  <div className="flex items-center gap-1.5 text-on-surface-variant">
                    <span className="material-symbols-outlined text-[18px]">menu_book</span>
                    <span className="font-label-md text-label-md">{module.lessons} Lessons</span>
                  </div>
                  <a className="inline-flex items-center gap-1 font-label-lg text-label-lg text-primary hover:text-primary-container transition-colors" href="#learning">
                    <span>Open</span>
                    <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
