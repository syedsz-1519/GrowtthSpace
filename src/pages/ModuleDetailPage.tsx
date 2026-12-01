import { useState, useMemo, useEffect } from 'react';
import {
  ChevronRight,
  ArrowLeft,
  PlayCircle,
  Download,
  Search,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  Clock,
  Lock,
  Play,
  Terminal,
  Copy,
  Network,
  Flag,
  BookOpen,
  FileText,
  FlaskConical,
  Sparkles,
  Check,
} from 'lucide-react';
import { useLearning } from '../context/LearningContext';
import { ProgressRing } from '../components/ProgressRing';
import { ModuleIcon } from '../components/IconHelper';
import { ModuleExplainerPlayer } from '../components/ModuleExplainerPlayer';
import {
  EWM_PRESS_BOOK_CHAPTER_COUNT,
  EwmPressBookGuide,
} from '../components/EwmPressBookGuide';
import { LessonItem } from '../data/curriculumData';

type DetailTab = 'overview' | 'topics' | 'tcodes' | 'notes' | 'labs' | 'book-guide';
type TopicFilter = 'all' | 'completed' | 'in_progress' | 'locked';

export function ModuleDetailPage() {
  const {
    selectedModuleId,
    getModuleById,
    modules,
    navigate,
    completedLessonIds,
    openLessonModal,
    copyToClipboard,
    showToast,
  } = useLearning();

  const mod = getModuleById(selectedModuleId);
  const [activeTab, setActiveTab] = useState<DetailTab>('topics');
  const [topicFilter, setTopicFilter] = useState<TopicFilter>('all');
  const [topicSearch, setTopicSearch] = useState('');
  const [expandedUnits, setExpandedUnits] = useState<Record<string, boolean>>({});
  const [completedLabs, setCompletedLabs] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (mod.id !== 'EWM' && activeTab === 'book-guide') setActiveTab('topics');
  }, [mod.id, activeTab]);

  const getEffectiveStatus = (lesson: LessonItem): LessonItem['status'] => {
    if (completedLessonIds[lesson.id]) return 'completed';
    if (lesson.status === 'completed' && !completedLessonIds[lesson.id]) return 'in_progress';
    return lesson.status;
  };

  const moduleStats = useMemo(() => {
    const unitLessons = mod.units.flatMap((u) => u.lessons);
    const baseDone = unitLessons.filter((l) => l.status === 'completed').length;
    const currentDone = unitLessons.filter((l) => completedLessonIds[l.id]).length;
    const delta = currentDone - baseDone;

    const totalLessons = mod.lessonsCount;
    const completedCount = Math.max(0, Math.min(totalLessons, mod.completedLessons + delta));
    const percent = delta === 0 ? mod.progress : Math.round((completedCount / totalLessons) * 100);

    const inProgressCount = unitLessons.filter(
      (l) => getEffectiveStatus(l) === 'in_progress' || getEffectiveStatus(l) === 'upcoming'
    ).length;
    const lockedCount = Math.max(0, totalLessons - completedCount - inProgressCount);

    const resumeLesson =
      unitLessons.find((l) => getEffectiveStatus(l) === 'in_progress') ||
      unitLessons.find((l) => getEffectiveStatus(l) === 'upcoming') ||
      unitLessons[0];

    return {
      totalLessons,
      completedCount,
      percent,
      inProgressCount,
      lockedCount,
      unitLessons,
      resumeLesson,
    };
  }, [mod, completedLessonIds]);

  const isUnitExpanded = (unitId: string, idx: number) => {
    if (expandedUnits[unitId] !== undefined) return expandedUnits[unitId];
    return idx <= 1; // expand first two units by default
  };

  const toggleUnit = (unitId: string, idx: number) => {
    const current = isUnitExpanded(unitId, idx);
    setExpandedUnits((prev) => ({ ...prev, [unitId]: !current }));
  };

  const handleDownloadNotes = () => {
    const lines = [
      `LEARNING HUB FOR SYED — ${mod.fullName} CHEAT SHEET`,
      `=============================================================`,
      `Overview: ${mod.overview}`,
      ``,
      `KEY TRANSACTION CODES:`,
      ...mod.quickTcodes.map((t) => `- ${t.code}: ${t.label} — ${t.detail}`),
      ``,
      `NOTES & FORMULAS:`,
      ...mod.notesAndCheatsheets.map((n) => `- [${n.tag}] ${n.title}: ${n.summary} (${n.formulaOrPath})`),
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `SAP_${mod.id}_Study_Notes_Syed.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast(`Downloaded ${mod.code} study notes (.txt)`, 'success');
  };

  const integrationModules = useMemo(() => {
    const targetIds = ['EWM', 'FI', 'SD', 'PP'].filter((id) => id !== mod.id);
    return targetIds
      .map((id) => modules.find((m) => m.id === id))
      .filter((m): m is NonNullable<typeof m> => Boolean(m))
      .slice(0, 4);
  }, [modules, mod.id]);

  const filterCounts = useMemo(() => {
    const lessons = moduleStats.unitLessons;
    return {
      all: lessons.length,
      completed: lessons.filter((l) => getEffectiveStatus(l) === 'completed').length,
      inProgress: lessons.filter(
        (l) => getEffectiveStatus(l) === 'in_progress' || getEffectiveStatus(l) === 'upcoming'
      ).length,
      locked: lessons.filter((l) => getEffectiveStatus(l) === 'locked').length,
    };
  }, [moduleStats.unitLessons, completedLessonIds]);

  const q = topicSearch.trim().toLowerCase();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col w-full">
      {/* 1. Breadcrumbs & Back Navigation */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[12px] font-semibold text-on-surface-variant flex-wrap">
          <button
            type="button"
            onClick={() => navigate('home')}
            className="hover:text-primary transition-colors"
          >
            Home
          </button>
          <ChevronRight className="w-3.5 h-3.5" />
          <button
            type="button"
            onClick={() => navigate('all-modules')}
            className="hover:text-primary transition-colors"
          >
            All Modules
          </button>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-on-surface font-semibold">{mod.fullName}</span>
        </nav>

        <button
          type="button"
          onClick={() => navigate('all-modules')}
          className="inline-flex items-center gap-1.5 text-primary text-[14px] font-semibold hover:underline w-fit"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Modules</span>
        </button>
      </div>

      {/* 2. Module Header / Hero Banner Card */}
      <section className="bg-surface-container-lowest rounded-xl shadow-[0_2px_8px_rgba(29,45,62,0.06)] p-6 mb-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Hero Overview (7 Cols) */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 rounded-xl bg-secondary-container text-primary flex items-center justify-center shrink-0 shadow-sm">
                <ModuleIcon name={mod.iconName} className="w-7 h-7" />
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-[11px] font-semibold text-secondary uppercase tracking-wider">
                  {mod.category} · S/4HANA release-specific SAP Help
                </span>
                <h1 className="text-[24px] md:text-[28px] font-bold text-on-surface tracking-tight">
                  {mod.fullName}
                </h1>
              </div>
            </div>

            <p className="text-[15px] text-on-surface-variant max-w-2xl leading-relaxed">
              {mod.overview}
            </p>

            {/* Clean Typographic Metadata Strip */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[12px] font-semibold text-secondary pt-1">
              <span className="text-primary">{mod.level} Level</span>
              {mod.isCoreFocus && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-tertiary">Core Focus Track</span>
                </>
              )}
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">Est. {mod.estimatedHours} Hours</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{mod.lessonsCount} Lessons</span>
              <span aria-hidden="true">·</span>
              <span className="text-on-surface">SAP Help Referenced</span>
            </div>
          </div>

          {/* Right Overall Module Progress Card (5 Cols) */}
          <div className="lg:col-span-5 bg-surface-container-low rounded-xl p-5 flex flex-col justify-between gap-4 shadow-sm">
            <div className="flex items-center justify-between gap-2">
              <div className="flex flex-col">
                <span className="text-[15px] font-semibold text-on-surface">
                  Curriculum Progress
                </span>
                <span className="text-[11px] font-medium text-on-surface-variant">
                  Syed&apos;s Milestone: Week 4 of 12
                </span>
              </div>
              <span className="px-2.5 py-1 rounded-md bg-primary text-on-primary text-[11px] font-semibold">
                Active Track
              </span>
            </div>

            <div className="flex items-center gap-5">
              <ProgressRing
                percent={moduleStats.percent}
                size={92}
                strokeWidth={8}
                trackClassName="text-surface-container-highest"
                indicatorClassName="text-primary-container"
                textClassName="text-[18px] font-bold text-on-surface"
                sublabel="Complete"
              />

              <div className="flex flex-col gap-1.5 flex-1 min-w-0">
                <div className="flex justify-between items-center text-[12px] font-semibold text-on-surface tabular-nums">
                  <span>
                    {moduleStats.completedCount} of {moduleStats.totalLessons} Lessons
                  </span>
                  <span className="text-on-surface-variant text-[11px]">
                    {moduleStats.inProgressCount} Active · {moduleStats.lockedCount} Locked
                  </span>
                </div>
                <div className="w-full bg-surface-container-highest h-2 rounded-full overflow-hidden">
                  <div
                    className="bg-primary-container h-full rounded-full transition-all duration-500"
                    style={{ width: `${moduleStats.percent}%` }}
                  />
                </div>
                <div className="grid grid-cols-2 gap-2 pt-1 text-[11px] font-semibold text-on-surface-variant tabular-nums">
                  <span>{mod.hoursLogged.toFixed(1)} hrs logged</span>
                  <span className="text-primary">8 Quizzes Passed</span>
                </div>
                <div className="text-[11px] font-semibold text-secondary truncate">
                  Next: {mod.code} Level 1 Practice Diagnostic
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => {
                  if (moduleStats.resumeLesson) {
                    openLessonModal(moduleStats.resumeLesson, mod.code, mod.name);
                  }
                }}
                className="w-full sm:flex-1 py-2.5 px-4 rounded-lg bg-primary-container hover:bg-primary text-on-primary text-[14px] font-semibold flex items-center justify-center gap-2 shadow-sm transition-colors"
              >
                <PlayCircle className="w-4 h-4" />
                <span>Resume Lesson</span>
              </button>
              <button
                type="button"
                onClick={handleDownloadNotes}
                className="w-full sm:w-auto py-2.5 px-4 rounded-lg bg-surface-container-lowest hover:bg-surface-container text-on-surface text-[14px] font-semibold flex items-center justify-center gap-1.5 shadow-sm transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>Notes</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {(mod.id === 'MM' || mod.id === 'HR') && (
        <ModuleExplainerPlayer variant={mod.id === 'HR' ? 'HR' : 'MM'} />
      )}

      {/* 3. Navigation Tabs */}
      <div className="bg-surface-container-lowest rounded-xl shadow-[0_2px_8px_rgba(29,45,62,0.06)] px-4 mb-6">
        <div className="flex items-center gap-5 overflow-x-auto" role="tablist">
          {(
            [
              { key: 'overview', label: 'Overview', count: null },
              { key: 'topics', label: 'Topics', count: moduleStats.unitLessons.length },
              { key: 'tcodes', label: 'T-codes', count: mod.quickTcodes.length },
              { key: 'notes', label: 'Notes & Cheatsheets', count: mod.notesAndCheatsheets.length },
              ...(mod.id === 'EWM'
                ? [{
                    key: 'book-guide' as const,
                    label: 'EWM Book Guide',
                    count: EWM_PRESS_BOOK_CHAPTER_COUNT,
                  }]
                : []),
              { key: 'labs', label: 'Practice Labs', count: mod.practiceLabs.length },
            ] as const
          ).map((tab) => {
            const isActive = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.key)}
                className={`py-4 px-2 text-[14px] font-semibold transition-colors flex items-center gap-2 whitespace-nowrap shrink-0 relative ${
                  isActive
                    ? 'text-primary shadow-[inset_0_-2px_0_0_currentColor]'
                    : 'text-secondary hover:text-on-surface'
                }`}
              >
                <span>{tab.label}</span>
                {tab.count !== null && (
                  <span
                    className={`px-2 py-0.5 rounded-full text-[11px] font-semibold tabular-nums ${
                      isActive
                        ? 'bg-secondary-container text-on-secondary-fixed'
                        : 'bg-surface-container text-secondary'
                    }`}
                  >
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* 4. Main Two-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT COLUMN (8 Cols) */}
        <div className="lg:col-span-8 flex flex-col gap-4">
          {activeTab === 'overview' && (
            <div className="bg-surface-container-lowest rounded-xl shadow-sm p-6 flex flex-col gap-5">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-primary">
                  Module Scope &amp; Learning Focus
                </span>
                <h2 className="text-[20px] font-bold text-on-surface mt-1">
                  Why {mod.fullName} Matters for Syed
                </h2>
                <p className="text-[14px] text-on-surface-variant mt-2 leading-relaxed">
                  {mod.overview}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 rounded-xl bg-surface-container-low">
                  <span className="text-[11px] font-semibold uppercase text-on-surface-variant">
                    Target Hours
                  </span>
                  <p className="text-[20px] font-bold text-on-surface tabular-nums mt-1">
                    {mod.estimatedHours} hrs
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-surface-container-low">
                  <span className="text-[11px] font-semibold uppercase text-on-surface-variant">
                    Core T-Codes
                  </span>
                  <p className="text-[20px] font-bold text-primary tabular-nums mt-1">
                    {mod.quickTcodes.length} Key Codes
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-surface-container-low">
                  <span className="text-[11px] font-semibold uppercase text-on-surface-variant">
                    Units Covered
                  </span>
                  <p className="text-[20px] font-bold text-tertiary tabular-nums mt-1">
                    {mod.units.length} Structured Units
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => setActiveTab('topics')}
                  className="px-4 py-2.5 rounded-lg bg-primary-container text-on-primary text-[14px] font-semibold hover:bg-primary transition-colors inline-flex items-center gap-2"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>Explore Lesson Topics</span>
                </button>
                <button
                  type="button"
                  onClick={() => navigate('practice')}
                  className="px-4 py-2.5 rounded-lg bg-surface-container text-primary text-[14px] font-semibold hover:bg-surface-container-high transition-colors inline-flex items-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Practice {mod.code} Flashcards</span>
                </button>
              </div>
            </div>
          )}

          {activeTab === 'topics' && (
            <>
              {/* Filter & Search Toolbar */}
              <div className="bg-surface-container-lowest rounded-xl shadow-[0_2px_8px_rgba(29,45,62,0.06)] p-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                <div className="flex items-center gap-1.5 flex-wrap">
                  {(
                    [
                      { key: 'all', label: `All Topics (${filterCounts.all})` },
                      { key: 'completed', label: `Completed (${filterCounts.completed})` },
                      { key: 'in_progress', label: `In Progress (${filterCounts.inProgress})` },
                      { key: 'locked', label: `Locked (${filterCounts.locked})` },
                    ] as const
                  ).map((f) => (
                    <button
                      key={f.key}
                      type="button"
                      onClick={() => setTopicFilter(f.key)}
                      className={`px-3.5 py-1.5 rounded-lg text-[12px] font-semibold transition-colors tabular-nums ${
                        topicFilter === f.key
                          ? 'bg-primary text-on-primary'
                          : 'bg-surface-container text-secondary hover:bg-surface-container-high'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>

                <div className="relative min-w-[220px]">
                  <Search className="w-4 h-4 text-secondary absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={topicSearch}
                    onChange={(e) => setTopicSearch(e.target.value)}
                    placeholder="Search lesson or T-code..."
                    className="w-full pl-9 pr-3 py-1.5 rounded-lg bg-surface-container-low text-[13px] text-on-surface placeholder:text-secondary focus:outline-none focus:ring-2 focus:ring-primary/40 shadow-sm"
                  />
                </div>
              </div>

              {/* Unit Accordions */}
              {mod.units.map((unit, uIdx) => {
                const expanded = isUnitExpanded(unit.id, uIdx);
                const unitDoneCount = unit.lessons.filter(
                  (l) => getEffectiveStatus(l) === 'completed'
                ).length;
                const filteredLessons = unit.lessons.filter((lesson) => {
                  const eff = getEffectiveStatus(lesson);
                  const matchesStatus =
                    topicFilter === 'all' ||
                    (topicFilter === 'completed' && eff === 'completed') ||
                    (topicFilter === 'in_progress' &&
                      (eff === 'in_progress' || eff === 'upcoming')) ||
                    (topicFilter === 'locked' && eff === 'locked');
                  const matchesQuery =
                    !q ||
                    lesson.title.toLowerCase().includes(q) ||
                    lesson.tCodes.toLowerCase().includes(q) ||
                    lesson.summary.toLowerCase().includes(q);
                  return matchesStatus && matchesQuery;
                });

                if ((topicFilter !== 'all' || q) && filteredLessons.length === 0) {
                  return null;
                }

                const isCurrentUnit =
                  unitDoneCount < unit.lessons.length &&
                  unit.lessons.some((l) => getEffectiveStatus(l) === 'in_progress');

                return (
                  <div
                    key={unit.id}
                    className="bg-surface-container-lowest rounded-xl shadow-[0_2px_8px_rgba(29,45,62,0.06)] overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => toggleUnit(unit.id, uIdx)}
                      className={`w-full p-5 flex items-center justify-between text-left transition-colors ${
                        isCurrentUnit
                          ? 'bg-secondary-container hover:bg-surface-container-highest'
                          : 'bg-surface-container-low hover:bg-surface-container'
                      }`}
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                            unitDoneCount === unit.lessons.length
                              ? 'bg-primary text-on-primary'
                              : isCurrentUnit
                                ? 'bg-primary-container text-on-primary'
                                : 'bg-surface-container-highest text-secondary'
                          }`}
                        >
                          <ModuleIcon name={unit.iconName} className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <h2 className="text-[17px] font-semibold text-on-surface">
                              {unit.title}
                            </h2>
                            <span className="px-2 py-0.5 rounded-md bg-surface-container text-on-surface-variant text-[11px] font-semibold tabular-nums">
                              {unitDoneCount} / {unit.lessons.length}{' '}
                              {unitDoneCount === unit.lessons.length ? 'Completed' : 'Lessons'}
                            </span>
                          </div>
                          <p className="text-[13px] text-on-surface-variant mt-0.5">
                            {unit.description}
                          </p>
                        </div>
                      </div>
                      {expanded ? (
                        <ChevronUp className="w-5 h-5 text-secondary shrink-0 ml-2" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-secondary shrink-0 ml-2" />
                      )}
                    </button>

                    {expanded && (
                      <div className="p-3.5 flex flex-col gap-1.5">
                        {filteredLessons.map((lesson) => {
                          const eff = getEffectiveStatus(lesson);
                          const isCompleted = eff === 'completed';
                          const isActive = eff === 'in_progress';
                          const isLocked = eff === 'locked';

                          return (
                            <div
                              key={lesson.id}
                              onClick={() => openLessonModal(lesson, mod.code, mod.name)}
                              className={`p-3.5 rounded-lg flex items-center justify-between gap-4 cursor-pointer transition-colors ${
                                isActive
                                  ? 'bg-surface-container-low shadow-sm'
                                  : isLocked
                                    ? 'opacity-80 hover:bg-surface-container-low/60'
                                    : 'hover:bg-surface-container-low'
                              }`}
                            >
                              <div className="flex items-center gap-3.5 min-w-0">
                                {isCompleted ? (
                                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                                ) : isActive ? (
                                  <PlayCircle className="w-5 h-5 text-primary-container shrink-0" />
                                ) : isLocked ? (
                                  <Lock className="w-5 h-5 text-secondary shrink-0" />
                                ) : (
                                  <Clock className="w-5 h-5 text-primary shrink-0" />
                                )}

                                <div className="flex flex-col min-w-0">
                                  <div className="flex items-center gap-2 flex-wrap">
                                    <span className="text-[15px] font-semibold text-on-surface">
                                      {lesson.title}
                                    </span>
                                    {isActive && (
                                      <span className="px-2 py-0.5 rounded bg-primary-fixed text-on-primary-fixed text-[11px] font-semibold">
                                        In Progress
                                      </span>
                                    )}
                                  </div>
                                  <div className="flex items-center gap-1.5 text-[11px] font-medium text-on-surface-variant flex-wrap mt-0.5">
                                    <span className="font-mono text-secondary">{lesson.tCodes}</span>
                                    <span aria-hidden="true">·</span>
                                    <span className="tabular-nums">{lesson.duration}</span>
                                    <span aria-hidden="true">·</span>
                                    <span
                                      className={
                                        isCompleted || isActive
                                          ? 'text-primary font-semibold'
                                          : 'text-secondary'
                                      }
                                    >
                                      {isCompleted
                                        ? 'Completed'
                                        : isActive
                                          ? lesson.pausedAt
                                            ? `Paused at ${lesson.pausedAt}`
                                            : 'In Progress'
                                          : isLocked
                                            ? 'Locked (Click to Preview)'
                                            : 'Active next'}
                                    </span>
                                  </div>
                                </div>
                              </div>

                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  openLessonModal(lesson, mod.code, mod.name);
                                }}
                                className={`px-3.5 py-1.5 rounded-lg text-[12px] font-semibold transition-colors shrink-0 inline-flex items-center gap-1 ${
                                  isActive
                                    ? 'bg-primary-container text-on-primary hover:bg-primary shadow-sm'
                                    : eff === 'upcoming'
                                      ? 'bg-secondary-container text-on-secondary-fixed hover:bg-primary hover:text-on-primary'
                                      : 'bg-surface-container text-on-surface hover:bg-surface-container-high'
                                }`}
                              >
                                {isActive && <Play className="w-3.5 h-3.5 fill-current" />}
                                <span>
                                  {isCompleted
                                    ? 'Review'
                                    : isActive
                                      ? 'Resume'
                                      : isLocked
                                        ? 'Unlock & Start'
                                        : 'Start'}
                                </span>
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </>
          )}

          {activeTab === 'tcodes' && (
            <div className="bg-surface-container-lowest rounded-xl shadow-sm p-6 flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-[18px] font-bold text-on-surface">
                    {mod.code} Transaction Codes Reference
                  </h2>
                  <p className="text-[13px] text-on-surface-variant">
                    Click any T-Code to copy directly to your SAP GUI command field clipboard.
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {mod.quickTcodes.map((tc) => (
                  <button
                    key={tc.code}
                    type="button"
                    onClick={() => copyToClipboard(tc.code, tc.code)}
                    className="text-left p-4 rounded-xl bg-surface-container-low hover:bg-surface-container transition-colors flex flex-col gap-1.5 group"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2.5 py-0.5 rounded bg-surface-container-highest text-primary font-mono text-[13px] font-bold">
                        {tc.code}
                      </span>
                      <Copy className="w-4 h-4 text-secondary opacity-50 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <span className="text-[14px] font-semibold text-on-surface">{tc.label}</span>
                    <p className="text-[12px] text-on-surface-variant">{tc.detail}</p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'notes' && (
            <div className="bg-surface-container-lowest rounded-xl shadow-sm p-6 flex flex-col gap-4">
              <div className="flex items-center justify-between gap-3 flex-wrap">
                <div>
                  <h2 className="text-[18px] font-bold text-on-surface">
                    Notes &amp; Architecture Cheatsheets
                  </h2>
                  <p className="text-[13px] text-on-surface-variant">
                    High-yield process paths, SPRO paths, and exam memory anchors.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleDownloadNotes}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-primary-container text-on-primary text-[13px] font-semibold hover:bg-primary transition-colors"
                >
                  <Download className="w-4 h-4" />
                  <span>Export .TXT Notes</span>
                </button>
              </div>
              <div className="flex flex-col gap-3">
                {mod.notesAndCheatsheets.map((note, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-surface-container-low flex flex-col gap-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[15px] font-semibold text-on-surface flex items-center gap-2">
                        <FileText className="w-4 h-4 text-primary shrink-0" />
                        {note.title}
                      </span>
                      <span className="text-[11px] font-semibold text-tertiary">{note.tag}</span>
                    </div>
                    <p className="text-[13px] text-on-surface-variant leading-relaxed">
                      {note.summary}
                    </p>
                    <div className="flex items-center justify-between bg-surface-container-lowest px-3 py-2 rounded-lg">
                      <span className="font-mono text-[12px] font-semibold text-primary">
                        {note.formulaOrPath}
                      </span>
                      <button
                        type="button"
                        onClick={() => copyToClipboard(note.formulaOrPath, 'Process path')}
                        className="text-[11px] font-semibold text-secondary hover:text-primary"
                      >
                        Copy
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'book-guide' && mod.id === 'EWM' && <EwmPressBookGuide />}

          {activeTab === 'labs' && (
            <div className="bg-surface-container-lowest rounded-xl shadow-sm p-6 flex flex-col gap-4">
              <div>
                <h2 className="text-[18px] font-bold text-on-surface">
                  Hands-On Sandbox Practice Labs
                </h2>
                <p className="text-[13px] text-on-surface-variant">
                  Execute end-to-end flows in your SAP S/4HANA sandbox or jump into the interactive
                  simulator.
                </p>
              </div>
              {mod.practiceLabs.length > 0 ? (
                <div className="flex flex-col gap-3">
                  {mod.practiceLabs.map((lab) => {
                    const isDone = Boolean(completedLabs[lab.id]);
                    return (
                      <div
                        key={lab.id}
                        className="p-4 rounded-xl bg-surface-container-low flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                      >
                        <div className="flex items-start gap-3">
                          <div className="w-9 h-9 rounded-lg bg-primary-fixed text-primary flex items-center justify-center shrink-0">
                            <FlaskConical className="w-4 h-4" />
                          </div>
                          <div>
                            <h3 className="text-[15px] font-semibold text-on-surface">
                              {lab.title}
                            </h3>
                            <p className="font-mono text-[12px] text-primary mt-0.5">{lab.path}</p>
                            <p className="text-[12px] text-on-surface-variant mt-1">
                              {lab.objective} · <span className="tabular-nums">{lab.duration}</span>
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => {
                              setCompletedLabs((p) => ({ ...p, [lab.id]: !p[lab.id] }));
                              showToast(
                                isDone ? 'Lab marked incomplete' : 'Lab marked completed!',
                                'success'
                              );
                            }}
                            className={`px-3.5 py-2 rounded-lg text-[12px] font-semibold transition-colors inline-flex items-center gap-1.5 ${
                              isDone
                                ? 'bg-tertiary text-on-tertiary'
                                : 'bg-surface-container-lowest text-on-surface hover:bg-surface-container'
                            }`}
                          >
                            <Check className="w-3.5 h-3.5" />
                            <span>{isDone ? 'Completed' : 'Mark Done'}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => navigate('practice')}
                            className="px-3.5 py-2 rounded-lg bg-primary-container text-on-primary text-[12px] font-semibold hover:bg-primary transition-colors"
                          >
                            Open Simulator
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="p-6 rounded-xl bg-surface-container-low text-center">
                  <p className="text-[14px] text-on-surface-variant mb-3">
                    Practice labs for {mod.code} are integrated inside the Practice Sandbox module.
                  </p>
                  <button
                    type="button"
                    onClick={() => navigate('practice')}
                    className="px-4 py-2 rounded-lg bg-primary text-on-primary text-[13px] font-semibold"
                  >
                    Go to Practice Sandbox
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* RIGHT SIDEBAR (4 Cols) */}
        <aside className="lg:col-span-4 flex flex-col gap-5">
          {/* Card 1: Essential Quick T-Codes */}
          <div className="bg-surface-container-lowest rounded-xl shadow-[0_2px_8px_rgba(29,45,62,0.06)] p-5">
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-surface-container-low">
              <div className="flex items-center gap-2">
                <Terminal className="w-4 h-4 text-primary" />
                <h3 className="text-[15px] font-semibold text-on-surface">
                  Quick T-Codes ({mod.code})
                </h3>
              </div>
              <span className="text-[11px] font-semibold text-secondary">Click to Copy</span>
            </div>

            <div className="flex flex-col gap-1.5">
              {mod.quickTcodes.map((tc) => (
                <button
                  key={tc.code}
                  type="button"
                  onClick={() => copyToClipboard(tc.code, tc.code)}
                  className="w-full p-2 rounded-lg bg-surface-container-low hover:bg-surface-container transition-colors flex items-center justify-between gap-2 group text-left"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="px-2 py-0.5 rounded bg-surface-container-highest text-primary font-mono text-[11px] font-semibold shrink-0">
                      {tc.code}
                    </span>
                    <span className="text-[13px] text-on-surface truncate">{tc.label}</span>
                  </div>
                  <Copy className="w-3.5 h-3.5 text-secondary opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setActiveTab('tcodes')}
              className="mt-4 inline-flex items-center gap-1 text-[13px] font-semibold text-primary hover:underline"
            >
              <span>View Full T-Code Reference</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Card 2: Cross-Module Integration */}
          <div className="bg-surface-container-lowest rounded-xl shadow-[0_2px_8px_rgba(29,45,62,0.06)] p-5">
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-surface-container-low">
              <div className="flex items-center gap-2">
                <Network className="w-4 h-4 text-tertiary" />
                <h3 className="text-[15px] font-semibold text-on-surface">
                  Cross-Module Integration
                </h3>
              </div>
              <span className="px-2 py-0.5 rounded bg-surface-container text-secondary text-[11px] font-semibold">
                S/4HANA
              </span>
            </div>

            <div className="flex flex-col gap-2">
              {integrationModules.map((rel) => (
                <button
                  key={rel.id}
                  type="button"
                  onClick={() =>
                    rel.id === 'EWM'
                      ? navigate('sap-ewm')
                      : navigate('module-detail', rel.id)
                  }
                  className="w-full text-left p-2.5 rounded-lg hover:bg-surface-container-low transition-colors block"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[14px] font-semibold text-on-surface">
                      SAP {rel.code} ({rel.name.split(' ')[0]})
                    </span>
                    <span className="text-[11px] font-semibold text-primary tabular-nums">
                      {rel.progress}% Done
                    </span>
                  </div>
                  <p className="text-[12px] text-on-surface-variant line-clamp-2">
                    {rel.description}
                  </p>
                  <div className="w-full bg-surface-container-highest h-1.5 rounded-full mt-2 overflow-hidden">
                    <div
                      className="bg-primary h-full rounded-full"
                      style={{ width: `${rel.progress}%` }}
                    />
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Card 3: Syed's Study Goal */}
          <div className="bg-surface-container-lowest rounded-xl shadow-[0_2px_8px_rgba(29,45,62,0.06)] p-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-primary-fixed flex items-center justify-center text-on-primary-fixed shrink-0">
                <Flag className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-[15px] font-semibold text-on-surface">Syed&apos;s Study Goal</h3>
                <span className="text-[11px] font-semibold text-secondary">
                  Target: Level 1 Mastery
                </span>
              </div>
            </div>
            <div className="p-3 rounded-lg bg-surface-container-low mb-4">
              <p className="text-[13px] text-on-surface leading-relaxed">
                &ldquo;Target complete {mod.code} module proficiency by{' '}
                <strong className="font-semibold text-primary">Week 6</strong> before shifting full
                daily focus to SAP EWM Inbound &amp; Outbound warehouse tasks.&rdquo;
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('roadmap')}
              className="w-full py-2.5 px-4 rounded-lg bg-surface-container text-primary text-[13px] font-semibold hover:bg-primary hover:text-on-primary transition-colors"
            >
              Adjust Goal in 90-Day Roadmap
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}
