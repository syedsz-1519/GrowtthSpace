import { useAuth } from '../context/AuthContext';

export function ProgressPage() {
  const { user, logout } = useAuth();

  const stats = [
    { label: 'Overall Completion', value: '38%', icon: 'donut_large', bg: 'bg-primary-fixed/50', color: 'text-primary', trend: '+6% this wk' },
    { label: 'Hours Logged', value: '42.5', unit: 'hrs', icon: 'schedule', bg: 'bg-secondary-container', color: 'text-on-secondary-container', info: 'Avg. 1.2 hrs / day' },
    { label: 'Quizzes Passed', value: '14', unit: '/ 18', icon: 'verified', bg: 'bg-tertiary-fixed/50', color: 'text-tertiary', info: '89% average score' },
    { label: 'EWM Readiness', value: 'Level 1', desc: 'Core Inbound & Putaway', icon: 'warehouse', isSpecial: true },
  ];

  const monthlyProgress = [
    { title: 'Month 1: SAP Foundations', desc: 'Navigation, Org Structure & MM', progress: 72, color: 'bg-primary' },
    { title: 'Month 2: EWM Core', desc: 'Inbound, Storage & Putaway', progress: 20, color: 'bg-tertiary' },
    { title: 'Month 3: Advanced & Exam', desc: 'Outbound, RF & Mock Tests', progress: 0, color: 'bg-secondary' },
  ];

  const weeklyHours = [
    { week: 'W1', hours: 7.5, percent: 60 },
    { week: 'W2', hours: 9.0, percent: 75 },
    { week: 'W3', hours: 8.5, percent: 70 },
    { week: 'W4', hours: 11.0, percent: 92 },
    { week: 'W5', hours: 6.5, percent: 55, isCurrent: true },
  ];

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
              className="px-space-md py-space-sm font-label-lg text-label-lg text-inverse-on-surface hover:bg-primary hover:text-on-primary rounded-lg transition-colors"
              href="#modules"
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
              aria-current="page"
              className="px-space-md py-space-sm font-label-lg transition-colors bg-primary-container text-on-primary-container rounded-lg"
              href="#"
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
          <div className="flex flex-col w-full gap-space-xl">
            {/* Hero Section */}
            <section className="relative overflow-hidden rounded-xl bg-surface-container-lowest p-space-lg md:p-space-xl shadow-sm">
              <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-primary/5 blur-2xl pointer-events-none"></div>
              <div className="absolute -bottom-20 right-32 h-48 w-48 rounded-full bg-tertiary/5 blur-2xl pointer-events-none"></div>

              <div className="relative flex flex-col lg:flex-row lg:items-end justify-between gap-space-lg">
                <div className="flex flex-col gap-space-sm max-w-2xl">
                  <div className="flex items-center gap-space-sm">
                    <span className="font-label-sm text-label-sm uppercase tracking-wider text-primary bg-primary-fixed/50 px-space-sm py-space-xs rounded-full">
                      Analytics & Milestones
                    </span>
                    <span className="text-on-surface-variant font-label-sm text-label-sm">•</span>
                    <span className="font-label-sm text-label-sm text-on-surface-variant">SAP & SAP EWM Level 1 Track</span>
                  </div>
                  <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-on-surface">
                    {user?.displayName?.split(' ')[0] || 'Syed'}'s 90-Day Learning Progress
                  </h1>
                  <p className="font-body-md text-body-md text-on-surface-variant">
                    Tracking daily study velocity, module mastery, and hands-on warehouse configuration readiness toward certification.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-space-md shrink-0">
                  <div className="flex items-center gap-space-sm bg-tertiary-fixed/40 text-on-tertiary-fixed px-space-md py-space-sm rounded-xl shadow-sm">
                    <span className="material-symbols-outlined text-tertiary text-[22px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                      local_fire_department
                    </span>
                    <div className="flex flex-col">
                      <span className="font-label-sm text-label-sm uppercase text-on-tertiary-fixed-variant">Current Streak</span>
                      <span className="font-title-md text-title-md font-bold">12 Days</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-space-sm bg-surface-container-low text-on-surface px-space-md py-space-sm rounded-xl">
                    <span className="material-symbols-outlined text-primary text-[22px]">event_available</span>
                    <div className="flex flex-col">
                      <span className="font-label-sm text-label-sm uppercase text-on-surface-variant">Target Certification</span>
                      <span className="font-title-md text-title-md font-bold">July 15, 2025</span>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Stats Grid */}
            <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter">
              {stats.map((stat, idx) => (
                <div key={idx} className={`rounded-xl p-space-lg shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between gap-space-md ${
                  stat.isSpecial ? 'bg-inverse-surface text-inverse-on-surface relative overflow-hidden' : 'bg-surface-container-lowest'
                }`}>
                  {stat.isSpecial && <div className="absolute -right-6 -bottom-6 w-24 h-24 rounded-full bg-primary/20 blur-xl pointer-events-none"></div>}

                  <div className="flex items-center justify-between relative z-10">
                    <span className={`font-label-md text-label-md ${stat.isSpecial ? 'text-inverse-primary' : 'text-on-surface-variant'} uppercase`}>
                      {stat.label}
                    </span>
                    {stat.icon && (
                      <div className={`w-10 h-10 rounded-lg ${stat.isSpecial ? 'bg-primary text-on-primary' : stat.bg} flex items-center justify-center ${stat.color}`}>
                        <span className="material-symbols-outlined text-[20px]">{stat.icon}</span>
                      </div>
                    )}
                  </div>

                  <div className={`flex flex-col relative ${stat.isSpecial ? 'z-10' : ''}`}>
                    <div className="flex items-baseline gap-space-sm">
                      <span className={`font-display-lg text-display-lg ${stat.isSpecial ? 'text-on-primary' : 'text-on-surface'}`}>
                        {stat.value}
                      </span>
                      {stat.unit && <span className={`font-title-md text-title-md ${stat.isSpecial ? '' : 'text-on-surface-variant'}`}>{stat.unit}</span>}
                      {stat.trend && <span className={`font-label-sm text-label-sm bg-tertiary-fixed/50 px-space-xs py-0.5 rounded`}>{stat.trend}</span>}
                    </div>
                    {stat.info && <span className={`font-body-md text-body-md ${stat.isSpecial ? 'text-inverse-on-surface/80' : 'text-on-surface-variant'}`}>{stat.info}</span>}
                    {stat.desc && <span className={`font-body-md text-body-md ${stat.isSpecial ? 'text-inverse-on-surface/80' : 'text-on-surface-variant'}`}>{stat.desc}</span>}
                  </div>
                </div>
              ))}
            </section>

            {/* Monthly Progress & Weekly Trend */}
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-stretch">
              {/* Monthly Progress Rings */}
              <div className="lg:col-span-8 bg-surface-container-lowest rounded-xl p-space-lg md:p-space-xl shadow-sm flex flex-col justify-between gap-space-lg">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-sm">
                  <div>
                    <span className="font-label-sm text-label-sm uppercase tracking-wider text-primary">90-Day Breakdown</span>
                    <h2 className="font-headline-md text-headline-md text-on-surface">Monthly Progress Rings</h2>
                  </div>
                  <span className="font-label-md text-label-md text-on-surface-variant bg-surface-container-low px-space-md py-space-xs rounded-full">
                    Phase 2 of 3 Active
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-space-lg py-space-sm">
                  {monthlyProgress.map((month, idx) => (
                    <div key={idx} className="bg-surface-container-low rounded-xl p-space-lg flex flex-col items-center text-center gap-space-md">
                      <div className="relative w-32 h-32 flex items-center justify-center">
                        <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
                          <circle className="text-surface-container-highest" cx="60" cy="60" fill="none" r="50" stroke="currentColor" strokeWidth="10"></circle>
                          <circle
                            className={`text-${month.color === 'bg-primary' ? 'primary' : month.color === 'bg-tertiary' ? 'tertiary' : 'secondary'} transition-all duration-1000`}
                            cx="60"
                            cy="60"
                            fill="none"
                            r="50"
                            stroke="currentColor"
                            strokeDasharray={`${314.16 * (month.progress / 100)} 314.16`}
                            strokeLinecap="round"
                            strokeWidth="10"
                          ></circle>
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                          <span className="font-headline-lg text-headline-lg text-on-surface">{month.progress}%</span>
                          <span className="font-label-sm text-label-sm text-on-surface-variant">Month {idx + 1}</span>
                        </div>
                      </div>
                      <div className="flex flex-col gap-space-xs">
                        <span className="font-title-md text-title-md text-on-surface">{month.title.split(': ')[1]}</span>
                        <span className="font-body-md text-body-md text-on-surface-variant">{month.desc}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Weekly Velocity */}
              <div className="lg:col-span-4 bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col justify-between gap-space-md">
                <div className="flex flex-col gap-space-xs">
                  <span className="font-label-sm text-label-sm uppercase tracking-wider text-primary">Weekly Velocity</span>
                  <h3 className="font-headline-sm text-headline-sm text-on-surface">Study Hours Trend</h3>
                  <p className="font-body-md text-body-md text-on-surface-variant">Last 5 weeks of logged practice</p>
                </div>

                <div className="flex items-end justify-between gap-space-sm h-36 pt-space-md px-space-xs">
                  {weeklyHours.map((week, idx) => (
                    <div key={idx} className="flex flex-col items-center gap-space-xs flex-1">
                      <span className="font-label-sm text-label-sm text-on-surface-variant">{week.hours}h</span>
                      <div
                        className={`w-full rounded-t-lg transition-all ${week.isCurrent ? 'bg-tertiary' : 'bg-primary-fixed'}`}
                        style={{ height: `${week.percent}%` }}
                      ></div>
                      <span className={`font-label-sm text-label-sm ${week.isCurrent ? 'text-on-surface font-bold' : 'text-on-surface-variant'}`}>
                        {week.week}
                      </span>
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
