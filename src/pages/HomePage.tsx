import { useState } from 'react';
import {
  Play,
  Calendar,
  Gauge,
  CalendarDays,
  LayoutGrid,
  HelpCircle,
  CheckCircle2,
  Clock,
  Lock,
  ArrowRight,
  PlayCircle,
} from 'lucide-react';
import { useLearning } from '../context/LearningContext';
import { ProgressRing } from '../components/ProgressRing';
import { ModuleIcon } from '../components/IconHelper';
import { StudyTimerCard } from '../components/StudyTimerCard';

export function HomePage() {
  const {
    navigate,
    modules,
    dailyChecklist,
    toggleDailyChecklistItem,
    roadmapWeeks,
    openLessonModal,
  } = useLearning();

  const [activePhase, setActivePhase] = useState<'phase-1' | 'phase-2' | 'phase-3'>('phase-1');

  const doneChecklistCount = dailyChecklist.filter((c) => c.done).length;

  // Compute dynamic overall progress anchored around 16/52 baseline + completed tasks
  const totalTasks = roadmapWeeks.reduce((acc, wk) => acc + wk.tasks.length, 0);
  const doneTasks = roadmapWeeks.reduce(
    (acc, wk) => acc + wk.tasks.filter((t) => t.status === 'completed').length,
    0
  );
  const overallLessonsDone = Math.min(52, 3 + doneTasks); // 13 baseline tasks = 16/52
  const overallPct = Math.round((overallLessonsDone / 52) * 100);

  const featuredModuleIds = ['FI', 'MM', 'SD', 'PP', 'EWM', 'BASIS'];
  const featuredModules = featuredModuleIds
    .map((id) => modules.find((m) => m.id === id))
    .filter((m): m is NonNullable<typeof m> => Boolean(m));

  const phaseWeeks = roadmapWeeks.filter((wk) => {
    if (activePhase === 'phase-1') return wk.month === 1;
    if (activePhase === 'phase-2') return wk.month === 2;
    return wk.month === 3;
  });

  const handleContinueFeaturedLesson = () => {
    const mmModule = modules.find((m) => m.id === 'MM');
    const targetLesson = mmModule?.units[1]?.lessons[3] || mmModule?.units[0]?.lessons[0];
    if (mmModule && targetLesson) {
      openLessonModal(
        {
          ...targetLesson,
          title: 'SAP Organizational Structure & Company Codes',
          tCodes: 'OX15 / OX02 / OX10',
          duration: '18 mins remaining',
        },
        'MM',
        'SAP Foundations'
      );
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 flex flex-col w-full">
      {/* 1. Hero Banner */}
      <section className="relative overflow-hidden rounded-xl bg-gradient-to-br from-primary-container via-primary to-on-primary-fixed-variant text-on-primary p-6 md:p-8 shadow-md">
        <div className="absolute -right-16 -top-16 w-72 h-72 rounded-full bg-on-primary/10 blur-2xl pointer-events-none" />
        <div className="absolute right-24 -bottom-20 w-56 h-56 rounded-full bg-tertiary-fixed/15 blur-2xl pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-8 flex flex-col gap-4">
            <div className="text-[13px] font-semibold text-tertiary-fixed tracking-wide">
              Welcome back, Syed · Week 3 of 12
            </div>
            <h1 className="text-[28px] md:text-[36px] leading-[1.2] font-bold tracking-tight text-on-primary max-w-2xl text-balance">
              Master SAP &amp; SAP EWM in 3 Months
            </h1>
            <p className="text-[16px] leading-[24px] text-primary-fixed max-w-xl">
              Your structured 90-day enterprise learning roadmap. Build rock-solid foundations in SAP
              S/4HANA navigation, core logistics, and Extended Warehouse Management.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={handleContinueFeaturedLesson}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-surface-container-lowest text-primary text-[14px] font-semibold shadow-sm hover:bg-surface-container-low transition-colors whitespace-nowrap shrink-0"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>Start Learning</span>
              </button>
              <button
                type="button"
                onClick={() => navigate('roadmap')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-on-primary/15 text-on-primary text-[14px] font-semibold hover:bg-on-primary/25 transition-colors whitespace-nowrap shrink-0"
              >
                <Calendar className="w-4 h-4" />
                <span>View Roadmap</span>
              </button>
            </div>
          </div>

          {/* Overall 3-Month Completion Summary Card */}
          <div className="lg:col-span-4">
            <div className="rounded-xl bg-surface-container-lowest text-on-surface p-6 shadow-lg flex flex-col gap-4">
              <div className="flex items-center justify-between gap-4">
                <div className="flex flex-col">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-on-surface-variant">
                    Overall Progress
                  </span>
                  <span className="text-[18px] font-bold text-on-surface">
                    3-Month Curriculum
                  </span>
                </div>
                <div className="w-12 h-12 rounded-full bg-primary-fixed flex items-center justify-center text-primary shrink-0">
                  <span className="text-[16px] font-bold tabular-nums">{overallPct}%</span>
                </div>
              </div>

              <div className="w-full h-2.5 rounded-full bg-surface-container overflow-hidden">
                <div
                  className="h-full rounded-full bg-primary-container transition-all duration-500"
                  style={{ width: `${overallPct}%` }}
                />
              </div>

              <div className="grid grid-cols-2 gap-3 pt-1">
                <div className="rounded-lg bg-surface-container-low p-3">
                  <span className="block text-[11px] font-semibold text-on-surface-variant">
                    Lessons Done
                  </span>
                  <span className="text-[16px] font-bold text-on-surface tabular-nums">
                    {overallLessonsDone} / 52
                  </span>
                </div>
                <div className="rounded-lg bg-surface-container-low p-3">
                  <span className="block text-[11px] font-semibold text-on-surface-variant">
                    Current Streak
                  </span>
                  <span className="text-[16px] font-bold text-primary tabular-nums">9 Days</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Stats Strip */}
      <section className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="rounded-lg bg-surface-container-lowest p-4 shadow-sm flex items-center gap-4">
          <div className="w-11 h-11 rounded-lg bg-primary-fixed flex items-center justify-center text-primary shrink-0">
            <Gauge className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <span className="block text-[18px] font-bold text-on-surface tabular-nums">90 Days</span>
            <span className="block text-[12px] font-semibold text-on-surface-variant truncate">
              Fast-Track
            </span>
          </div>
        </div>

        <div className="rounded-lg bg-surface-container-lowest p-4 shadow-sm flex items-center gap-4">
          <div className="w-11 h-11 rounded-lg bg-tertiary-fixed flex items-center justify-center text-tertiary shrink-0">
            <CalendarDays className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <span className="block text-[18px] font-bold text-on-surface tabular-nums">12 Weeks</span>
            <span className="block text-[12px] font-semibold text-on-surface-variant truncate">
              Structured Plan
            </span>
          </div>
        </div>

        <div className="rounded-lg bg-surface-container-lowest p-4 shadow-sm flex items-center gap-4">
          <div className="w-11 h-11 rounded-lg bg-secondary-fixed flex items-center justify-center text-secondary shrink-0">
            <LayoutGrid className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <span className="block text-[18px] font-bold text-on-surface tabular-nums">20+ Modules</span>
            <span className="block text-[12px] font-semibold text-on-surface-variant truncate">
              Core &amp; EWM Tracks
            </span>
          </div>
        </div>

        <div className="rounded-lg bg-surface-container-lowest p-4 shadow-sm flex items-center gap-4">
          <div className="w-11 h-11 rounded-lg bg-surface-container-high flex items-center justify-center text-primary shrink-0">
            <HelpCircle className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <span className="block text-[18px] font-bold text-on-surface tabular-nums">100+ Questions</span>
            <span className="block text-[12px] font-semibold text-on-surface-variant truncate">
              Level 1 Practice &amp; Review
            </span>
          </div>
        </div>
      </section>

      {/* 3. Your 3-Month Journey */}
      <section className="mt-8 flex flex-col gap-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-2">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-wider text-primary">
              Curriculum Phases
            </span>
            <h2 className="text-[24px] md:text-[28px] font-bold text-on-surface tracking-tight">
              Your 3-Month Journey
            </h2>
          </div>
          <span className="text-[14px] text-on-surface-variant">
            Sequential mastery from SAP GUI basics to EWM Level 1
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Month 1 */}
          <button
            type="button"
            onClick={() => navigate('sap-learning')}
            className="text-left rounded-lg bg-surface-container-lowest p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between gap-6"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex flex-col gap-1.5">
                <span className="text-[12px] font-semibold text-primary">In Progress</span>
                <h3 className="text-[18px] font-bold text-on-surface">
                  Month 1: SAP Foundations
                </h3>
                <p className="text-[14px] text-on-surface-variant">
                  S/4HANA architecture, Fiori Launchpad, navigation, and core organizational units.
                </p>
              </div>
              <ProgressRing
                percent={72}
                size={64}
                strokeWidth={6}
                trackClassName="text-surface-container"
                indicatorClassName="text-primary-container"
                textClassName="text-[14px] font-bold text-on-surface"
              />
            </div>
            <div className="flex items-center justify-between bg-surface-container-low rounded-lg px-4 py-2.5 w-full">
              <span className="text-[12px] font-semibold text-on-surface-variant tabular-nums">
                Weeks 1 – 4
              </span>
              <span className="text-[14px] font-semibold text-primary tabular-nums">
                13 / 18 Lessons
              </span>
            </div>
          </button>

          {/* Month 2 */}
          <button
            type="button"
            onClick={() => navigate('module-detail', 'MM')}
            className="text-left rounded-lg bg-surface-container-lowest p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between gap-6"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex flex-col gap-1.5">
                <span className="text-[12px] font-semibold text-secondary">In Progress</span>
                <h3 className="text-[18px] font-bold text-on-surface">
                  Month 2: Warehouse Fundamentals
                </h3>
                <p className="text-[14px] text-on-surface-variant">
                  Core logistics integration (MM, SD, PP) and standard warehouse inventory control.
                </p>
              </div>
              <ProgressRing
                percent={20}
                size={64}
                strokeWidth={6}
                trackClassName="text-surface-container"
                indicatorClassName="text-primary-container"
                textClassName="text-[14px] font-bold text-on-surface"
              />
            </div>
            <div className="flex items-center justify-between bg-surface-container-low rounded-lg px-4 py-2.5 w-full">
              <span className="text-[12px] font-semibold text-on-surface-variant tabular-nums">
                Weeks 5 – 8
              </span>
              <span className="text-[14px] font-semibold text-primary tabular-nums">
                3 / 15 Lessons
              </span>
            </div>
          </button>

          {/* Month 3 */}
          <button
            type="button"
            onClick={() => navigate('sap-ewm')}
            className="text-left rounded-lg bg-surface-container-low p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between gap-6"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex flex-col gap-1.5">
                <span className="inline-flex items-center gap-1 text-[12px] font-semibold text-on-surface-variant">
                  <Lock className="w-3.5 h-3.5" />
                  <span>Upcoming</span>
                </span>
                <h3 className="text-[18px] font-bold text-on-surface">
                  Month 3: EWM Level 1 + Practice
                </h3>
                <p className="text-[14px] text-on-surface-variant">
                  Extended Warehouse Management, RF framework, picking, and source-grounded practice.
                </p>
              </div>
              <ProgressRing
                percent={0}
                size={64}
                strokeWidth={6}
                trackClassName="text-surface-container-high"
                indicatorClassName="text-tertiary"
                textClassName="text-[14px] font-bold text-on-surface-variant"
              />
            </div>
            <div className="flex items-center justify-between bg-surface-container rounded-lg px-4 py-2.5 w-full">
              <span className="text-[12px] font-semibold text-on-surface-variant tabular-nums">
                Weeks 9 – 12
              </span>
              <span className="text-[14px] font-semibold text-on-surface-variant tabular-nums">
                0 / 19 Lessons
              </span>
            </div>
          </button>
        </div>
      </section>

      {/* 4. Quick Resume & Daily Checklist + Featured Modules Split */}
      <section className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start" id="quick-resume">
        {/* Left 5 Cols */}
        <div className="lg:col-span-5 flex flex-col gap-5">
          {/* Quick Resume */}
          <div className="rounded-lg bg-surface-container-lowest p-6 shadow-sm flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-primary">
                Quick Resume
              </span>
              <span className="text-[12px] font-semibold text-on-primary-fixed-variant tabular-nums">
                Lesson 14
              </span>
            </div>
            <div>
              <h3 className="text-[18px] font-bold text-on-surface">
                SAP Organizational Structure &amp; Company Codes
              </h3>
              <p className="text-[14px] text-on-surface-variant mt-1">
                Module: SAP Foundations · 18 mins remaining
              </p>
            </div>
            <div className="w-full h-2 rounded-full bg-surface-container overflow-hidden">
              <div className="h-full rounded-full bg-primary-container" style={{ width: '65%' }} />
            </div>
            <button
              type="button"
              onClick={handleContinueFeaturedLesson}
              className="w-full py-2.5 px-4 rounded-lg bg-primary-container text-on-primary-container text-[14px] font-semibold hover:bg-primary transition-colors flex items-center justify-center gap-2"
            >
              <PlayCircle className="w-5 h-5" />
              <span>Continue Lesson</span>
            </button>
          </div>

          {/* Today's Study Plan */}
          <div className="rounded-lg bg-surface-container-lowest p-6 shadow-sm flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-tertiary">
                  Today&apos;s Focus
                </span>
                <h3 className="text-[18px] font-bold text-on-surface">Today&apos;s Study Plan</h3>
              </div>
              <span className="text-[12px] font-bold text-primary bg-primary-fixed px-3 py-1 rounded-lg tabular-nums">
                {doneChecklistCount} / {dailyChecklist.length} Done
              </span>
            </div>

            <div className="flex flex-col gap-2">
              {dailyChecklist.map((item) => (
                <label
                  key={item.id}
                  className="flex items-center gap-3 p-2.5 rounded-lg bg-surface-container-low cursor-pointer hover:bg-surface-container transition-colors"
                >
                  <input
                    type="checkbox"
                    checked={item.done}
                    onChange={() => toggleDailyChecklistItem(item.id)}
                    className="w-4 h-4 accent-primary rounded cursor-pointer shrink-0"
                  />
                  <span
                    className={`text-[14px] ${
                      item.done ? 'text-on-surface-variant line-through' : 'text-on-surface'
                    }`}
                  >
                    {item.text}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Study Session Timer & Daily Goal Tracker */}
          <StudyTimerCard compact />
        </div>

        {/* Right 7 Cols: Featured SAP Modules */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-wider text-primary">
                Core Curriculum
              </span>
              <h2 className="text-[22px] font-bold text-on-surface">Featured SAP Modules</h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('all-modules')}
              className="text-[14px] font-semibold text-primary hover:underline inline-flex items-center gap-1 whitespace-nowrap"
            >
              <span>View All 12</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {featuredModules.map((mod) => {
              const statusLabel =
                mod.id === 'EWM'
                  ? 'EWM Level 1'
                  : mod.progress >= 60
                    ? 'In Progress'
                    : mod.progress >= 30
                      ? 'Started'
                      : 'Upcoming';
              const rightMetric = mod.id === 'EWM' ? 'Active' : `${mod.progress}%`;
              const barColor =
                mod.id === 'EWM'
                  ? 'bg-tertiary-container'
                  : mod.id === 'MM'
                    ? 'bg-secondary'
                    : 'bg-primary-container';
              const iconBg =
                mod.id === 'EWM'
                  ? 'bg-tertiary-fixed text-tertiary'
                  : mod.id === 'FI' || mod.id === 'BASIS'
                    ? 'bg-primary-fixed text-primary'
                    : 'bg-secondary-fixed text-secondary';

              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() =>
                    mod.id === 'EWM'
                      ? navigate('sap-ewm')
                      : navigate('module-detail', mod.id)
                  }
                  className="text-left rounded-lg bg-surface-container-lowest p-5 shadow-sm hover:shadow-md transition-shadow flex flex-col gap-4"
                >
                  <div className="flex items-center justify-between w-full">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${iconBg}`}>
                      <ModuleIcon name={mod.iconName} className="w-5 h-5" />
                    </div>
                    <span className="text-[12px] font-semibold text-on-surface-variant">
                      {statusLabel}
                    </span>
                  </div>

                  <div className="w-full">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-[16px] font-semibold text-on-surface truncate">
                        SAP {mod.code === 'Basis/Fiori' ? 'Basis' : mod.code} ({mod.name.split(' ')[0]})
                      </h3>
                      <span className="text-[12px] font-bold text-primary tabular-nums shrink-0">
                        {rightMetric}
                      </span>
                    </div>
                    <p className="text-[13px] text-on-surface-variant mt-1 line-clamp-2">
                      {mod.description}
                    </p>
                  </div>

                  <div className="w-full h-1.5 rounded-full bg-surface-container overflow-hidden">
                    <div
                      className={`h-full rounded-full ${barColor}`}
                      style={{ width: `${mod.id === 'EWM' ? 15 : mod.progress}%` }}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. 12-Week Learning Timeline */}
      <section className="mt-10 flex flex-col gap-4" id="roadmap-timeline">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-wider text-primary">
              90-Day Execution · {doneTasks} / {totalTasks} Tasks Done
            </span>
            <h2 className="text-[24px] md:text-[28px] font-bold text-on-surface tracking-tight">
              12-Week Learning Timeline
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { key: 'phase-1', label: 'Phase 1 (W1-4)' },
                { key: 'phase-2', label: 'Phase 2 (W5-8)' },
                { key: 'phase-3', label: 'Phase 3 (W9-12)' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActivePhase(tab.key)}
                className={`px-4 py-2 rounded-lg text-[14px] font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  activePhase === tab.key
                    ? 'bg-primary-container text-on-primary-container'
                    : 'bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {phaseWeeks.map((wk) => {
            const isDone = wk.status === 'completed';
            const isActive = wk.status === 'active';
            return (
              <button
                key={wk.weekNumber}
                type="button"
                onClick={() => navigate('roadmap')}
                className={`text-left rounded-lg p-5 shadow-sm hover:shadow-md transition-all flex flex-col gap-3 ${
                  isActive
                    ? 'bg-surface-container-lowest ring-1 ring-primary/25 shadow-md'
                    : wk.status === 'upcoming' && wk.month === 1
                      ? 'bg-surface-container-low'
                      : 'bg-surface-container-lowest'
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <span
                    className={`text-[12px] font-semibold tabular-nums ${
                      isActive
                        ? 'text-primary'
                        : isDone
                          ? 'text-tertiary'
                          : 'text-on-surface-variant'
                    }`}
                  >
                    Week {wk.weekNumber} ·{' '}
                    {isDone ? 'Done' : isActive ? 'Active' : wk.month === 3 ? 'EWM' : 'Planned'}
                  </span>
                  {isDone ? (
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                  ) : isActive ? (
                    <Clock className="w-5 h-5 text-primary" />
                  ) : (
                    <Calendar className="w-4 h-4 text-on-surface-variant" />
                  )}
                </div>

                <h4 className="text-[16px] font-semibold text-on-surface leading-snug">
                  {wk.title}
                </h4>

                <ul className="flex flex-col gap-1 text-[13px] text-on-surface-variant">
                  {wk.tasks.slice(0, 3).map((t) => (
                    <li key={t.id} className="truncate">
                      · {t.title}
                    </li>
                  ))}
                </ul>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
