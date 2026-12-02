import { useState } from 'react';
import {
  Play,
  Calendar,
  CheckCircle2,
  Clock,
  ArrowRight,
  PlayCircle,
  Zap,
  BookOpen,
} from 'lucide-react';
import { useLearning } from '../context/LearningContext';
import { ModuleIcon } from '../components/IconHelper';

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

  // Compute dynamic overall progress
  const totalTasks = roadmapWeeks.reduce((acc, wk) => acc + wk.tasks.length, 0);
  const doneTasks = roadmapWeeks.reduce(
    (acc, wk) => acc + wk.tasks.filter((t) => t.status === 'completed').length,
    0
  );
  const overallLessonsDone = Math.min(52, 3 + doneTasks);
  const overallPct = Math.round((overallLessonsDone / 52) * 100);

  const featuredModuleIds = ['EWM', 'MM', 'FI', 'SD'];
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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 flex flex-col w-full gap-8">
      {/* ===== HEADER + PROGRESS OVERVIEW ===== */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-5xl font-bold mb-2">Master SAP EWM</h1>
          <p className="text-lg text-on-surface-variant">90-day journey: SAP basics → EWM expert</p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
          <div className="flex flex-col gap-1 text-right">
            <span className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">Overall Progress</span>
            <span className="text-4xl font-bold text-primary">{overallPct}%</span>
          </div>
          <div className="w-32 h-32 rounded-full bg-gradient-to-br from-primary to-primary-fixed flex items-center justify-center shadow-lg relative">
            <div className="text-center">
              <span className="text-2xl font-bold text-on-primary">{overallLessonsDone}</span>
              <span className="text-xs text-on-primary/80 block">of 52</span>
            </div>
          </div>
        </div>
      </section>

      {/* ===== QUICK ACTIONS ===== */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Continue Learning */}
        <button
          onClick={handleContinueFeaturedLesson}
          className="text-left rounded-2xl bg-gradient-to-br from-primary to-primary-fixed text-on-primary p-8 shadow-lg hover:shadow-xl transition-all group overflow-hidden relative"
        >
          <div className="absolute inset-0 bg-on-primary/10 opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-4">
              <PlayCircle className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
              <span className="text-sm font-bold uppercase tracking-wider">Continue</span>
            </div>
            <h3 className="text-2xl font-bold mb-2">SAP Organizational Structure</h3>
            <p className="text-on-primary/90 mb-4">Module: SAP Foundations · 18 mins left</p>
            <div className="w-full h-2 rounded-full bg-on-primary/20 overflow-hidden">
              <div className="h-full bg-on-primary rounded-full" style={{ width: '65%' }} />
            </div>
          </div>
        </button>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-4">
          <div className="rounded-xl bg-surface-container-lowest border border-outline-variant p-6 text-center">
            <div className="text-3xl font-bold text-primary mb-2">{doneTasks}</div>
            <div className="text-sm text-on-surface-variant">Tasks Done</div>
          </div>
          <div className="rounded-xl bg-surface-container-lowest border border-outline-variant p-6 text-center">
            <div className="text-3xl font-bold text-secondary mb-2">{totalTasks - doneTasks}</div>
            <div className="text-sm text-on-surface-variant">Remaining</div>
          </div>
          <div className="rounded-xl bg-surface-container-lowest border border-outline-variant p-6 text-center">
            <div className="text-3xl font-bold text-tertiary mb-2">🔥 9</div>
            <div className="text-sm text-on-surface-variant">Day Streak</div>
          </div>
          <div className="rounded-xl bg-surface-container-lowest border border-outline-variant p-6 text-center">
            <div className="text-3xl font-bold text-primary mb-2">{doneChecklistCount}/{dailyChecklist.length}</div>
            <div className="text-sm text-on-surface-variant">Today Done</div>
          </div>
        </div>
      </section>

      {/* ===== TODAY'S CHECKLIST ===== */}
      <section className="rounded-2xl bg-surface-container-lowest border border-outline-variant p-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Today's Study Plan</h2>
          <span className="text-sm font-bold text-primary">{doneChecklistCount} of {dailyChecklist.length} done</span>
        </div>
        
        <div className="flex flex-col gap-3">
          {dailyChecklist.map((item) => (
            <label
              key={item.id}
              className="flex items-center gap-4 p-4 rounded-lg bg-surface-container-low cursor-pointer hover:bg-surface-container transition-all group"
            >
              <input
                type="checkbox"
                checked={item.done}
                onChange={() => toggleDailyChecklistItem(item.id)}
                className="w-6 h-6 accent-primary rounded cursor-pointer shrink-0"
              />
              <span
                className={`text-base font-medium flex-1 ${
                  item.done ? 'text-on-surface-variant line-through' : 'text-on-surface'
                }`}
              >
                {item.text}
              </span>
              {item.done && <CheckCircle2 className="w-6 h-6 text-primary shrink-0" />}
            </label>
          ))}
        </div>
      </section>

      {/* ===== FOCUS MODULES ===== */}
      <section className="flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold">Your Learning Modules</h2>
          <button
            onClick={() => navigate('all-modules')}
            className="text-sm font-bold text-primary hover:underline inline-flex items-center gap-2"
          >
            See all 12 <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {featuredModules.map((mod) => {
            const colorMap: Record<string, string> = {
              EWM: 'from-tertiary to-primary-fixed',
              MM: 'from-secondary to-secondary-fixed',
              FI: 'from-primary to-primary-fixed',
              SD: 'from-tertiary to-tertiary-fixed',
            };

            return (
              <button
                key={mod.id}
                onClick={() =>
                  mod.id === 'EWM'
                    ? navigate('sap-ewm')
                    : navigate('module-detail', mod.id)
                }
                className="text-left rounded-xl p-6 bg-gradient-to-br from-surface-container-lowest to-surface-container-low border border-outline-variant hover:shadow-lg hover:border-primary/50 transition-all group"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${colorMap[mod.id] || colorMap.MM} flex items-center justify-center text-on-primary shadow-lg`}>
                    <ModuleIcon name={mod.iconName} className="w-6 h-6" />
                  </div>
                  <span className={`text-xs font-bold px-2 py-1 rounded ${
                    mod.id === 'EWM' 
                      ? 'bg-tertiary/20 text-tertiary' 
                      : 'bg-primary/20 text-primary'
                  }`}>
                    {mod.id === 'EWM' ? '🎯 FOCUS' : `${mod.progress}%`}
                  </span>
                </div>

                <h3 className="font-bold text-lg mb-1">SAP {mod.code}</h3>
                <p className="text-on-surface-variant text-sm line-clamp-2 mb-4">{mod.description}</p>

                <div className="w-full h-1.5 rounded-full bg-surface-container/50 overflow-hidden">
                  <div
                    className={`h-full rounded-full bg-gradient-to-r ${colorMap[mod.id] || colorMap.MM}`}
                    style={{ width: `${mod.id === 'EWM' ? 15 : mod.progress}%` }}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* ===== 3-MONTH ROADMAP ===== */}
      <section className="flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold">Your 3-Month Roadmap</h2>
          <button
            onClick={() => navigate('roadmap')}
            className="text-sm font-bold text-primary hover:underline inline-flex items-center gap-2"
          >
            Full roadmap <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Phase Tabs */}
        <div className="flex flex-wrap gap-3">
          {(
            [
              { key: 'phase-1', label: 'Month 1: Foundations' },
              { key: 'phase-2', label: 'Month 2: Logistics' },
              { key: 'phase-3', label: 'Month 3: EWM Mastery' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActivePhase(tab.key)}
              className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                activePhase === tab.key
                  ? 'bg-primary text-on-primary shadow-lg'
                  : 'bg-surface-container-lowest text-on-surface border border-outline-variant hover:border-primary'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Phase Weeks */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {phaseWeeks.map((wk) => {
            const isDone = wk.status === 'completed';
            const isActive = wk.status === 'active';
            return (
              <button
                key={wk.weekNumber}
                onClick={() => navigate('roadmap')}
                className={`text-left rounded-xl p-6 transition-all hover:shadow-lg ${
                  isActive
                    ? 'bg-primary/15 border-2 border-primary'
                    : isDone
                      ? 'bg-green-500/15 border border-green-500/40'
                      : 'bg-surface-container-lowest border border-outline-variant'
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <span className={`text-xs font-bold uppercase ${isActive ? 'text-primary' : isDone ? 'text-green-600' : 'text-on-surface-variant'}`}>
                    Week {wk.weekNumber}
                  </span>
                  {isDone ? (
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                  ) : isActive ? (
                    <Clock className="w-5 h-5 text-primary animate-pulse" />
                  ) : (
                    <Calendar className="w-5 h-5 text-on-surface-variant" />
                  )}
                </div>

                <h4 className="font-bold mb-3 line-clamp-2">{wk.title}</h4>

                <div className="text-xs text-on-surface-variant space-y-1">
                  {wk.tasks.slice(0, 2).map((t, idx) => (
                    <div key={idx} className="truncate">• {t.title}</div>
                  ))}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* ===== ACTION BUTTONS ===== */}
      <section className="flex flex-col sm:flex-row gap-4">
        <button
          onClick={() => navigate('learning-paths')}
          className="flex-1 px-8 py-4 rounded-xl bg-primary text-on-primary font-bold text-lg hover:shadow-lg transition-all hover:scale-105 inline-flex items-center justify-center gap-2"
        >
          <BookOpen className="w-5 h-5" />
          <span>View All Learning Paths</span>
        </button>
        <button
          onClick={() => navigate('roadmap')}
          className="flex-1 px-8 py-4 rounded-xl bg-secondary text-on-secondary font-bold text-lg hover:shadow-lg transition-all hover:scale-105 inline-flex items-center justify-center gap-2"
        >
          <Calendar className="w-5 h-5" />
          <span>View Full Roadmap</span>
        </button>
      </section>
    </div>
  );
}
