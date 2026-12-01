import { useState, useMemo, useRef } from 'react';
import {
  Home,
  Download,
  Upload,
  FileJson,
  Share2,
  CalendarCheck,
  Clock,
  Flame,
  BadgeCheck,
  Terminal,
  Receipt,
  Lightbulb,
  ArrowRight,
  BookOpen,
  TrendingUp,
  Trophy,
  Package,
  Zap,
  Lock,
  Plus,
  HelpCircle,
} from 'lucide-react';
import { useLearning } from '../context/LearningContext';
import { ProgressRing } from '../components/ProgressRing';
import { ModuleIcon } from '../components/IconHelper';
import { StudyTimerCard } from '../components/StudyTimerCard';
import {
  PROGRESS_WEEKLY_CADENCE,
  EARNED_BADGES,
  STUDY_HEATMAP_WEEKS,
  DIAGNOSTIC_DOMAINS,
} from '../data/curriculumData';

type ModuleTrackFilter = 'all' | 'active' | 'upcoming';

export function ProgressPage() {
  const {
    modules,
    roadmapWeeks,
    extraLoggedHours,
    logStudyHours,
    navigate,
    openLessonModal,
    showToast,
    copyToClipboard,
    exportBackupSnapshot,
    importBackupSnapshot,
  } = useLearning();

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [trackFilter, setTrackFilter] = useState<ModuleTrackFilter>('all');
  const [selectedHeatCell, setSelectedHeatCell] = useState<{
    day: string;
    hours: number;
  }>({ day: 'Thu May 22 (Today)', hours: 1.5 });

  const doneTasks = roadmapWeeks.reduce(
    (acc, wk) => acc + wk.tasks.filter((t) => t.status === 'completed').length,
    0
  );
  const overallLessonsDone = Math.min(52, 3 + doneTasks);
  const overallPct = Math.round((overallLessonsDone / 52) * 100);
  const totalHoursInvested = Number((42.5 + extraLoggedHours).toFixed(1));
  const hoursPct = Math.min(100, Number(((totalHoursInvested / 135) * 100).toFixed(1)));

  // 8 Enterprise learning tracks matching Progress analytics layout
  const trackedModules = useMemo(() => {
    const orderedIds = ['EWM', 'MM', 'FI', 'SD', 'BASIS', 'WM', 'PP', 'QM'];
    return orderedIds
      .map((id) => modules.find((m) => m.id === id))
      .filter((m): m is NonNullable<typeof m> => Boolean(m))
      .filter((mod) => {
        if (trackFilter === 'active') return mod.progress >= 30;
        if (trackFilter === 'upcoming') return mod.progress < 30;
        return true;
      });
  }, [modules, trackFilter]);

  const handleExportReport = () => {
    const report = [
      `LEARNING HUB FOR SYED — 90-DAY SAP PROGRESS REPORT`,
      `=================================================`,
      `Overall Completion: ${overallPct}% (${overallLessonsDone}/52 lessons)`,
      `Time Invested: ${totalHoursInvested} hrs / 135 hrs goal`,
      `Consistency Streak: 14 Days`,
      `Practice Review Index: ${overallPct}% (SAP EWM Level 1 Track)`,
      ``,
      `MODULE BREAKDOWN:`,
      ...trackedModules.map(
        (m) => `- ${m.fullName}: ${m.progress}% (${m.completedLessons}/${m.lessonsCount} lessons, ${m.hoursLogged} hrs)`
      ),
    ].join('\n');

    const blob = new Blob([report], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Syed_SAP_Progress_Report.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast('Exported Syed SAP Progress Report', 'success');
  };

  const handleShareCertificateStatus = () => {
    copyToClipboard(
      `Syed — SAP & SAP EWM Level 1 Progress: ${overallPct}% complete, ${totalHoursInvested} hrs invested, 14-day streak.`,
      'certificate summary'
    );
  };

  const handleResumeRecommendedLesson = () => {
    const fiModule = modules.find((m) => m.id === 'FI');
    const obycLesson = fiModule?.units[0]?.lessons[1];
    if (fiModule && obycLesson) {
      openLessonModal(obycLesson, 'FI-MM', 'Automatic Account Determination');
    }
  };

  const renderBadgeIcon = (icon: string) => {
    switch (icon) {
      case 'trophy':
        return <Trophy className="w-5 h-5" />;
      case 'flame':
        return <Flame className="w-5 h-5" />;
      case 'package':
        return <Package className="w-5 h-5" />;
      case 'zap':
        return <Zap className="w-5 h-5" />;
      default:
        return <Lock className="w-4 h-4" />;
    }
  };

  return (
    <div className="flex flex-col w-full">
      {/* 1. Header Backdrop */}
      <div className="w-full bg-surface-container-low px-4 sm:px-6 py-6 shadow-sm">
        <div className="max-w-7xl mx-auto flex flex-col gap-4">
          {/* Breadcrumb & Utility Actions */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-1.5 text-[12px] font-semibold text-on-surface-variant"
            >
              <button
                type="button"
                onClick={() => navigate('home')}
                className="hover:text-primary transition-colors flex items-center gap-1"
              >
                <Home className="w-3.5 h-3.5" />
                <span>Home</span>
              </button>
              <span className="text-outline-variant">/</span>
              <span className="text-on-surface">Progress &amp; Analytics</span>
            </nav>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={exportBackupSnapshot}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-surface-container-lowest text-on-surface text-[13px] font-semibold shadow-sm hover:bg-surface-container transition-colors"
              >
                <FileJson className="w-4 h-4 text-tertiary" />
                <span>Backup JSON</span>
              </button>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-surface-container-lowest text-on-surface text-[13px] font-semibold shadow-sm hover:bg-surface-container transition-colors"
              >
                <Upload className="w-4 h-4 text-primary" />
                <span>Restore JSON</span>
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept=".json,application/json"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (!file) return;
                  const reader = new FileReader();
                  reader.onload = () => {
                    if (typeof reader.result === 'string') {
                      importBackupSnapshot(reader.result);
                    }
                  };
                  reader.readAsText(file);
                  e.target.value = '';
                }}
              />
              <button
                type="button"
                onClick={handleExportReport}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-surface-container-lowest text-on-surface text-[13px] font-semibold shadow-sm hover:bg-surface-container transition-colors"
              >
                <Download className="w-4 h-4 text-primary" />
                <span>Export Report (.txt)</span>
              </button>
              <button
                type="button"
                onClick={handleShareCertificateStatus}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-primary-container text-on-primary text-[13px] font-semibold shadow-sm hover:bg-primary transition-colors"
              >
                <Share2 className="w-4 h-4" />
                <span>Share Status</span>
              </button>
            </div>
          </div>

          {/* Main Title & Target Dates */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pt-1">
            <div className="flex flex-col gap-1 max-w-3xl">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-primary">
                Syed&apos;s SAP Mastery Roadmap · Cohort 2025-Q2
              </div>
              <h1 className="text-[28px] md:text-[32px] font-bold text-on-surface tracking-tight">
                Syed&apos;s Learning Progress &amp; Analytics
              </h1>
              <p className="text-[15px] text-on-surface-variant">
                Track your 90-day trajectory toward SAP &amp; EWM Level 1 readiness, weekly cadence,
                and earned competencies.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 self-start lg:self-end text-[12px] font-semibold">
              <div className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-secondary-container text-on-secondary-fixed shadow-sm">
                <CalendarCheck className="w-4 h-4 text-primary" />
                <span>Target: July 15, 2025 (2 Days Ahead)</span>
              </div>
              <div className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-tertiary-fixed text-on-tertiary-fixed-variant shadow-sm">
                <Clock className="w-4 h-4" />
                <span>Sprint: Week 3 of 12</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Primary Dashboard Canvas */}
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 py-6 flex flex-col gap-6">
        {/* Top KPI Cards (4 Metrics) */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* Overall Completion */}
          <div className="bg-surface-container-lowest p-5 rounded-xl shadow-sm flex items-center justify-between hover:shadow-md transition-shadow">
            <div className="flex flex-col gap-1">
              <span className="text-[11px] font-semibold text-on-surface-variant uppercase tracking-wide">
                Overall Completion
              </span>
              <div className="flex items-baseline gap-1.5">
                <span className="text-[32px] font-bold text-on-surface tabular-nums leading-none">
                  {overallPct}%
                </span>
                <span className="text-[11px] font-semibold text-on-surface-variant">total</span>
              </div>
              <span className="text-[13px] text-on-surface-variant tabular-nums">
                {overallLessonsDone} of 52 Lessons done
              </span>
            </div>
            <ProgressRing
              percent={overallPct}
              size={64}
              strokeWidth={6}
              trackClassName="text-surface-container-high"
              indicatorClassName="text-primary-container"
              textClassName="text-[12px] font-bold text-primary"
            />
          </div>

          {/* Time Invested */}
          <div className="bg-surface-container-lowest p-5 rounded-xl shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold text-on-surface-variant uppercase tracking-wide">
                Time Invested
              </span>
              <div className="w-8 h-8 rounded-lg bg-surface-container flex items-center justify-center text-primary">
                <Clock className="w-4 h-4" />
              </div>
            </div>
            <div className="mt-2">
              <div className="flex items-baseline gap-1.5">
                <span className="text-[32px] font-bold text-on-surface tabular-nums leading-none">
                  {totalHoursInvested}
                </span>
                <span className="text-[15px] font-semibold text-on-surface-variant">hrs</span>
              </div>
              <div className="w-full bg-surface-container-high h-2 rounded-full mt-2.5 overflow-hidden">
                <div
                  className="bg-primary h-full rounded-full transition-all"
                  style={{ width: `${hoursPct}%` }}
                />
              </div>
              <div className="flex items-center justify-between mt-1.5 text-[11px] font-semibold text-on-surface-variant tabular-nums">
                <span>Goal: 135 hrs ({hoursPct}%)</span>
                <span className="text-primary">Avg 9.2 hrs/wk</span>
              </div>
            </div>
          </div>

          {/* Consistency Streak */}
          <div className="bg-surface-container-lowest p-5 rounded-xl shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold text-on-surface-variant uppercase tracking-wide">
                Consistency Streak
              </span>
              <span className="text-[11px] font-semibold text-primary">Active</span>
            </div>
            <div className="mt-2">
              <div className="flex items-center gap-2">
                <Flame className="w-6 h-6 text-error fill-error/20" />
                <span className="text-[32px] font-bold text-on-surface tabular-nums leading-none">
                  14
                </span>
                <span className="text-[15px] font-semibold text-on-surface-variant">Days</span>
              </div>
              <span className="text-[12px] font-semibold text-primary block mt-2">
                Personal Best!
              </span>
              <p className="text-[11px] text-on-surface-variant mt-0.5">
                Next target: 21 Days (SAP Consistency Shield)
              </p>
            </div>
          </div>

          {/* Practice Review */}
          <div className="bg-surface-container-lowest p-5 rounded-xl shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold text-on-surface-variant uppercase tracking-wide">
                Practice Review
              </span>
              <span className="px-2 py-0.5 rounded bg-tertiary-fixed text-on-tertiary-fixed-variant text-[11px] font-semibold">
                On Track
              </span>
            </div>
            <div className="mt-2">
              <div className="flex items-baseline gap-1.5">
                <span className="text-[32px] font-bold text-tertiary-container tabular-nums leading-none">
                  Practice
                </span>
                <span className="text-[14px] font-semibold text-on-surface-variant">
                  review index
                </span>
              </div>
              <span className="text-[12px] font-semibold text-on-surface block mt-2">
                EWM Foundation In Progress
              </span>
              <div className="flex items-center gap-1 text-on-surface-variant text-[11px] mt-0.5">
                <BadgeCheck className="w-3.5 h-3.5 text-primary" />
                <span>Practice target: scenario and source review</span>
              </div>
            </div>
          </div>
        </section>

        {/* Two-Column Analytics Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* LEFT COLUMN (8 Cols) */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            {/* Recommended Next Lesson Card */}
            <div className="relative bg-gradient-to-r from-surface-container to-surface-container-low p-6 rounded-xl shadow-sm overflow-hidden">
              <div className="relative z-10 flex flex-col gap-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="px-2.5 py-1 rounded bg-primary text-on-primary text-[11px] font-semibold tracking-wider uppercase">
                    Recommended Next Step · Week 3 Day 4
                  </span>
                  <span className="text-[11px] font-semibold text-on-secondary-container bg-surface-container-highest px-2.5 py-0.5 rounded tabular-nums">
                    Estimated 45 Mins
                  </span>
                </div>

                <div className="flex flex-col gap-1.5">
                  <h2 className="text-[20px] md:text-[22px] font-bold text-on-surface">
                    Lesson 14: FI-MM Automatic Account Determination (OBYC)
                  </h2>
                  <div className="flex flex-wrap items-center gap-4 text-on-surface-variant text-[13px]">
                    <span className="flex items-center gap-1.5">
                      <Terminal className="w-4 h-4 text-primary" />
                      Hands-on T-Code drill: OBYC, OMJJ
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Receipt className="w-4 h-4 text-primary" />
                      Valuation Class &amp; Posting Keys (BSX, WRX, PRD)
                    </span>
                  </div>
                </div>

                <div className="bg-surface-container-lowest p-3.5 rounded-lg flex items-start gap-2.5 shadow-xs">
                  <Lightbulb className="w-5 h-5 text-tertiary shrink-0 mt-0.5" />
                  <p className="text-[13px] text-on-surface">
                    <strong className="text-tertiary">Architectural Insight:</strong> Crucial
                    foundational knowledge for EWM goods receipt to ERP finance reconciliation.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <button
                    type="button"
                    onClick={handleResumeRecommendedLesson}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary-container text-on-primary text-[14px] font-semibold shadow-sm hover:bg-primary transition-colors"
                  >
                    <span>Resume Lesson Now</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('sap-learning')}
                    className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-primary hover:underline"
                  >
                    <span>View Lesson Syllabus</span>
                    <BookOpen className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Study Cadence & Weekly Hours Logged */}
            <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm flex flex-col gap-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h3 className="text-[18px] font-semibold text-on-surface">
                    Study Cadence &amp; Weekly Hours Logged
                  </h3>
                  <p className="text-[13px] text-on-surface-variant">
                    Measured against target cadence of 8.5 hours/week
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => logStudyHours(1.0, 'Week 3 sprint')}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-primary-fixed text-on-primary-fixed hover:bg-primary hover:text-on-primary text-[12px] font-semibold transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Log 1.0h Study</span>
                  </button>
                  <span className="bg-surface-container px-2.5 py-1 rounded text-on-surface text-[11px] font-semibold">
                    Last 6 Weeks
                  </span>
                </div>
              </div>

              {/* Chart Area */}
              <div className="pt-4 pb-1 relative">
                <div className="absolute left-6 right-0 top-[35%] h-px bg-outline-variant/70 pointer-events-none flex items-center justify-end">
                  <span className="text-[10px] font-semibold text-outline px-1.5 bg-surface-container-lowest -mt-4 tabular-nums">
                    Target 8.5h
                  </span>
                </div>

                <div className="h-56 flex items-end justify-between pl-4 pr-2 gap-3">
                  {PROGRESS_WEEKLY_CADENCE.map((bar) => {
                    const isCurrent = bar.status === 'current';
                    const displayHours = isCurrent
                      ? Number((bar.hours + extraLoggedHours).toFixed(1))
                      : bar.hours;
                    const displayHeight = isCurrent
                      ? Math.min(95, Math.round((displayHours / 11) * 100))
                      : bar.heightPct;
                    const displayPct = isCurrent
                      ? `${Math.round((displayHours / 8.5) * 100)}% (Thu)`
                      : bar.pctLabel;

                    const barColor =
                      bar.status === 'done'
                        ? 'bg-primary'
                        : bar.status === 'teal'
                          ? 'bg-tertiary-container'
                          : isCurrent
                            ? 'bg-primary-container'
                            : 'bg-surface-container-high';

                    return (
                      <div
                        key={bar.week}
                        className={`flex-1 flex flex-col items-center gap-1.5 h-full justify-end ${
                          bar.status === 'planned' ? 'opacity-65' : ''
                        }`}
                      >
                        <div className="flex flex-col items-center">
                          {isCurrent && (
                            <span className="px-1.5 py-0.5 rounded bg-secondary-fixed text-on-secondary-fixed text-[10px] font-bold mb-0.5">
                              Now
                            </span>
                          )}
                          <span className="text-[11px] font-semibold text-on-surface tabular-nums">
                            {displayHours}h
                          </span>
                        </div>
                        <div
                          className={`w-full max-w-[42px] rounded-t-lg transition-all duration-300 shadow-sm ${barColor}`}
                          style={{ height: `${displayHeight}%` }}
                        />
                        <div className="text-center">
                          <span
                            className={`text-[12px] font-bold block ${
                              isCurrent ? 'text-primary' : 'text-on-surface'
                            }`}
                          >
                            {bar.week}
                          </span>
                          <span className="text-[10px] font-semibold text-on-surface-variant tabular-nums">
                            {displayPct}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="bg-surface-container-low p-3.5 rounded-lg flex items-center justify-between text-on-surface text-[13px]">
                <div className="flex items-center gap-2.5">
                  <TrendingUp className="w-4 h-4 text-primary shrink-0" />
                  <span>
                    <strong>Pacing is +1.2 hrs above baseline.</strong> At this current sprint
                    velocity, Syed is scheduled to finish curriculum <strong>4 days early</strong>.
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => navigate('roadmap')}
                  className="text-[12px] font-semibold text-primary hover:underline shrink-0 hidden md:block ml-3"
                >
                  Adjust Goal Pace
                </button>
              </div>
            </div>

            {/* Module-Wise Progress Breakdown */}
            <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm flex flex-col gap-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h3 className="text-[18px] font-semibold text-on-surface">
                    Module-Wise Progress &amp; Competencies
                  </h3>
                  <p className="text-[13px] text-on-surface-variant">
                    8 Enterprise learning tracks organized by Level 1 prerequisites
                  </p>
                </div>

                <div className="flex items-center gap-1 bg-surface-container-low p-1 rounded-lg w-fit">
                  {(
                    [
                      { key: 'all', label: 'All Modules (8)' },
                      { key: 'active', label: 'Active' },
                      { key: 'upcoming', label: 'Upcoming' },
                    ] as const
                  ).map((f) => (
                    <button
                      key={f.key}
                      type="button"
                      onClick={() => setTrackFilter(f.key)}
                      className={`px-3 py-1 rounded text-[12px] font-semibold transition-colors ${
                        trackFilter === f.key
                          ? 'bg-surface-container-lowest text-primary shadow-xs'
                          : 'text-on-surface-variant hover:text-on-surface'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-2.5">
                {trackedModules.map((mod) => {
                  const isEwm = mod.id === 'EWM';
                  const lessonsLeft = Math.max(0, mod.lessonsCount - mod.completedLessons);
                  return (
                    <div
                      key={mod.id}
                      className={`p-4 rounded-xl transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs ${
                        isEwm
                          ? 'bg-surface-container-low hover:bg-surface-container'
                          : 'bg-surface-container-lowest hover:bg-surface-container-low border border-surface-container'
                      }`}
                    >
                      <div className="flex items-start gap-3 min-w-0 max-w-sm">
                        <div
                          className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                            isEwm
                              ? 'bg-tertiary-fixed text-on-tertiary-fixed-variant'
                              : mod.progress >= 50
                                ? 'bg-secondary-container text-on-secondary-fixed'
                                : 'bg-surface-container text-secondary'
                          }`}
                        >
                          <ModuleIcon name={mod.iconName} className="w-5 h-5" />
                        </div>
                        <div className="flex flex-col min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-[15px] font-semibold text-on-surface truncate">
                              SAP {mod.code} ({mod.name})
                            </span>
                            {isEwm && (
                              <span className="px-1.5 py-0.5 rounded bg-tertiary text-on-tertiary text-[10px] font-semibold">
                                Primary Focus
                              </span>
                            )}
                          </div>
                          <span className="text-[12px] text-on-surface-variant tabular-nums">
                            {mod.category} · {mod.completedLessons} / {mod.lessonsCount} lessons (
                            {mod.hoursLogged.toFixed(1)} hrs)
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-4">
                        <div className="w-36 flex flex-col gap-1">
                          <div className="flex justify-between text-[11px] font-semibold tabular-nums">
                            <span className={isEwm ? 'text-tertiary' : 'text-primary'}>
                              {mod.progress}%
                            </span>
                            <span className="text-on-surface-variant">{lessonsLeft} left</span>
                          </div>
                          <div className="w-full bg-surface-container-highest h-2 rounded-full overflow-hidden">
                            <div
                              className={`h-full rounded-full ${
                                isEwm
                                  ? 'bg-tertiary-container'
                                  : mod.progress >= 30
                                    ? 'bg-primary'
                                    : 'bg-secondary'
                              }`}
                              style={{ width: `${mod.progress}%` }}
                            />
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            isEwm
                              ? navigate('sap-ewm')
                              : navigate('module-detail', mod.id)
                          }
                          className={`px-3.5 py-1.5 rounded-lg text-[12px] font-semibold shrink-0 transition-colors ${
                            isEwm
                              ? 'bg-tertiary-container text-on-tertiary hover:opacity-90'
                              : mod.progress >= 50
                                ? 'bg-surface-container text-primary hover:bg-primary hover:text-on-primary'
                                : 'bg-surface-container-low text-on-surface hover:bg-surface-container'
                          }`}
                        >
                          {mod.progress >= 60 ? 'Continue' : mod.progress >= 30 ? 'Review' : 'Explore'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN (4 Cols) */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            {/* Focus Session Timer & Daily Goal Tracker */}
            <StudyTimerCard />

            {/* Earned Badges */}
            <div className="bg-surface-container-lowest p-5 rounded-xl shadow-sm flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-[17px] font-semibold text-on-surface">Earned Badges</h3>
                  <p className="text-[12px] font-semibold text-on-surface-variant">
                    4 of 6 Milestones Unlocked
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-2.5">
                {EARNED_BADGES.map((badge) => (
                  <div
                    key={badge.id}
                    className={`p-3 rounded-lg flex items-center gap-3 ${
                      badge.unlocked
                        ? 'bg-surface-container-low'
                        : 'bg-surface-container-highest/50 opacity-65'
                    }`}
                  >
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${badge.accent}`}
                    >
                      {renderBadgeIcon(badge.icon)}
                    </div>
                    <div className="flex flex-col min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[14px] font-semibold text-on-surface truncate">
                          {badge.title}
                        </span>
                        <span className="text-[11px] font-semibold text-outline shrink-0">
                          {badge.date}
                        </span>
                      </div>
                      <span className="text-[11px] text-on-surface-variant truncate">
                        {badge.subtitle}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Daily Study Heatmap */}
            <div className="bg-surface-container-lowest p-5 rounded-xl shadow-sm flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <h3 className="text-[17px] font-semibold text-on-surface">Daily Study Heatmap</h3>
                <span className="text-[11px] font-semibold text-primary">May – Jun</span>
              </div>

              <div className="flex flex-col gap-1.5">
                <div className="grid grid-cols-7 gap-1.5 text-center text-[11px] font-semibold text-on-surface-variant mb-0.5">
                  <span>M</span>
                  <span>T</span>
                  <span>W</span>
                  <span>T</span>
                  <span>F</span>
                  <span>S</span>
                  <span>S</span>
                </div>

                {STUDY_HEATMAP_WEEKS.map((wkRow, wIdx) => (
                  <div key={wIdx} className="grid grid-cols-7 gap-1.5">
                    {wkRow.map((cell) => {
                      const levelClass =
                        cell.level === 4
                          ? 'bg-primary-container'
                          : cell.level === 3
                            ? 'bg-primary'
                            : cell.level === 2
                              ? 'bg-primary-fixed'
                              : cell.level === 1
                                ? 'bg-surface-container-highest'
                                : 'bg-surface-container-low';
                      const isSelected = selectedHeatCell.day === cell.day;

                      return (
                        <button
                          key={cell.day}
                          type="button"
                          onClick={() =>
                            setSelectedHeatCell({ day: cell.day, hours: cell.hours })
                          }
                          title={`${cell.day}: ${cell.hours} hrs`}
                          className={`aspect-square rounded transition-transform hover:scale-105 ${levelClass} ${
                            cell.isToday || isSelected
                              ? 'ring-2 ring-primary ring-offset-1'
                              : ''
                          }`}
                        />
                      );
                    })}
                  </div>
                ))}
              </div>

              <div className="p-2.5 rounded-lg bg-surface-container-low flex items-center justify-between text-[12px]">
                <span className="font-semibold text-on-surface">{selectedHeatCell.day}</span>
                <span className="font-bold text-primary tabular-nums">
                  {selectedHeatCell.hours > 0 ? `${selectedHeatCell.hours} hrs logged` : 'Upcoming'}
                </span>
              </div>

              <div className="flex items-center justify-between text-on-surface-variant text-[11px] pt-1">
                <div className="flex items-center gap-1">
                  <span>Less</span>
                  <span className="w-2.5 h-2.5 rounded-xs bg-surface-container-highest" />
                  <span className="w-2.5 h-2.5 rounded-xs bg-primary-fixed" />
                  <span className="w-2.5 h-2.5 rounded-xs bg-primary" />
                  <span className="w-2.5 h-2.5 rounded-xs bg-primary-container" />
                  <span>More</span>
                </div>
                <div className="flex gap-2.5 font-semibold tabular-nums">
                  <span>Active: 22d</span>
                  <span>Max: 14d</span>
                </div>
              </div>
            </div>

            {/* Diagnostic Readiness */}
            <div className="bg-surface-container-lowest p-5 rounded-xl shadow-sm flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <h3 className="text-[17px] font-semibold text-on-surface">
                  Diagnostic Readiness
                </h3>
                <span className="px-2 py-0.5 rounded bg-tertiary-fixed text-on-tertiary-fixed-variant text-[11px] font-semibold">
                  Level 1 Mock
                </span>
              </div>

              <div className="flex flex-col gap-3">
                {DIAGNOSTIC_DOMAINS.map((dom) => (
                  <div key={dom.id} className="flex flex-col gap-1">
                    <div className="flex justify-between text-[11px] font-semibold">
                      <span className="text-on-surface">{dom.label}</span>
                      <span className="text-primary tabular-nums">{dom.score}%</span>
                    </div>
                    <div className="w-full bg-surface-container h-1.5 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${dom.color}`}
                        style={{ width: `${dom.score}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() => navigate('practice')}
                className="w-full py-2.5 px-4 rounded-lg bg-surface-container text-primary text-[13px] font-semibold hover:bg-primary hover:text-on-primary transition-colors flex items-center justify-center gap-2 shadow-xs"
              >
                <HelpCircle className="w-4 h-4" />
                <span>Take Practice Diagnostic Quiz</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
