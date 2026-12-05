import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';

export function HomePage() {
  const { user, logout } = useAuth();
  const [checkedItems, setCheckedItems] = useState<boolean[]>([false, false, false, false]);

  // Update checklist counter when items change
  const completedCount = checkedItems.filter(Boolean).length;
  const totalCount = checkedItems.length;

  const toggleChecklistItem = (index: number) => {
    const newCheckedItems = [...checkedItems];
    newCheckedItems[index] = !newCheckedItems[index];
    setCheckedItems(newCheckedItems);
  };

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  return (
    <div className="bg-surface font-body-md text-body-md text-on-surface min-h-screen">
      {/* Header */}
      <header className="fixed top-0 w-full z-50 bg-inverse-surface text-inverse-on-surface shadow-[0_2px_6px_rgba(29,45,62,0.12)]">
        <div className="h-16 max-w-7xl mx-auto px-margin flex items-center justify-between gap-space-md">
          {/* Logo & Brand */}
          <div className="flex items-center gap-space-sm shrink-0">
            <img
              alt="Learning Hub for Syed Logo"
              className="h-8 w-auto object-contain"
              src="/logo.png"
            />
            <div className="flex flex-col leading-none">
              <span className="font-title-md text-title-md text-on-primary">Learning Hub</span>
              <span className="font-label-sm text-label-sm text-inverse-primary">for Syed</span>
            </div>
          </div>

          {/* Navigation - Hidden on mobile */}
          <nav
            className="hidden md:flex items-center gap-space-xs"
            data-active-classes="bg-primary-container text-on-primary-container rounded-lg"
          >
            <a
              aria-current="page"
              className="px-space-md py-space-sm font-label-lg transition-colors bg-primary-container text-on-primary-container rounded-lg"
              data-path="home"
              href="#home"
            >
              Home
            </a>
            <a
              className="px-space-md py-space-sm font-label-lg text-label-lg text-inverse-on-surface hover:bg-primary hover:text-on-primary rounded-lg transition-colors"
              data-path="sap-learning"
              href="#learning"
            >
              SAP Learning
            </a>
            <a
              className="px-space-md py-space-sm font-label-lg text-label-lg text-inverse-on-surface hover:bg-primary hover:text-on-primary rounded-lg transition-colors"
              data-path="practice"
              href="#practice"
            >
              Practice
            </a>
            <a
              className="px-space-md py-space-sm font-label-lg text-label-lg text-inverse-on-surface hover:bg-primary hover:text-on-primary rounded-lg transition-colors"
              data-path="progress"
              href="#progress"
            >
              Progress
            </a>
          </nav>

          {/* Profile & Logout */}
          <div className="flex items-center gap-space-md shrink-0">
            <div className="hidden sm:flex items-center gap-space-xs">
              <span className="text-label-md">{user?.displayName || user?.email?.split('@')[0] || 'User'}</span>
            </div>
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center cursor-pointer hover:bg-primary-container transition-colors" onClick={handleLogout} title="Click to logout">
              <span className="material-symbols-outlined text-on-primary text-[18px]">person</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="w-full pt-16 bg-surface min-h-screen">
        <div className="max-w-7xl mx-auto px-margin py-space-lg">
          <div className="flex flex-col w-full">
            {/* 1. Hero Banner */}
            <section className="relative overflow-hidden rounded-xl bg-gradient-to-br from-primary-container via-primary to-on-primary-fixed-variant text-on-primary p-space-lg md:p-space-xl shadow-md">
              {/* Background Blobs */}
              <div className="absolute -right-16 -top-16 w-72 h-72 rounded-full bg-on-primary/10 blur-2xl pointer-events-none"></div>
              <div className="absolute right-24 -bottom-20 w-56 h-56 rounded-full bg-tertiary-fixed/15 blur-2xl pointer-events-none"></div>

              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-center">
                {/* Left Content */}
                <div className="lg:col-span-8 flex flex-col gap-space-md">
                  <div className="inline-flex items-center gap-space-sm self-start px-3 py-1 rounded-full bg-on-primary/15 backdrop-blur-sm">
                    <span className="w-2 h-2 rounded-full bg-tertiary-fixed"></span>
                    <span className="font-label-md text-label-md text-on-primary">
                      Welcome back, {user?.displayName?.split(' ')[0] || 'Syed'} • Week 3 of 12
                    </span>
                  </div>

                  <h1 className="font-display-lg text-display-lg text-on-primary max-w-2xl">
                    Master SAP &amp; SAP EWM in 3 Months
                  </h1>

                  <p className="font-body-lg text-body-lg text-primary-fixed max-w-xl">
                    Your structured 90-day enterprise learning roadmap. Build rock-solid foundations in SAP S/4HANA navigation, core logistics, and Extended Warehouse Management.
                  </p>

                  <div className="flex flex-wrap items-center gap-space-md pt-space-xs">
                    <a
                      className="inline-flex items-center gap-space-sm px-5 py-3 rounded-lg bg-surface-container-lowest text-primary font-label-lg text-label-lg shadow-sm hover:bg-surface-container-low transition-colors"
                      href="#quick-resume"
                    >
                      <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                        play_arrow
                      </span>
                      <span>Start Learning</span>
                    </a>
                    <a
                      className="inline-flex items-center gap-space-sm px-5 py-3 rounded-lg bg-on-primary/15 text-on-primary font-label-lg text-label-lg hover:bg-on-primary/25 transition-colors"
                      href="#roadmap-timeline"
                    >
                      <span className="material-symbols-outlined text-[20px]">calendar_month</span>
                      <span>View Roadmap</span>
                    </a>
                  </div>
                </div>

                {/* Progress Card */}
                <div className="lg:col-span-4">
                  <div className="rounded-xl bg-surface-container-lowest text-on-surface p-space-lg shadow-lg flex flex-col gap-space-md">
                    <div className="flex items-center justify-between">
                      <div className="flex flex-col">
                        <span className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant">
                          Overall Progress
                        </span>
                        <span className="font-headline-sm text-headline-sm text-on-surface">
                          3-Month Curriculum
                        </span>
                      </div>
                      <div className="w-12 h-12 rounded-full bg-primary-fixed flex items-center justify-center text-primary">
                        <span className="font-title-md text-title-md">31%</span>
                      </div>
                    </div>

                    <div className="w-full h-2.5 rounded-full bg-surface-container overflow-hidden">
                      <div
                        className="h-full rounded-full bg-primary-container transition-all duration-500"
                        style={{ width: '31%' }}
                      ></div>
                    </div>

                    <div className="grid grid-cols-2 gap-space-sm pt-space-xs">
                      <div className="rounded-lg bg-surface-container-low p-space-sm">
                        <span className="block font-label-sm text-label-sm text-on-surface-variant">
                          Lessons Done
                        </span>
                        <span className="font-title-md text-title-md text-on-surface">16 / 52</span>
                      </div>
                      <div className="rounded-lg bg-surface-container-low p-space-sm">
                        <span className="block font-label-sm text-label-sm text-on-surface-variant">
                          Current Streak
                        </span>
                        <span className="font-title-md text-title-md text-primary">9 Days</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* 2. Stats Strip */}
            <section className="mt-space-lg grid grid-cols-2 lg:grid-cols-4 gap-gutter">
              <div className="rounded-lg bg-surface-container-lowest p-space-md shadow-sm flex items-center gap-space-md">
                <div className="w-11 h-11 rounded-lg bg-primary-fixed flex items-center justify-center text-primary shrink-0">
                  <span className="material-symbols-outlined">speed</span>
                </div>
                <div className="min-w-0">
                  <span className="block font-headline-sm text-headline-sm text-on-surface">90 Days</span>
                  <span className="block font-label-md text-label-md text-on-surface-variant truncate">
                    Fast-Track
                  </span>
                </div>
              </div>

              <div className="rounded-lg bg-surface-container-lowest p-space-md shadow-sm flex items-center gap-space-md">
                <div className="w-11 h-11 rounded-lg bg-tertiary-fixed flex items-center justify-center text-tertiary shrink-0">
                  <span className="material-symbols-outlined">calendar_today</span>
                </div>
                <div className="min-w-0">
                  <span className="block font-headline-sm text-headline-sm text-on-surface">12 Weeks</span>
                  <span className="block font-label-md text-label-md text-on-surface-variant truncate">
                    Structured Plan
                  </span>
                </div>
              </div>

              <div className="rounded-lg bg-surface-container-lowest p-space-md shadow-sm flex items-center gap-space-md">
                <div className="w-11 h-11 rounded-lg bg-secondary-fixed flex items-center justify-center text-secondary shrink-0">
                  <span className="material-symbols-outlined">apps</span>
                </div>
                <div className="min-w-0">
                  <span className="block font-headline-sm text-headline-sm text-on-surface">20+ Modules</span>
                  <span className="block font-label-md text-label-md text-on-surface-variant truncate">
                    Core &amp; EWM Tracks
                  </span>
                </div>
              </div>

              <div className="rounded-lg bg-surface-container-lowest p-space-md shadow-sm flex items-center gap-space-md">
                <div className="w-11 h-11 rounded-lg bg-surface-container-high flex items-center justify-center text-primary shrink-0">
                  <span className="material-symbols-outlined">quiz</span>
                </div>
                <div className="min-w-0">
                  <span className="block font-headline-sm text-headline-sm text-on-surface">100+ Questions</span>
                  <span className="block font-label-md text-label-md text-on-surface-variant truncate">
                    Level 1 Exam Prep
                  </span>
                </div>
              </div>
            </section>

            {/* 3. Your 3-Month Journey */}
            <section className="mt-space-xl flex flex-col gap-space-md">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-sm">
                <div>
                  <span className="font-label-sm text-label-sm uppercase tracking-wider text-primary">
                    Curriculum Phases
                  </span>
                  <h2 className="font-headline-lg text-headline-lg text-on-surface">Your 3-Month Journey</h2>
                </div>
                <span className="font-body-md text-body-md text-on-surface-variant">
                  Sequential mastery from SAP GUI basics to EWM Level 1
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
                {/* Phase Cards */}
                {[
                  {
                    status: 'In Progress',
                    statusBg: 'bg-primary-fixed',
                    statusText: 'text-on-primary-fixed-variant',
                    title: 'Month 1: SAP Foundations',
                    description: 'S/4HANA architecture, Fiori Launchpad, navigation, and core organizational units.',
                    weeks: 'Weeks 1 – 4',
                    lessons: '13 / 18 Lessons',
                    progress: 72,
                  },
                  {
                    status: 'In Progress',
                    statusBg: 'bg-secondary-fixed',
                    statusText: 'text-on-secondary-fixed',
                    title: 'Month 2: Warehouse Fundamentals',
                    description:
                      'Core logistics integration (MM, SD, PP) and standard warehouse inventory control.',
                    weeks: 'Weeks 5 – 8',
                    lessons: '3 / 15 Lessons',
                    progress: 20,
                  },
                  {
                    status: 'Upcoming',
                    statusBg: 'bg-surface-container-high',
                    statusText: 'text-on-surface-variant',
                    title: 'Month 3: EWM Level 1 + Exams',
                    description:
                      'Extended Warehouse Management, RF framework, picking, and certification test prep.',
                    weeks: 'Weeks 9 – 12',
                    lessons: '0 / 19 Lessons',
                    progress: 0,
                    isLocked: true,
                  },
                ].map((phase, idx) => (
                  <div
                    key={idx}
                    className={`rounded-lg p-space-lg shadow-sm flex flex-col justify-between gap-space-lg ${
                      phase.isLocked ? 'bg-surface-container-low' : 'bg-surface-container-lowest hover:shadow-md transition-shadow'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-space-md">
                      <div className="flex flex-col gap-space-xs">
                        <span
                          className={`inline-flex ${phase.isLocked ? 'items-center gap-1' : ''} self-start px-2.5 py-0.5 rounded-full ${phase.statusBg} ${phase.statusText} font-label-md text-label-md`}
                        >
                          {phase.isLocked && (
                            <span className="material-symbols-outlined text-[14px]">lock</span>
                          )}
                          <span>{phase.status}</span>
                        </span>
                        <h3 className="font-headline-sm text-headline-sm text-on-surface mt-space-xs">
                          {phase.title}
                        </h3>
                        <p className="font-body-md text-body-md text-on-surface-variant">
                          {phase.description}
                        </p>
                      </div>

                      {!phase.isLocked && (
                        <div className="relative w-16 h-16 shrink-0 flex items-center justify-center">
                          <svg className="w-16 h-16 -rotate-90" viewBox="0 0 64 64">
                            <circle
                              className="stroke-surface-container"
                              cx="32"
                              cy="32"
                              fill="none"
                              strokeWidth="6"
                            />
                            <circle
                              className="stroke-primary-container"
                              cx="32"
                              cy="32"
                              fill="none"
                              r="26"
                              strokeDasharray={`${163.36 * (phase.progress / 100)} 163.36`}
                              strokeLinecap="round"
                              strokeWidth="6"
                            />
                          </svg>
                          <span className="absolute font-title-md text-title-md text-on-surface">
                            {phase.progress}%
                          </span>
                        </div>
                      )}
                    </div>

                    <div className={`flex items-center justify-between pt-space-sm rounded-lg px-space-md py-space-sm ${
                      phase.isLocked ? 'bg-surface-container text-on-surface-variant' : 'bg-surface-container-low'
                    }`}>
                      <span className="font-label-md text-label-md">{phase.weeks}</span>
                      <span className={`font-label-lg text-label-lg ${
                        phase.isLocked ? 'text-on-surface-variant' : 'text-primary'
                      }`}>
                        {phase.lessons}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 4. Quick Resume & Daily Checklist + Featured Modules */}
            <section className="mt-space-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start" id="quick-resume">
              {/* Left Side: Quick Resume & Checklist */}
              <div className="lg:col-span-5 flex flex-col gap-gutter">
                {/* Quick Resume */}
                <div className="rounded-lg bg-surface-container-lowest p-space-lg shadow-sm flex flex-col gap-space-md">
                  <div className="flex items-center justify-between">
                    <span className="font-label-sm text-label-sm uppercase tracking-wider text-primary">
                      Quick Resume
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed-variant font-label-md text-label-md">
                      Lesson 14
                    </span>
                  </div>
                  <div>
                    <h3 className="font-headline-sm text-headline-sm text-on-surface">
                      SAP Organizational Structure &amp; Company Codes
                    </h3>
                    <p className="font-body-md text-body-md text-on-surface-variant mt-space-xs">
                      Module: SAP Foundations • 18 mins remaining
                    </p>
                  </div>
                  <div className="w-full h-2 rounded-full bg-surface-container overflow-hidden">
                    <div
                      className="h-full rounded-full bg-primary-container"
                      style={{ width: '65%' }}
                    ></div>
                  </div>
                  <button
                    className="w-full py-2.5 px-space-md rounded-lg bg-primary-container text-on-primary-container font-label-lg text-label-lg hover:bg-primary transition-colors flex items-center justify-center gap-space-sm"
                    type="button"
                  >
                    <span
                      className="material-symbols-outlined text-[20px]"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      play_circle
                    </span>
                    <span>Continue Lesson</span>
                  </button>
                </div>

                {/* Daily Checklist */}
                <div className="rounded-lg bg-surface-container-lowest p-space-lg shadow-sm flex flex-col gap-space-md">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="font-label-sm text-label-sm uppercase tracking-wider text-tertiary">
                        Today's Focus
                      </span>
                      <h3 className="font-headline-sm text-headline-sm text-on-surface">Today's Study Plan</h3>
                    </div>
                    <span className="font-label-md text-label-md text-primary bg-primary-fixed px-2.5 py-1 rounded-full">
                      {completedCount} / {totalCount} Done
                    </span>
                  </div>

                  <div className="flex flex-col gap-space-sm">
                    {[
                      'Review SAP Fiori Launchpad tiles & personalization',
                      'Complete Lesson 14: Company Code & Plant mapping',
                      'Practice 15 T-Code flashcards (MM03, ME21N, VA01)',
                      'Log 30-minute study summary notes',
                    ].map((task, idx) => (
                      <label
                        key={idx}
                        className="flex items-center gap-space-md p-space-sm rounded-lg bg-surface-container-low cursor-pointer hover:bg-surface-container transition-colors"
                      >
                        <input
                          checked={checkedItems[idx]}
                          className="w-4 h-4 accent-primary rounded cursor-pointer"
                          type="checkbox"
                          onChange={() => toggleChecklistItem(idx)}
                        />
                        <span
                          className={`font-body-md text-body-md ${
                            checkedItems[idx]
                              ? 'text-on-surface-variant line-through'
                              : 'text-on-surface'
                          }`}
                        >
                          {task}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Side: Featured Modules */}
              <div className="lg:col-span-7 flex flex-col gap-space-md">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="font-label-sm text-label-sm uppercase tracking-wider text-primary">
                      Core Curriculum
                    </span>
                    <h2 className="font-headline-md text-headline-md text-on-surface">Featured SAP Modules</h2>
                  </div>
                  <a
                    className="font-label-lg text-label-lg text-primary hover:underline"
                    data-path="all-modules"
                    href="#modules"
                  >
                    View All 12 →
                  </a>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter">
                  {[
                    {
                      icon: 'account_balance',
                      iconBg: 'bg-primary-fixed',
                      iconColor: 'text-primary',
                      title: 'SAP FI (Financials)',
                      description: 'General Ledger, AP/AR, and Asset Accounting.',
                      status: 'In Progress',
                      statusBg: 'bg-primary-fixed',
                      statusText: 'text-on-primary-fixed-variant',
                      progress: 80,
                      progressColor: 'bg-primary-container',
                    },
                    {
                      icon: 'inventory_2',
                      iconBg: 'bg-secondary-fixed',
                      iconColor: 'text-secondary',
                      title: 'SAP MM (Materials)',
                      description: 'Procurement, material master, and inventory.',
                      status: 'Started',
                      statusBg: 'bg-secondary-fixed',
                      statusText: 'text-on-secondary-fixed',
                      progress: 35,
                      progressColor: 'bg-secondary',
                    },
                    {
                      icon: 'local_shipping',
                      iconBg: 'bg-secondary-fixed',
                      iconColor: 'text-secondary',
                      title: 'SAP SD (Sales & Dist)',
                      description: 'Order-to-Cash cycle, pricing, and outbound logistics.',
                      status: 'Upcoming',
                      statusBg: 'bg-surface-container-high',
                      statusText: 'text-on-surface-variant',
                      progress: 10,
                      progressColor: 'bg-primary-container',
                    },
                    {
                      icon: 'precision_manufacturing',
                      iconBg: 'bg-secondary-fixed',
                      iconColor: 'text-secondary',
                      title: 'SAP PP (Production)',
                      description: 'BOMs, work centers, MRP, and shop floor orders.',
                      status: 'Upcoming',
                      statusBg: 'bg-surface-container-high',
                      statusText: 'text-on-surface-variant',
                      progress: 0,
                      progressColor: 'bg-primary-container',
                    },
                    {
                      icon: 'warehouse',
                      iconBg: 'bg-tertiary-fixed',
                      iconColor: 'text-tertiary',
                      title: 'SAP EWM (Warehouse)',
                      description: 'Storage bins, putaway, picking, and RF queues.',
                      status: 'EWM Level 1',
                      statusBg: 'bg-tertiary-fixed',
                      statusText: 'text-on-tertiary-fixed',
                      progress: 15,
                      progressColor: 'bg-tertiary-container',
                    },
                    {
                      icon: 'database',
                      iconBg: 'bg-primary-fixed',
                      iconColor: 'text-primary',
                      title: 'SAP Basis (Architecture)',
                      description: 'System administration, authorizations, and NetWeaver.',
                      status: 'Enrolled',
                      statusBg: 'bg-surface-container-high',
                      statusText: 'text-on-surface-variant',
                      progress: 45,
                      progressColor: 'bg-primary-container',
                    },
                  ].map((module, idx) => (
                    <div
                      key={idx}
                      className="rounded-lg bg-surface-container-lowest p-space-lg shadow-sm hover:shadow-md transition-shadow flex flex-col gap-space-md"
                    >
                      <div className="flex items-center justify-between">
                        <div className={`w-10 h-10 rounded-lg ${module.iconBg} flex items-center justify-center ${module.iconColor}`}>
                          <span className="material-symbols-outlined">{module.icon}</span>
                        </div>
                        <span className={`px-2.5 py-0.5 rounded-full ${module.statusBg} ${module.statusText} font-label-md text-label-md`}>
                          {module.status}
                        </span>
                      </div>

                      <div>
                        <div className="flex items-center justify-between">
                          <h3 className="font-title-md text-title-md text-on-surface">{module.title}</h3>
                          <span className={`font-label-sm text-label-sm ${
                            module.statusBg.includes('surface-container-high')
                              ? 'text-on-surface-variant'
                              : module.statusBg.includes('tertiary')
                              ? 'text-tertiary'
                              : module.statusBg.includes('secondary')
                              ? 'text-secondary'
                              : 'text-primary'
                          }`}>
                            {module.progress}%
                          </span>
                        </div>
                        <p className="font-body-md text-body-md text-on-surface-variant mt-space-xs">
                          {module.description}
                        </p>
                      </div>

                      <div className="w-full h-1.5 rounded-full bg-surface-container overflow-hidden">
                        <div
                          className={`h-full rounded-full ${module.progressColor}`}
                          style={{ width: `${module.progress}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
