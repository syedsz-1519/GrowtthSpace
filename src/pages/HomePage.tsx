import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

export function HomePage() {
  const { user, logout } = useAuth();
  const [checkedItems, setCheckedItems] = useState<boolean[]>([false, false, false, false]);

  const completedCount = checkedItems.filter(Boolean).length;

  const toggleChecklistItem = (index: number) => {
    const newCheckedItems = [...checkedItems];
    newCheckedItems[index] = !newCheckedItems[index];
    setCheckedItems(newCheckedItems);
  };

  return (
    <div className="bg-surface font-body-md text-body-md text-on-surface min-h-screen">
      {/* Fixed Header */}
      <header className="fixed top-0 w-full z-50 bg-inverse-surface text-inverse-on-surface shadow-[0_2px_6px_rgba(29,45,62,0.12)]">
        <div className="h-16 max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-2 shrink-0">
            <img alt="Logo" className="h-8 w-auto" src="/logo.png" />
            <div className="flex flex-col leading-tight">
              <span className="font-title-md text-title-md text-on-primary">Learning Hub</span>
              <span className="font-label-sm text-label-sm text-inverse-primary">for Syed</span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-1">
            <a href="/app/dashboard" className="px-4 py-2 font-label-lg text-label-lg bg-primary-container text-on-primary-container rounded-lg">Home</a>
            <a href="#" className="px-4 py-2 font-label-lg text-label-lg text-inverse-on-surface hover:bg-primary hover:text-on-primary rounded-lg transition-colors">Learning</a>
            <a href="/app/all-modules" className="px-4 py-2 font-label-lg text-label-lg text-inverse-on-surface hover:bg-primary hover:text-on-primary rounded-lg transition-colors">Modules</a>
            <a href="/app/practice" className="px-4 py-2 font-label-lg text-label-lg text-inverse-on-surface hover:bg-primary hover:text-on-primary rounded-lg transition-colors">Practice</a>
            <a href="/app/progress" className="px-4 py-2 font-label-lg text-label-lg text-inverse-on-surface hover:bg-primary hover:text-on-primary rounded-lg transition-colors">Progress</a>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <span className="text-label-md hidden sm:block">{user?.displayName?.split(' ')[0] || 'User'}</span>
            <button onClick={logout} className="w-8 h-8 rounded-full bg-primary flex items-center justify-center hover:bg-primary-container transition-colors">
              <span className="material-symbols-outlined text-on-primary text-[18px]">person</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="w-full pt-16 bg-surface">
        <div className="max-w-7xl mx-auto px-6 py-8 space-y-8">

          {/* HERO BANNER */}
          <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary-container via-primary to-primary-fixed-variant text-on-primary p-8 md:p-12 shadow-lg">
            <div className="absolute -right-20 -top-20 w-80 h-80 rounded-full bg-on-primary/10 blur-3xl pointer-events-none"></div>
            <div className="absolute right-20 -bottom-20 w-64 h-64 rounded-full bg-tertiary-fixed/20 blur-3xl pointer-events-none"></div>
            
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-7 gap-8 items-center">
              <div className="lg:col-span-5 flex flex-col gap-6">
                <div className="inline-flex items-center gap-2 self-start px-3 py-1.5 rounded-full bg-on-primary/15 backdrop-blur-sm w-fit">
                  <span className="w-2 h-2 rounded-full bg-tertiary-fixed"></span>
                  <span className="font-label-md text-label-md">Welcome back, {user?.displayName?.split(' ')[0] || 'Syed'} • Week 3 of 12</span>
                </div>

                <h1 className="font-display-lg text-display-lg text-on-primary leading-tight">Master SAP & SAP EWM in 3 Months</h1>

                <p className="font-body-lg text-body-lg text-primary-fixed max-w-xl">Your structured 90-day enterprise learning roadmap. Build foundations in SAP S/4HANA, core logistics, and Extended Warehouse Management.</p>

                <div className="flex flex-wrap items-center gap-4 pt-4">
                  <a href="#resume" className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-surface-container-lowest text-primary font-label-lg shadow-sm hover:bg-surface-container-low transition-all">
                    <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>play_arrow</span>
                    Start Learning
                  </a>
                  <a href="#roadmap" className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-on-primary/15 text-on-primary font-label-lg hover:bg-on-primary/25 transition-all">
                    <span className="material-symbols-outlined text-[20px]">calendar_month</span>
                    View Roadmap
                  </a>
                </div>
              </div>

              <div className="lg:col-span-2 bg-surface-container-lowest text-on-surface rounded-xl p-6 shadow-xl">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <span className="text-label-sm text-on-surface-variant uppercase tracking-wider">Overall Progress</span>
                    <span className="text-headline-sm text-on-surface block mt-1">3-Month Curriculum</span>
                  </div>
                  <div className="w-14 h-14 rounded-full bg-primary-fixed flex items-center justify-center text-primary">
                    <span className="font-title-md">31%</span>
                  </div>
                </div>
                <div className="w-full h-3 rounded-full bg-surface-container overflow-hidden mb-4">
                  <div className="h-full bg-primary-container rounded-full" style={{ width: '31%' }}></div>
                </div>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="bg-surface-container-low p-3 rounded-lg">
                    <span className="text-label-sm text-on-surface-variant block">Lessons Done</span>
                    <span className="font-title-md text-on-surface">16 / 52</span>
                  </div>
                  <div className="bg-surface-container-low p-3 rounded-lg">
                    <span className="text-label-sm text-on-surface-variant block">Current Streak</span>
                    <span className="font-title-md text-primary">9 Days</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* STATS GRID */}
          <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-surface-container-lowest p-4 rounded-xl shadow-sm flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary-fixed flex items-center justify-center text-primary shrink-0">
                <span className="material-symbols-outlined text-[20px]">speed</span>
              </div>
              <div className="min-w-0">
                <span className="text-headline-sm text-on-surface block">90 Days</span>
                <span className="text-label-md text-on-surface-variant truncate">Fast-Track</span>
              </div>
            </div>

            <div className="bg-surface-container-lowest p-4 rounded-xl shadow-sm flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-tertiary-fixed flex items-center justify-center text-tertiary shrink-0">
                <span className="material-symbols-outlined text-[20px]">calendar_today</span>
              </div>
              <div className="min-w-0">
                <span className="text-headline-sm text-on-surface block">12 Weeks</span>
                <span className="text-label-md text-on-surface-variant truncate">Structured Plan</span>
              </div>
            </div>

            <div className="bg-surface-container-lowest p-4 rounded-xl shadow-sm flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-secondary-fixed flex items-center justify-center text-secondary shrink-0">
                <span className="material-symbols-outlined text-[20px]">apps</span>
              </div>
              <div className="min-w-0">
                <span className="text-headline-sm text-on-surface block">20+ Modules</span>
                <span className="text-label-md text-on-surface-variant truncate">Core & EWM</span>
              </div>
            </div>

            <div className="bg-surface-container-lowest p-4 rounded-xl shadow-sm flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-surface-container-high flex items-center justify-center text-primary shrink-0">
                <span className="material-symbols-outlined text-[20px]">quiz</span>
              </div>
              <div className="min-w-0">
                <span className="text-headline-sm text-on-surface block">100+ Questions</span>
                <span className="text-label-md text-on-surface-variant truncate">Exam Prep</span>
              </div>
            </div>
          </section>

          {/* THREE MONTH PHASES */}
          <section>
            <div className="mb-6">
              <span className="text-label-sm text-primary uppercase tracking-wider">Curriculum Phases</span>
              <h2 className="text-headline-lg text-on-surface mt-2">Your 3-Month Journey</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Month 1 */}
              <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div>
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed-variant text-label-md mb-2">In Progress</span>
                    <h3 className="text-headline-sm text-on-surface">Month 1: SAP Foundations</h3>
                    <p className="text-body-md text-on-surface-variant mt-2 text-sm">S/4HANA architecture, Fiori, navigation, org units.</p>
                  </div>
                  <div className="relative w-16 h-16 shrink-0 flex items-center justify-center">
                    <svg className="w-16 h-16 -rotate-90" viewBox="0 0 64 64">
                      <circle cx="32" cy="32" fill="none" r="26" stroke="currentColor" strokeOpacity="0.15" strokeWidth="6" className="text-surface-container"></circle>
                      <circle cx="32" cy="32" fill="none" r="26" stroke="currentColor" strokeDasharray="163.36" strokeDashoffset="45.74" strokeLinecap="round" strokeWidth="6" className="text-primary-container"></circle>
                    </svg>
                    <span className="absolute text-label-md text-on-surface">72%</span>
                  </div>
                </div>
                <div className="bg-surface-container-low p-3 rounded-lg flex items-center justify-between">
                  <span className="text-label-md text-on-surface-variant">Weeks 1 – 4</span>
                  <span className="text-label-lg text-primary font-semibold">13 / 18</span>
                </div>
              </div>

              {/* Month 2 */}
              <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div>
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed text-label-md mb-2">In Progress</span>
                    <h3 className="text-headline-sm text-on-surface">Month 2: Warehouse Fundamentals</h3>
                    <p className="text-body-md text-on-surface-variant mt-2 text-sm">MM, SD, PP, logistics integration, inventory.</p>
                  </div>
                  <div className="relative w-16 h-16 shrink-0 flex items-center justify-center">
                    <svg className="w-16 h-16 -rotate-90" viewBox="0 0 64 64">
                      <circle cx="32" cy="32" fill="none" r="26" stroke="currentColor" strokeOpacity="0.15" strokeWidth="6" className="text-surface-container"></circle>
                      <circle cx="32" cy="32" fill="none" r="26" stroke="currentColor" strokeDasharray="163.36" strokeDashoffset="130.69" strokeLinecap="round" strokeWidth="6" className="text-primary-container"></circle>
                    </svg>
                    <span className="absolute text-label-md text-on-surface">20%</span>
                  </div>
                </div>
                <div className="bg-surface-container-low p-3 rounded-lg flex items-center justify-between">
                  <span className="text-label-md text-on-surface-variant">Weeks 5 – 8</span>
                  <span className="text-label-lg text-primary font-semibold">3 / 15</span>
                </div>
              </div>

              {/* Month 3 */}
              <div className="bg-surface-container-low p-6 rounded-xl shadow-sm">
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div>
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-surface-container-high text-on-surface-variant text-label-md mb-2">
                      <span className="material-symbols-outlined text-[14px]">lock</span>
                      Upcoming
                    </span>
                    <h3 className="text-headline-sm text-on-surface">Month 3: EWM Level 1 + Exams</h3>
                    <p className="text-body-md text-on-surface-variant mt-2 text-sm">Outbound, RF framework, picking, cert prep.</p>
                  </div>
                </div>
                <div className="bg-surface-container p-3 rounded-lg flex items-center justify-between">
                  <span className="text-label-md text-on-surface-variant">Weeks 9 – 12</span>
                  <span className="text-label-lg text-on-surface-variant font-semibold">0 / 19</span>
                </div>
              </div>
            </div>
          </section>

          {/* QUICK RESUME + CHECKLIST + MODULES */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* LEFT: Quick Resume + Checklist (5 cols) */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              {/* Quick Resume */}
              <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-label-sm text-primary uppercase tracking-wider">Quick Resume</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed-variant text-label-md">Lesson 14</span>
                </div>
                <h3 className="text-headline-sm text-on-surface mb-1">SAP Organizational Structure & Company Codes</h3>
                <p className="text-body-md text-on-surface-variant mb-4">Module: SAP Foundations • 18 mins remaining</p>
                <div className="w-full h-2 bg-surface-container rounded-full overflow-hidden mb-4">
                  <div className="h-full bg-primary-container rounded-full" style={{ width: '65%' }}></div>
                </div>
                <button className="w-full py-2.5 px-4 rounded-lg bg-primary-container text-on-primary-container font-label-lg hover:bg-primary transition-colors flex items-center justify-center gap-2">
                  <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>play_circle</span>
                  Continue Lesson
                </button>
              </div>

              {/* Checklist */}
              <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <span className="text-label-sm text-tertiary uppercase tracking-wider block">Today's Focus</span>
                    <h3 className="text-headline-sm text-on-surface">Today's Study Plan</h3>
                  </div>
                  <span className="text-label-md text-primary bg-primary-fixed px-2.5 py-1 rounded-full">{completedCount} / 4 Done</span>
                </div>
                <div className="flex flex-col gap-2">
                  {[
                    'Review SAP Fiori Launchpad tiles & personalization',
                    'Complete Lesson 14: Company Code & Plant mapping',
                    'Practice 15 T-Code flashcards (MM03, ME21N, VA01)',
                    'Log 30-minute study summary notes',
                  ].map((task, idx) => (
                    <label key={idx} className="flex items-center gap-3 p-2.5 rounded-lg bg-surface-container-low hover:bg-surface-container cursor-pointer transition-colors">
                      <input type="checkbox" checked={checkedItems[idx]} onChange={() => toggleChecklistItem(idx)} className="w-4 h-4 accent-primary rounded cursor-pointer" />
                      <span className={`text-body-md ${checkedItems[idx] ? 'text-on-surface-variant line-through' : 'text-on-surface'}`}>{task}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            {/* RIGHT: Featured Modules (7 cols) */}
            <div className="lg:col-span-7">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <span className="text-label-sm text-primary uppercase tracking-wider">Core Curriculum</span>
                  <h2 className="text-headline-md text-on-surface">Featured SAP Modules</h2>
                </div>
                <a href="/app/all-modules" className="text-label-lg text-primary hover:underline">View All 12 →</a>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {[
                  { icon: 'account_balance', iconBg: 'bg-primary-fixed', iconColor: 'text-primary', title: 'SAP FI (Financials)', desc: 'General Ledger, AP/AR, Asset Accounting', status: 'In Progress', progress: 80 },
                  { icon: 'inventory_2', iconBg: 'bg-secondary-fixed', iconColor: 'text-secondary', title: 'SAP MM (Materials)', desc: 'Procurement, material master, inventory', status: 'Started', progress: 35 },
                  { icon: 'local_shipping', iconBg: 'bg-secondary-fixed', iconColor: 'text-secondary', title: 'SAP SD (Sales)', desc: 'Order-to-Cash, pricing, logistics', status: 'Upcoming', progress: 10 },
                  { icon: 'precision_manufacturing', iconBg: 'bg-secondary-fixed', iconColor: 'text-secondary', title: 'SAP PP (Production)', desc: 'BOMs, work centers, MRP, orders', status: 'Upcoming', progress: 0 },
                  { icon: 'warehouse', iconBg: 'bg-tertiary-fixed', iconColor: 'text-tertiary', title: 'SAP EWM (Warehouse)', desc: 'Storage bins, putaway, picking, RF', status: 'EWM Level 1', progress: 15 },
                  { icon: 'database', iconBg: 'bg-primary-fixed', iconColor: 'text-primary', title: 'SAP Basis (Architecture)', desc: 'System admin, authorizations, NetWeaver', status: 'Enrolled', progress: 45 },
                ].map((mod, i) => (
                  <div key={i} className="bg-surface-container-lowest p-5 rounded-xl shadow-sm hover:shadow-md transition-shadow flex flex-col gap-4">
                    <div className="flex items-start justify-between">
                      <div className={`w-10 h-10 rounded-lg ${mod.iconBg} flex items-center justify-center ${mod.iconColor} shrink-0`}>
                        <span className="material-symbols-outlined text-[20px]">{mod.icon}</span>
                      </div>
                      <span className={`text-label-sm px-2.5 py-0.5 rounded-full ${mod.status === 'In Progress' ? 'bg-primary-fixed text-on-primary-fixed-variant' : mod.status === 'Started' ? 'bg-secondary-fixed text-on-secondary-fixed' : 'bg-surface-container text-on-surface-variant'}`}>
                        {mod.status}
                      </span>
                    </div>
                    <div>
                      <h4 className="text-title-md text-on-surface mb-1">{mod.title}</h4>
                      <p className="text-body-md text-on-surface-variant text-sm">{mod.desc}</p>
                    </div>
                    <div className="w-full h-1.5 bg-surface-container rounded-full overflow-hidden">
                      <div className="h-full bg-primary-container rounded-full" style={{ width: `${mod.progress}%` }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

        </div>
      </main>
    </div>
  );
}
