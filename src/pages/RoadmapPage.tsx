import { useState } from 'react';
import {
  Home,
  ChevronRight,
  ChevronLeft,
  Download,
  PlayCircle,
  CalendarClock,
  ClipboardCheck,
  Timer,
  Flag,
  Gauge,
  Check,
  CheckSquare,
  Square,
  ChevronDown,
  ChevronUp,
  Terminal,
  ArrowRight,
  HelpCircle,
  FlaskConical,
  GraduationCap,
  Lock,
  Headphones,
} from 'lucide-react';
import { useLearning } from '../context/LearningContext';
import { WEEK3_CALENDAR_DAYS, PROGRESS_WEEKLY_CADENCE } from '../data/curriculumData';
import { ProgressRing } from '../components/ProgressRing';

export function RoadmapPage() {
  const {
    navigate,
    roadmapWeeks,
    toggleRoadmapTask,
    showToast,
    openLessonModal,
    modules,
    extraLoggedHours,
  } = useLearning();

  const [focusedWeekNum, setFocusedWeekNum] = useState<number>(3);
  const [selectedDayKey, setSelectedDayKey] = useState<string>('wed');
  const [expandedWeeks, setExpandedWeeks] = useState<Record<number, boolean>>({ 3: true });

  const focusedWeek =
    roadmapWeeks.find((w) => w.weekNumber === focusedWeekNum) || roadmapWeeks[2];
  const selectedDay =
    WEEK3_CALENDAR_DAYS.find((d) => d.key === selectedDayKey) || WEEK3_CALENDAR_DAYS[2];

  const totalTasks = roadmapWeeks.reduce((acc, wk) => acc + wk.tasks.length, 0);
  const completedTasks = roadmapWeeks.reduce(
    (acc, wk) => acc + wk.tasks.filter((t) => t.status === 'completed').length,
    0
  );
  const lessonsDone = Math.min(52, 3 + completedTasks);
  const completionPct = Math.round((lessonsDone / 52) * 100);
  const totalHours = (42.5 + extraLoggedHours).toFixed(1);

  const toggleWeekExpand = (weekNum: number) => {
    setExpandedWeeks((prev) => ({ ...prev, [weekNum]: !prev[weekNum] }));
  };

  const handleExportPlan = () => {
    const summary = roadmapWeeks
      .map(
        (w) =>
          `Week ${w.weekNumber}: ${w.title} (${w.status.toUpperCase()})\n` +
          w.tasks.map((t) => `  - [${t.status === 'completed' ? 'x' : ' '}] ${t.day}: ${t.title}`).join('\n')
      )
      .join('\n\n');
    const blob = new Blob([`LEARNING HUB FOR SYED — 90-DAY SAP & EWM ROADMAP\n\n${summary}`], {
      type: 'text/plain;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Syed_90_Day_SAP_Roadmap.txt';
    a.click();
    URL.revokeObjectURL(url);
    showToast('Exported 90-Day SAP Roadmap plan', 'success');
  };

  const handleResumeDay4 = () => {
    const mm = modules.find((m) => m.id === 'MM');
    const obycLesson = mm?.units[3]?.lessons[2];
    if (obycLesson) {
      openLessonModal(obycLesson, 'MM / FI', 'FI-MM Integration');
    }
  };

  const monthGroups: { month: 1 | 2 | 3; badge: string; title: string; subtitle: string; statusText: string; badgeBg: string }[] = [
    {
      month: 1,
      badge: 'M1',
      title: 'Month 1: SAP Foundations & Enterprise Architecture',
      subtitle: 'Weeks 1 – 4 · Core Architecture, Landscape & FI/CO Touchpoints',
      statusText: '75% Complete (Phase 1)',
      badgeBg: 'bg-primary text-on-primary',
    },
    {
      month: 2,
      badge: 'M2',
      title: 'Month 2: Core Logistics & Warehouse Fundamentals',
      subtitle: 'Weeks 5 – 8 · MM Deep Dive, Storage Types, Sections & Putaway Control',
      statusText: 'Phase 2 Scheduled',
      badgeBg: 'bg-secondary text-on-secondary',
    },
    {
      month: 3,
      badge: 'M3',
      title: 'Month 3: SAP EWM Level 1 Specialization & Practice',
      subtitle: 'Weeks 9 – 12 · PRDI Inbound, ODO Outbound, RF Framework & Final Cert Exam',
      statusText: 'Capstone Phase',
      badgeBg: 'bg-tertiary text-on-tertiary',
    },
  ];

  const week3 = roadmapWeeks.find((w) => w.weekNumber === 3)!;
  const week3CompletedCount = week3.tasks.filter((t) => t.status === 'completed').length;
  const week3Pct = Math.round((week3CompletedCount / week3.tasks.length) * 100);

  return (
    <div className="flex flex-col w-full">
      {/* Top Global Context & Header */}
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 pt-6 pb-4">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-on-surface-variant text-[12px] font-semibold mb-2"
        >
          <button
            type="button"
            onClick={() => navigate('home')}
            className="hover:text-primary transition-colors flex items-center gap-1"
          >
            <Home className="w-3.5 h-3.5" />
            <span>Home</span>
          </button>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-primary">90-Day Roadmap</span>
        </nav>

        {/* Title & Action Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
          <div className="max-w-3xl">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-primary">
              Personalized Career Pathway
            </span>
            <h1 className="text-[28px] md:text-[36px] leading-[1.2] font-bold text-on-surface tracking-tight mt-1 text-balance">
              90-Day Enterprise Roadmap: SAP &amp; SAP EWM Level 1
            </h1>
            <p className="text-[16px] text-on-surface-variant mt-2 leading-relaxed">
              A structured 12-week sequential milestone tracker. Track daily tasks, logged study
              hours, and weekly competencies toward a practical EWM foundation.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={handleExportPlan}
              className="px-4 py-2.5 bg-surface-container-lowest text-on-surface text-[14px] font-semibold rounded-lg shadow-sm hover:shadow-md transition-all flex items-center gap-2 whitespace-nowrap shrink-0"
            >
              <Download className="w-4 h-4 text-primary" />
              <span>Export Plan</span>
            </button>
            <button
              type="button"
              onClick={handleResumeDay4}
              className="px-4 py-2.5 bg-primary text-on-primary text-[14px] font-semibold rounded-lg shadow-sm hover:bg-primary-container transition-all flex items-center gap-2 whitespace-nowrap shrink-0"
            >
              <PlayCircle className="w-4 h-4" />
              <span>Resume Day 4 Task</span>
            </button>
          </div>
        </div>

        {/* 4 KPI Summary Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 bg-surface-container-low p-3 rounded-xl mb-6 shadow-sm">
          <div className="bg-surface-container-lowest p-4 rounded-lg flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-lg bg-primary-fixed flex items-center justify-center text-primary shrink-0">
              <CalendarClock className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="text-[11px] font-semibold text-on-surface-variant uppercase">
                Current Status
              </div>
              <div className="text-[16px] font-bold text-on-surface truncate tabular-nums">
                Week 3 of 12
              </div>
              <div className="text-[11px] font-semibold text-primary">Active Milestone</div>
            </div>
          </div>

          <div className="bg-surface-container-lowest p-4 rounded-lg flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-lg bg-surface-container-high flex items-center justify-center text-secondary shrink-0">
              <ClipboardCheck className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="text-[11px] font-semibold text-on-surface-variant uppercase">
                Progress
              </div>
              <div className="text-[16px] font-bold text-on-surface truncate tabular-nums">
                {lessonsDone} / 52 Lessons
              </div>
              <div className="text-[11px] font-semibold text-secondary tabular-nums">
                {completionPct}% Total Completion
              </div>
            </div>
          </div>

          <div className="bg-surface-container-lowest p-4 rounded-lg flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-lg bg-tertiary-fixed flex items-center justify-center text-tertiary-container shrink-0">
              <Timer className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="text-[11px] font-semibold text-on-surface-variant uppercase">
                Time Invested
              </div>
              <div className="text-[16px] font-bold text-on-surface truncate tabular-nums">
                {totalHours} hrs Logged
              </div>
              <div className="text-[11px] font-semibold text-tertiary-container tabular-nums">
                Avg 1.8 hrs/day
              </div>
            </div>
          </div>

          <div className="bg-surface-container-lowest p-4 rounded-lg flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-lg bg-secondary-fixed flex items-center justify-center text-on-secondary-fixed-variant shrink-0">
              <Flag className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="text-[11px] font-semibold text-on-surface-variant uppercase">
                Target Goal
              </div>
              <div className="text-[16px] font-bold text-on-surface truncate tabular-nums">
                July 15, 2025
              </div>
              <div className="text-[11px] font-semibold text-on-secondary-fixed-variant">
                2 Days Ahead
              </div>
            </div>
          </div>
        </div>

        {/* Active Week Interactive Hub */}
        <div className="bg-surface-container-lowest rounded-xl p-6 shadow-sm mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4">
            <div className="flex items-center gap-3">
              <button
                type="button"
                aria-label="Previous week"
                onClick={() => setFocusedWeekNum((w) => Math.max(1, w - 1))}
                className="w-9 h-9 flex items-center justify-center rounded-lg bg-surface-container-low hover:bg-surface-container-high text-on-surface transition-colors shrink-0"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <div className="flex flex-col min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[18px] font-bold text-on-surface">
                    Week {focusedWeek.weekNumber}: {focusedWeek.title}
                  </span>
                  <span className="text-[12px] font-semibold text-primary">
                    {focusedWeek.status === 'active'
                      ? 'Active Now'
                      : focusedWeek.status === 'completed'
                        ? 'Completed'
                        : 'Scheduled'}
                  </span>
                </div>
                <span className="text-[14px] text-on-surface-variant">
                  {focusedWeek.dateRange} · Module Focus: {focusedWeek.moduleFocus}
                </span>
              </div>

              <button
                type="button"
                aria-label="Next week"
                onClick={() => setFocusedWeekNum((w) => Math.min(12, w + 1))}
                className="w-9 h-9 flex items-center justify-center rounded-lg bg-surface-container-low hover:bg-surface-container-high text-on-surface transition-colors shrink-0"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="flex items-center gap-2.5 bg-surface-container-low px-4 py-2 rounded-lg shrink-0">
              <Gauge className="w-5 h-5 text-primary" />
              <div className="text-[13px] font-semibold text-on-surface tabular-nums">
                Weekly Target: <strong>{focusedWeek.hoursTarget} Hours</strong> ·{' '}
                {focusedWeek.hoursLogged} / {focusedWeek.hoursTarget} hrs
              </div>
            </div>
          </div>

          {/* 7-Day Interactive Micro-Calendar Strip */}
          <div className="grid grid-cols-7 gap-2 pt-2">
            {WEEK3_CALENDAR_DAYS.map((d) => {
              const isSelected = selectedDayKey === d.key;
              return (
                <button
                  key={d.key}
                  type="button"
                  onClick={() => setSelectedDayKey(d.key)}
                  className={`flex flex-col items-center p-2.5 rounded-lg transition-all ${
                    isSelected
                      ? 'bg-primary text-on-primary shadow-md -translate-y-0.5'
                      : d.status === 'done'
                        ? 'bg-surface-container-low text-on-surface hover:bg-surface-container'
                        : 'bg-surface-container-low/60 text-on-surface-variant hover:bg-surface-container-low'
                  }`}
                >
                  <span
                    className={`text-[11px] font-semibold ${
                      isSelected ? 'text-primary-fixed' : 'text-on-surface-variant'
                    }`}
                  >
                    {d.key === 'wed' ? 'TODAY' : d.label}
                  </span>
                  <span className="text-[16px] font-bold my-1 tabular-nums">{d.date}</span>
                  <span
                    className={`text-[11px] font-medium tabular-nums ${
                      isSelected ? 'text-inverse-on-surface' : 'text-on-surface-variant'
                    }`}
                  >
                    {d.hours}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Selected Day Context & Weekly Velocity Bar */}
          <div className="mt-4 pt-3 border-t border-surface-container-low">
            <div className="flex flex-wrap justify-between items-center gap-2 text-[12px] font-semibold mb-2">
              <span className="text-on-surface-variant">
                Selected Day Focus: <strong className="text-on-surface">{selectedDay.focus}</strong>
              </span>
              <span className="text-primary tabular-nums">
                Week 3 Velocity: {week3CompletedCount} of {week3.tasks.length} Tasks Done ({week3Pct}%)
              </span>
            </div>
            <div className="w-full bg-surface-container-high h-2 rounded-full overflow-hidden">
              <div
                className="bg-primary h-full rounded-full transition-all duration-500"
                style={{ width: `${week3Pct}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Layout: 12-Col Grid */}
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Primary Column (8 cols): 12-Week Master Curriculum Timeline */}
          <div className="lg:col-span-8 flex flex-col gap-8">
            {monthGroups.map((mg) => {
              const weeksInMonth = roadmapWeeks.filter((w) => w.month === mg.month);
              return (
                <div key={mg.month} className="flex flex-col gap-4">
                  {/* Month Header */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-1">
                    <div className="flex items-center gap-3">
                      <span
                        className={`w-8 h-8 rounded-full font-bold text-[12px] flex items-center justify-center shrink-0 ${mg.badgeBg}`}
                      >
                        {mg.badge}
                      </span>
                      <div>
                        <h2 className="text-[20px] md:text-[22px] font-bold text-on-surface tracking-tight">
                          {mg.title}
                        </h2>
                        <span className="text-[12px] text-on-surface-variant">{mg.subtitle}</span>
                      </div>
                    </div>
                    <span className="text-[12px] font-semibold text-primary bg-surface-container-high px-3 py-1 rounded-lg">
                      {mg.statusText}
                    </span>
                  </div>

                  {/* Vertical Timeline Container */}
                  <div className="relative pl-6 flex flex-col gap-4">
                    <div className="absolute left-2.5 top-3 bottom-3 w-0.5 bg-surface-container-high" />

                    {weeksInMonth.map((wk) => {
                      const isExpanded = !!expandedWeeks[wk.weekNumber];
                      const isActive = wk.status === 'active';
                      const isDone = wk.status === 'completed';

                      return (
                        <div
                          key={wk.weekNumber}
                          className={`relative bg-surface-container-lowest rounded-xl p-5 transition-all ${
                            isActive ? 'shadow-md ring-1 ring-primary/20' : 'shadow-sm hover:shadow-md'
                          }`}
                        >
                          {/* Timeline Node */}
                          <div
                            className={`absolute -left-6 top-5 w-5 h-5 rounded-full flex items-center justify-center shadow-sm ${
                              isDone
                                ? 'bg-tertiary text-on-tertiary'
                                : isActive
                                  ? 'bg-primary text-on-primary ring-4 ring-primary-fixed'
                                  : 'bg-surface-container-high text-on-surface-variant'
                            }`}
                          >
                            {isDone ? (
                              <Check className="w-3 h-3" />
                            ) : wk.weekNumber === 12 ? (
                              <GraduationCap className="w-3 h-3 text-primary" />
                            ) : (
                              <span
                                className={`w-1.5 h-1.5 rounded-full ${
                                  isActive ? 'bg-surface-container-lowest' : 'bg-outline'
                                }`}
                              />
                            )}
                          </div>

                          <div className="flex flex-col gap-3">
                            <div className="flex items-start justify-between gap-3">
                              <div>
                                <div className="flex flex-wrap items-center gap-2 text-[12px] font-semibold mb-1">
                                  <span
                                    className={`uppercase ${
                                      isActive ? 'text-primary font-bold' : 'text-on-surface-variant'
                                    }`}
                                  >
                                    Week {wk.weekNumber}
                                    {isActive ? ' (Current Week)' : wk.weekNumber === 12 ? ' (Capstone)' : ''}
                                  </span>
                                  <span aria-hidden="true">·</span>
                                  <span
                                    className={
                                      isDone
                                        ? 'text-tertiary'
                                        : isActive
                                          ? 'text-primary'
                                          : 'text-on-surface-variant'
                                    }
                                  >
                                    {wk.badgeText}
                                  </span>
                                  <span aria-hidden="true">·</span>
                                  <span className="text-on-surface-variant tabular-nums">
                                    {wk.hoursLogged > 0
                                      ? `${wk.hoursLogged} / ${wk.hoursTarget} hrs logged`
                                      : `${wk.hoursTarget} hrs planned`}
                                  </span>
                                </div>
                                <h3 className="text-[16px] font-bold text-on-surface">
                                  {wk.title}
                                </h3>
                                <p className="text-[14px] text-on-surface-variant mt-0.5">
                                  {wk.subtitle}
                                </p>
                              </div>

                              <div className="flex items-center gap-2 shrink-0">
                                {wk.tCodeBadge && (
                                  <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-secondary-container text-on-secondary-fixed text-[12px] font-mono font-semibold">
                                    <Terminal className="w-3.5 h-3.5" />
                                    {wk.tCodeBadge}
                                  </span>
                                )}
                                {wk.weekNumber === 4 && (
                                  <span className="hidden sm:inline-flex items-center gap-1 px-2 py-1 rounded bg-surface-container-low text-secondary text-[12px] font-semibold">
                                    <HelpCircle className="w-3.5 h-3.5" />
                                    Exam Prep
                                  </span>
                                )}
                                {wk.weekNumber === 5 && (
                                  <span className="hidden sm:inline-flex items-center gap-1 px-2 py-1 rounded bg-secondary-container text-on-secondary-fixed text-[12px] font-semibold">
                                    <FlaskConical className="w-3.5 h-3.5" />
                                    Lab Access
                                  </span>
                                )}
                                <button
                                  type="button"
                                  onClick={() => toggleWeekExpand(wk.weekNumber)}
                                  aria-label={`Toggle Week ${wk.weekNumber} tasks`}
                                  className="p-1.5 rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-colors"
                                >
                                  {isExpanded ? (
                                    <ChevronUp className="w-5 h-5" />
                                  ) : (
                                    <ChevronDown className="w-5 h-5" />
                                  )}
                                </button>
                              </div>
                            </div>

                            {/* Expanded Tasks */}
                            {isExpanded && (
                              <div className="flex flex-col gap-2 bg-surface-container-low p-3.5 rounded-lg">
                                <div className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider">
                                  Daily Curriculum Tasks (Click to Toggle):
                                </div>
                                {wk.tasks.map((task) => {
                                  const taskDone = task.status === 'completed';
                                  const taskActive = task.status === 'active';
                                  return (
                                    <div
                                      key={task.id}
                                      className={`flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-2.5 rounded-lg transition-colors ${
                                        taskActive
                                          ? 'bg-surface-container-high shadow-sm'
                                          : 'bg-surface-container-lowest'
                                      }`}
                                    >
                                      <button
                                        type="button"
                                        onClick={() => toggleRoadmapTask(wk.weekNumber, task.id)}
                                        className="flex items-start sm:items-center gap-2.5 text-left min-w-0"
                                      >
                                        {taskDone ? (
                                          <CheckSquare className="w-5 h-5 text-tertiary shrink-0 mt-0.5 sm:mt-0" />
                                        ) : (
                                          <Square
                                            className={`w-5 h-5 shrink-0 mt-0.5 sm:mt-0 ${
                                              taskActive ? 'text-primary' : 'text-outline'
                                            }`}
                                          />
                                        )}
                                        <div className="flex flex-col min-w-0">
                                          <span
                                            className={`text-[14px] font-semibold ${
                                              taskDone
                                                ? 'line-through text-on-surface-variant'
                                                : 'text-on-surface'
                                            }`}
                                          >
                                            {task.day}: {task.title}
                                          </span>
                                          <span
                                            className={`text-[12px] ${
                                              taskActive
                                                ? 'text-primary font-medium'
                                                : 'text-on-surface-variant'
                                            }`}
                                          >
                                            {task.subtitle}
                                          </span>
                                        </div>
                                      </button>

                                      <div className="flex items-center gap-2.5 shrink-0 pl-7 sm:pl-0">
                                        <span className="text-[12px] text-on-surface-variant tabular-nums">
                                          {task.hours}
                                        </span>
                                        {taskActive ? (
                                          <button
                                            type="button"
                                            onClick={handleResumeDay4}
                                            className="px-2.5 py-1 bg-primary text-on-primary rounded text-[12px] font-semibold hover:bg-primary-container transition-colors flex items-center gap-1 whitespace-nowrap"
                                          >
                                            <span>Resume Lesson</span>
                                            <ArrowRight className="w-3.5 h-3.5" />
                                          </button>
                                        ) : (
                                          <span
                                            className={`text-[11px] font-bold ${
                                              taskDone ? 'text-tertiary' : 'text-on-surface-variant'
                                            }`}
                                          >
                                            {taskDone ? 'Completed' : 'Pending'}
                                          </span>
                                        )}
                                      </div>
                                    </div>
                                  );
                                })}
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Sidebar (4 cols) */}
          <aside className="lg:col-span-4 flex flex-col gap-5 lg:sticky lg:top-20">
            {/* 90-Day Completion Rate */}
            <div className="bg-surface-container-lowest rounded-xl p-6 shadow-sm flex flex-col items-center text-center">
              <div className="flex items-center justify-between w-full mb-2">
                <span className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider">
                  90-Day Completion Rate
                </span>
                <span className="text-[11px] font-semibold text-primary">Active</span>
              </div>

              <div className="my-2">
                <ProgressRing
                  percent={completionPct}
                  size={144}
                  strokeWidth={11}
                  trackClassName="text-surface-container-high"
                  indicatorClassName="text-primary"
                  textClassName="text-[28px] font-bold text-on-surface"
                />
              </div>

              <p className="text-[13px] text-on-surface-variant mt-2">
                On track for <strong className="text-on-surface">July 15, 2025</strong> (2 days
                ahead of target).
              </p>

              <div className="w-full bg-surface-container-low rounded-lg p-3 mt-4 text-left flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-tertiary-fixed flex items-center justify-center text-tertiary-container shrink-0">
                  <ClipboardCheck className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[12px] font-bold text-on-surface">Pace Tracker: Optimal</div>
                  <div className="text-[11px] text-on-surface-variant">
                    Recommended: 1.5 hrs daily study
                  </div>
                </div>
              </div>
            </div>

            {/* Weekly Study Cadence */}
            <div className="bg-surface-container-lowest rounded-xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-[16px] font-bold text-on-surface">Weekly Study Cadence</h3>
                  <p className="text-[12px] text-on-surface-variant">Hours logged per week</p>
                </div>
                <span className="text-[12px] font-semibold text-primary tabular-nums">
                  Total: {totalHours} hrs
                </span>
              </div>

              <div className="h-32 flex items-end justify-between gap-2 pt-2 px-1">
                {PROGRESS_WEEKLY_CADENCE.map((bar) => (
                  <div key={bar.week} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                    <div
                      className={`w-full rounded-t transition-all ${
                        bar.status === 'done' || bar.status === 'teal'
                          ? 'bg-primary'
                          : bar.status === 'current'
                            ? 'bg-primary-container'
                            : 'bg-surface-container-high'
                      }`}
                      style={{ height: `${bar.heightPct}%` }}
                      title={`${bar.week}: ${bar.hours}h`}
                    />
                    <span
                      className={`text-[11px] tabular-nums ${
                        bar.status === 'current'
                          ? 'text-primary font-bold'
                          : 'text-on-surface-variant'
                      }`}
                    >
                      {bar.week}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex justify-between items-center text-[12px] text-on-surface-variant mt-3 pt-2 border-t border-surface-container-low">
                <span>Target: ~8.0 hrs/wk</span>
                <span className="text-tertiary font-semibold tabular-nums">Consistency: 96%</span>
              </div>
            </div>

            {/* EWM Level 1 Competencies */}
            <div className="bg-surface-container-lowest rounded-xl p-5 shadow-sm flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-secondary-container flex items-center justify-center text-on-secondary-fixed shrink-0">
                  <ClipboardCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-[16px] font-bold text-on-surface">EWM Level 1 Competencies</h4>
                  <p className="text-[12px] text-on-surface-variant">
                    Checklist for source-grounded practice
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-2 text-[13px]">
                <div className="flex items-center justify-between py-1">
                  <span className="text-on-surface">Warehouse Org Structure</span>
                  <span className="text-tertiary font-bold text-[12px]">Passed</span>
                </div>
                <div className="flex items-center justify-between py-1">
                  <span className="text-on-surface">Storage Bin Architecture</span>
                  <span className="text-tertiary font-bold text-[12px]">Passed</span>
                </div>
                <div className="flex items-center justify-between py-1">
                  <span className="text-on-surface">OBYC Account Determination</span>
                  <span className="text-primary font-bold text-[12px]">Learning</span>
                </div>
                <div className="flex items-center justify-between py-1">
                  <span className="text-on-surface-variant">Inbound Goods Receipt (/SCWM/PRDI)</span>
                  <span className="text-outline text-[12px]">Upcoming</span>
                </div>
                <div className="flex items-center justify-between py-1">
                  <span className="text-on-surface-variant">Outbound Wave Processing</span>
                  <span className="text-outline text-[12px]">Upcoming</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => navigate('progress')}
                className="mt-1 py-2 px-4 bg-surface-container-low hover:bg-surface-container text-primary text-[14px] font-semibold rounded-lg transition-colors flex items-center justify-center gap-1"
              >
                <span>View Full Competency Matrix</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Mentor Support */}
            <button
              type="button"
              onClick={() =>
                showToast('Mentor sync request sent for OBYC & EWM review', 'info')
              }
              className="bg-surface-container-high hover:bg-surface-container-highest transition-colors rounded-xl p-4 flex items-center gap-3 text-left"
            >
              <div className="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center shrink-0">
                <Headphones className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="text-[15px] font-bold text-on-surface truncate">
                  SAP Mentor Support
                </div>
                <p className="text-[12px] text-on-surface-variant">
                  Questions about OBYC mapping? Request a 15-min sync.
                </p>
              </div>
            </button>
          </aside>
        </div>
      </div>
    </div>
  );
}
