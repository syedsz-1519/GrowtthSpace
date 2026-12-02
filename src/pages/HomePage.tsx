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
  Zap,
  BookOpen,
  Target,
  Users,
  TrendingUp,
  Star,
  Award,
  Lightbulb,
  Rocket,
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
  const [showAllBenefits, setShowAllBenefits] = useState(false);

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

  const benefits = [
    { icon: Rocket, label: 'Fast-Track Learning', desc: '12 weeks to mastery' },
    { icon: Target, label: 'Goal-Oriented', desc: 'Clear milestones' },
    { icon: BookOpen, label: 'Comprehensive', desc: '350+ topics' },
    { icon: Users, label: 'Community', desc: 'Learn together' },
    { icon: TrendingUp, label: 'Track Progress', desc: 'Real-time analytics' },
    { icon: Award, label: 'Certificates', desc: 'Prove mastery' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 flex flex-col w-full gap-12">
      {/* ===== HERO SECTION - STUNNING DESIGN ===== */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary-container via-primary-fixed to-primary text-on-primary shadow-2xl">
        {/* Animated Background Blobs */}
        <div className="absolute -right-32 -top-32 w-80 h-80 rounded-full bg-on-primary/20 blur-3xl pointer-events-none animate-pulse" />
        <div className="absolute right-0 -bottom-24 w-64 h-64 rounded-full bg-tertiary-fixed/25 blur-3xl pointer-events-none" />
        <div className="absolute -left-20 top-1/2 w-72 h-72 rounded-full bg-primary-fixed/15 blur-3xl pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-8 md:p-12">
          {/* Left Content */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="inline-flex items-center gap-2 w-fit px-4 py-2 rounded-full bg-on-primary/10 backdrop-blur-sm">
              <Zap className="w-4 h-4" />
              <span className="text-sm font-semibold">Welcome back, Syed!</span>
            </div>

            <div className="flex flex-col gap-3">
              <h1 className="text-5xl md:text-6xl font-bold leading-[1.1] tracking-tight text-balance">
                Master <span className="bg-gradient-to-r from-tertiary-fixed to-on-primary bg-clip-text text-transparent">SAP EWM</span> in 90 Days
              </h1>
              <p className="text-lg md:text-xl text-on-primary/90 leading-relaxed max-w-2xl">
                Complete structured learning from SAP basics to warehouse management expert. Real-world scenarios, hands-on labs, and clear progression.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <button
                type="button"
                onClick={handleContinueFeaturedLesson}
                className="inline-flex items-center gap-3 px-7 py-4 rounded-xl bg-surface text-primary font-bold text-lg shadow-lg hover:shadow-xl hover:scale-105 transition-all group"
              >
                <Play className="w-5 h-5 group-hover:translate-x-1 transition-transform fill-current" />
                <span>Start Learning Now</span>
              </button>
              <button
                type="button"
                onClick={() => navigate('learning-paths')}
                className="inline-flex items-center gap-3 px-7 py-4 rounded-xl bg-on-primary/15 text-on-primary font-bold text-lg backdrop-blur-sm border border-on-primary/25 hover:bg-on-primary/25 transition-all group"
              >
                <Target className="w-5 h-5" />
                <span>Explore Paths</span>
              </button>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-on-primary/20">
              <div className="flex flex-col gap-1">
                <span className="text-sm font-semibold text-on-primary/70">Progress</span>
                <span className="text-2xl font-bold">{overallPct}%</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-sm font-semibold text-on-primary/70">Streak</span>
                <span className="text-2xl font-bold">9 Days 🔥</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-sm font-semibold text-on-primary/70">Lessons</span>
                <span className="text-2xl font-bold">{overallLessonsDone}/52</span>
              </div>
            </div>
          </div>

          {/* Right Progress Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-surface-container-lowest/95 backdrop-blur-xl text-on-surface p-8 shadow-2xl border border-on-primary/10">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-primary">YOUR PROGRESS</span>
                  <h3 className="text-2xl font-bold mt-1">3-Month Curriculum</h3>
                </div>
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-primary-fixed flex items-center justify-center shadow-lg">
                  <span className="text-3xl font-bold text-on-primary">{overallPct}%</span>
                </div>
              </div>

              <div className="w-full h-3 rounded-full bg-surface-container/50 overflow-hidden mb-6">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-primary to-primary-fixed transition-all duration-500"
                  style={{ width: `${overallPct}%` }}
                />
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="p-4 rounded-xl bg-primary/10 border border-primary/20">
                  <span className="text-xs font-semibold text-on-surface-variant">Lessons Done</span>
                  <span className="text-2xl font-bold text-primary block mt-2">{overallLessonsDone}</span>
                </div>
                <div className="p-4 rounded-xl bg-secondary/10 border border-secondary/20">
                  <span className="text-xs font-semibold text-on-surface-variant">Remaining</span>
                  <span className="text-2xl font-bold text-secondary block mt-2">{52 - overallLessonsDone}</span>
                </div>
              </div>

              <button
                onClick={() => navigate('learning-paths')}
                className="w-full py-3 rounded-xl bg-primary text-on-primary font-bold hover:shadow-lg transition-all hover:scale-105"
              >
                View Full Path
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ===== BENEFITS SECTION ===== */}
      <section className="flex flex-col gap-8">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-4xl font-bold mb-4">Why Learn Here?</h2>
          <p className="text-lg text-on-surface-variant">Everything you need to become an SAP EWM expert</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, idx) => {
            const Icon = benefit.icon;
            return (
              <div
                key={idx}
                className="p-8 rounded-xl bg-surface-container-lowest border border-outline-variant hover:border-primary hover:shadow-lg transition-all group"
              >
                <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <Icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-bold text-lg mb-2">{benefit.label}</h3>
                <p className="text-on-surface-variant">{benefit.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ===== QUICK STATS GRID ===== */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { icon: Gauge, label: 'Duration', value: '90 Days', color: 'primary' },
          { icon: BookOpen, label: 'Topics', value: '350+', color: 'secondary' },
          { icon: Star, label: 'Rating', value: '4.9★', color: 'tertiary' },
          { icon: TrendingUp, label: 'Success Rate', value: '98%', color: 'primary' },
        ].map((stat, idx) => {
          const Icon = stat.icon;
          const colorMap = {
            primary: 'from-primary to-primary-fixed',
            secondary: 'from-secondary to-secondary-fixed',
            tertiary: 'from-tertiary to-tertiary-fixed',
          };
          return (
            <div
              key={idx}
              className="p-6 rounded-xl bg-gradient-to-br from-surface-container-lowest to-surface-container-low border border-outline-variant hover:shadow-lg transition-all"
            >
              <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${colorMap[stat.color as keyof typeof colorMap]} flex items-center justify-center mb-4 text-on-primary`}>
                <Icon className="w-6 h-6" />
              </div>
              <span className="text-sm font-semibold text-on-surface-variant block">{stat.label}</span>
              <span className="text-3xl font-bold text-on-surface">{stat.value}</span>
            </div>
          );
        })}
      </section>

      {/* ===== CONTINUE LEARNING + CHECKLIST ===== */}
      <section className="grid grid-cols-1 lg:grid-cols-7 gap-6">
        {/* Continue Learning Card */}
        <div className="lg:col-span-3 rounded-2xl bg-surface-container-lowest border border-outline-variant p-8 shadow-lg hover:shadow-xl transition-all">
          <div className="flex items-start justify-between mb-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-primary">Continue</span>
              <h3 className="text-2xl font-bold mt-2">Your Last Lesson</h3>
            </div>
            <PlayCircle className="w-8 h-8 text-primary" />
          </div>

          <div className="mb-6">
            <h4 className="text-lg font-semibold mb-2">SAP Organizational Structure</h4>
            <p className="text-sm text-on-surface-variant mb-4">Module: SAP Foundations · 18 mins left</p>
            <div className="w-full h-2 rounded-full bg-surface-container overflow-hidden">
              <div className="h-full bg-primary rounded-full" style={{ width: '65%' }} />
            </div>
            <span className="text-xs text-on-surface-variant mt-2 block">65% Complete</span>
          </div>

          <button
            onClick={handleContinueFeaturedLesson}
            className="w-full py-3 px-6 rounded-xl bg-primary text-on-primary font-bold hover:shadow-lg transition-all flex items-center justify-center gap-2 group"
          >
            <PlayCircle className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            <span>Continue Lesson</span>
          </button>
        </div>

        {/* Daily Checklist */}
        <div className="lg:col-span-4 rounded-2xl bg-surface-container-lowest border border-outline-variant p-8 shadow-lg">
          <div className="flex items-center justify-between mb-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-secondary">Today's Plan</span>
              <h3 className="text-2xl font-bold mt-2">Study Checklist</h3>
            </div>
            <div className="text-right">
              <span className="text-3xl font-bold text-primary">{doneChecklistCount}</span>
              <span className="text-sm text-on-surface-variant block">of {dailyChecklist.length} done</span>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            {dailyChecklist.map((item) => (
              <label
                key={item.id}
                className="flex items-center gap-3 p-3 rounded-lg bg-surface-container-low cursor-pointer hover:bg-surface-container transition-all group"
              >
                <input
                  type="checkbox"
                  checked={item.done}
                  onChange={() => toggleDailyChecklistItem(item.id)}
                  className="w-5 h-5 accent-primary rounded cursor-pointer shrink-0"
                />
                <span
                  className={`text-sm font-medium flex-1 ${
                    item.done ? 'text-on-surface-variant line-through' : 'text-on-surface'
                  }`}
                >
                  {item.text}
                </span>
                {item.done && <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />}
              </label>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 3-MONTH PHASES ===== */}
      <section className="flex flex-col gap-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h2 className="text-4xl font-bold">Your 3-Month Journey</h2>
            <p className="text-on-surface-variant mt-2">From SAP basics to EWM expert</p>
          </div>
          <button
            onClick={() => navigate('roadmap')}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-on-primary font-semibold hover:shadow-lg transition-all"
          >
            <span>View Full Roadmap</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              phase: 'phase-1',
              title: 'Month 1: SAP Foundations',
              desc: 'Master SAP architecture, navigation, and core concepts',
              progress: 72,
              status: 'active',
              weeks: 'Weeks 1-4',
              lessons: '13/18',
              color: 'primary',
            },
            {
              phase: 'phase-2',
              title: 'Month 2: Warehouse Fundamentals',
              desc: 'Learn logistics integration and inventory control',
              progress: 20,
              status: 'in-progress',
              weeks: 'Weeks 5-8',
              lessons: '3/15',
              color: 'secondary',
            },
            {
              phase: 'phase-3',
              title: 'Month 3: EWM Mastery',
              desc: 'Deep-dive into Extended Warehouse Management',
              progress: 0,
              status: 'upcoming',
              weeks: 'Weeks 9-12',
              lessons: '0/19',
              color: 'tertiary',
            },
          ].map((phase_item) => (
            <button
              key={phase_item.phase}
              onClick={() => navigate('roadmap')}
              className={`text-left rounded-2xl p-8 border transition-all hover:shadow-lg ${
                phase_item.status === 'active'
                  ? 'bg-surface-container-lowest border-primary/50 shadow-lg ring-2 ring-primary/20'
                  : 'bg-surface-container-lowest border-outline-variant hover:border-primary/50'
              }`}
            >
              <div className="flex items-start justify-between mb-6">
                <div className="flex-1">
                  <span className={`text-xs font-bold uppercase tracking-widest ${phase_item.status === 'active' ? 'text-primary' : 'text-on-surface-variant'}`}>
                    {phase_item.status === 'active' ? '🔥 Active' : phase_item.status === 'upcoming' ? '🔒 Upcoming' : '📚 In Progress'}
                  </span>
                  <h3 className="text-xl font-bold mt-3">{phase_item.title}</h3>
                  <p className="text-on-surface-variant mt-2">{phase_item.desc}</p>
                </div>
              </div>

              <div className="w-full h-2 rounded-full bg-surface-container mb-3 overflow-hidden">
                <div
                  className={`h-full rounded-full bg-${phase_item.color}`}
                  style={{ width: `${phase_item.progress}%` }}
                />
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-outline-variant">
                <span className="text-sm font-semibold text-on-surface-variant">{phase_item.weeks}</span>
                <span className="text-sm font-bold text-primary">{phase_item.lessons}</span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* ===== FEATURED MODULES GRID ===== */}
      <section className="flex flex-col gap-8">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-4xl font-bold">Core SAP Modules</h2>
            <p className="text-on-surface-variant mt-2">Master essential SAP domains</p>
          </div>
          <button
            onClick={() => navigate('all-modules')}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary/10 text-primary font-semibold hover:bg-primary/20 transition-all"
          >
            <span>View All 12</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredModules.map((mod) => {
            const colorMap: Record<string, string> = {
              FI: 'from-primary to-primary-fixed',
              MM: 'from-secondary to-secondary-fixed',
              SD: 'from-tertiary to-tertiary-fixed',
              PP: 'from-primary to-primary-fixed',
              EWM: 'from-tertiary to-primary-fixed',
              BASIS: 'from-primary to-secondary-fixed',
            };

            return (
              <button
                key={mod.id}
                onClick={() =>
                  mod.id === 'EWM'
                    ? navigate('sap-ewm')
                    : navigate('module-detail', mod.id)
                }
                className="text-left rounded-xl p-6 bg-gradient-to-br from-surface-container-lowest to-surface-container-low border border-outline-variant hover:shadow-xl hover:border-primary/50 transition-all group overflow-hidden relative"
              >
                <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-5 transition-opacity pointer-events-none" />
                
                <div className="relative z-10 flex flex-col h-full gap-4">
                  <div className="flex items-start justify-between">
                    <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${colorMap[mod.id] || colorMap.MM} flex items-center justify-center text-on-primary shadow-lg`}>
                      <ModuleIcon name={mod.iconName} className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-bold bg-primary/10 text-primary px-3 py-1 rounded-full">
                      {mod.id === 'EWM' ? 'FOCUS' : `${mod.progress}%`}
                    </span>
                  </div>

                  <div className="flex-1">
                    <h3 className="font-bold text-lg">SAP {mod.code}</h3>
                    <p className="text-on-surface-variant text-sm mt-1 line-clamp-2">{mod.description}</p>
                  </div>

                  <div className="w-full h-1.5 rounded-full bg-surface-container/50 overflow-hidden">
                    <div
                      className={`h-full rounded-full bg-gradient-to-r ${colorMap[mod.id] || colorMap.MM}`}
                      style={{ width: `${mod.id === 'EWM' ? 15 : mod.progress}%` }}
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* ===== 12-WEEK TIMELINE ===== */}
      <section className="flex flex-col gap-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h2 className="text-4xl font-bold">12-Week Timeline</h2>
            <p className="text-on-surface-variant mt-2">{doneTasks} of {totalTasks} tasks completed</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {(
              [
                { key: 'phase-1', label: '📚 Phase 1 (W1-4)' },
                { key: 'phase-2', label: '📖 Phase 2 (W5-8)' },
                { key: 'phase-3', label: '🎯 Phase 3 (W9-12)' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActivePhase(tab.key)}
                className={`px-5 py-2.5 rounded-lg text-sm font-semibold transition-all ${
                  activePhase === tab.key
                    ? 'bg-primary text-on-primary shadow-lg'
                    : 'bg-surface-container-lowest text-on-surface hover:bg-surface-container'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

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
                    ? 'bg-primary/10 border-2 border-primary shadow-lg'
                    : isDone
                      ? 'bg-green-500/10 border border-green-500/30'
                      : 'bg-surface-container-lowest border border-outline-variant'
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <span className={`text-xs font-bold ${isActive ? 'text-primary' : isDone ? 'text-green-600' : 'text-on-surface-variant'}`}>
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

                <h4 className="font-bold text-base mb-3 line-clamp-2">{wk.title}</h4>

                <div className="text-xs text-on-surface-variant space-y-1">
                  {wk.tasks.slice(0, 2).map((t) => (
                    <div key={t.id} className="truncate">• {t.title}</div>
                  ))}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* ===== CTA SECTION ===== */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary to-primary-fixed p-12 text-on-primary text-center shadow-2xl">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-on-primary blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-tertiary-fixed blur-3xl" />
        </div>

        <div className="relative z-10 max-w-2xl mx-auto">
          <h2 className="text-4xl font-bold mb-4">Ready to Master SAP EWM?</h2>
          <p className="text-lg text-on-primary/90 mb-8">
            Start your 90-day journey to becoming an SAP expert. Clear paths, practical labs, and proven results.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={handleContinueFeaturedLesson}
              className="px-8 py-4 rounded-xl bg-surface text-primary font-bold text-lg hover:shadow-xl transition-all hover:scale-105 inline-flex items-center gap-2"
            >
              <Rocket className="w-5 h-5" />
              <span>Start Now</span>
            </button>
            <button
              onClick={() => navigate('learning-paths')}
              className="px-8 py-4 rounded-xl bg-on-primary/15 text-on-primary font-bold text-lg backdrop-blur-sm border border-on-primary/25 hover:bg-on-primary/25 transition-all inline-flex items-center gap-2"
            >
              <Lightbulb className="w-5 h-5" />
              <span>Learn More</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
