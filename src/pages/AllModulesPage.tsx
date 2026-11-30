import { useState, useMemo } from 'react';
import {
  Search,
  BookOpen,
  ArrowRight,
  Star,
  SearchX,
  RotateCcw,
} from 'lucide-react';
import { useLearning } from '../context/LearningContext';
import { ProgressRing } from '../components/ProgressRing';
import { ModuleIcon } from '../components/IconHelper';

type CategoryFilter = 'All' | 'Finance' | 'Logistics' | 'Warehouse' | 'Cross-Functional';

const CATEGORIES: CategoryFilter[] = [
  'All',
  'Finance',
  'Logistics',
  'Warehouse',
  'Cross-Functional',
];

export function AllModulesPage() {
  const { modules, completedLessonIds, navigate } = useLearning();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('All');

  const computedStats = useMemo(() => {
    let totalLessons = 0;
    let totalDone = 0;

    modules.forEach((mod) => {
      totalLessons += mod.lessonsCount;
      const unitLessons = mod.units.flatMap((u) => u.lessons);
      const baseUnitDone = unitLessons.filter((l) => l.status === 'completed').length;
      const currentUnitDone = unitLessons.filter((l) => completedLessonIds[l.id]).length;
      const delta = currentUnitDone - baseUnitDone;
      totalDone += Math.max(0, Math.min(mod.lessonsCount, mod.completedLessons + delta));
    });

    const pct = totalLessons > 0 ? Math.round((totalDone / totalLessons) * 100) : 0;
    return { totalLessons, totalDone, pct };
  }, [modules, completedLessonIds]);

  const filteredModules = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return modules.filter((mod) => {
      const matchesCat = activeCategory === 'All' || mod.category === activeCategory;
      const matchesSearch =
        !q ||
        mod.code.toLowerCase().includes(q) ||
        mod.name.toLowerCase().includes(q) ||
        mod.fullName.toLowerCase().includes(q) ||
        mod.description.toLowerCase().includes(q) ||
        mod.category.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [modules, activeCategory, searchQuery]);

  const resetFilters = () => {
    setSearchQuery('');
    setActiveCategory('All');
  };

  const getModuleDynamicProgress = (mod: (typeof modules)[number]) => {
    const unitLessons = mod.units.flatMap((u) => u.lessons);
    if (unitLessons.length === 0) return mod.progress;
    const baseDone = unitLessons.filter((l) => l.status === 'completed').length;
    const currentDone = unitLessons.filter((l) => completedLessonIds[l.id]).length;
    const delta = currentDone - baseDone;
    const adjustedCompleted = Math.max(
      0,
      Math.min(mod.lessonsCount, mod.completedLessons + delta)
    );
    if (delta === 0) return mod.progress;
    return Math.round((adjustedCompleted / mod.lessonsCount) * 100);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 flex flex-col w-full">
      {/* 1. Directory Header */}
      <section className="relative overflow-hidden rounded-xl bg-surface-container-low p-6 md:p-8 mb-8 shadow-sm">
        <div className="absolute -right-16 -top-16 w-64 h-64 rounded-full bg-primary/10 blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex flex-col gap-2 max-w-2xl">
            <div className="flex items-center gap-2 text-[12px] font-semibold">
              <span className="px-2.5 py-0.5 rounded-md bg-primary-fixed text-on-primary-fixed uppercase tracking-wider text-[11px]">
                Curriculum Directory
              </span>
              <span className="text-on-surface-variant" aria-hidden="true">
                ·
              </span>
              <span className="text-on-surface-variant tabular-nums">12 SAP ERP Modules</span>
            </div>
            <h1 className="text-[28px] md:text-[32px] font-bold text-on-surface tracking-tight">
              All SAP Modules
            </h1>
            <p className="text-[14px] md:text-[15px] text-on-surface-variant leading-relaxed">
              Explore the complete 3-month SAP &amp; SAP EWM Level 1 curriculum. Filter by
              functional domain or jump directly into your Core Focus tracks.
            </p>
          </div>

          <div className="flex items-center gap-5 bg-surface-container-lowest rounded-xl p-4 shadow-sm shrink-0">
            <ProgressRing
              percent={computedStats.pct}
              size={58}
              strokeWidth={5}
              trackClassName="text-primary/15"
              indicatorClassName="text-primary"
              textClassName="text-[12px] font-bold text-on-surface"
            />
            <div className="flex flex-col">
              <span className="text-[11px] font-semibold text-on-surface-variant uppercase tracking-wider">
                Overall Mastery
              </span>
              <span className="text-[16px] font-bold text-on-surface tabular-nums">
                {computedStats.totalDone} / {computedStats.totalLessons} Lessons
              </span>
              <span className="text-[11px] font-semibold text-primary">
                3 Core Focus Modules
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Search & Category Filter Controls */}
      <section className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div className="relative w-full md:w-80 shrink-0">
          <Search className="w-4 h-4 text-on-surface-variant absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search modules (e.g. EWM, FI, MM)..."
            aria-label="Search SAP modules"
            className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-surface-container-lowest text-on-surface placeholder:text-on-surface-variant text-[14px] shadow-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Category filters">
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-lg text-[12px] font-semibold transition-all whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-primary text-on-primary shadow-sm'
                    : 'bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface shadow-sm'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </section>

      {/* 3. Result Counter */}
      <div className="flex items-center justify-between mb-4">
        <span className="text-[12px] font-semibold text-on-surface-variant tabular-nums">
          Showing {filteredModules.length} of {modules.length} modules
        </span>
        <span className="text-[11px] font-semibold text-on-surface-variant hidden sm:inline">
          Level 1 Certification Track
        </span>
      </div>

      {/* 4. 12-Module Grid */}
      {filteredModules.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredModules.map((mod) => {
            const pct = getModuleDynamicProgress(mod);
            const isCore = Boolean(mod.isCoreFocus);
            return (
              <article
                key={mod.id}
                onClick={() => navigate('module-detail', mod.id)}
                className="group cursor-pointer flex flex-col justify-between bg-surface-container-lowest rounded-xl p-6 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 min-w-0"
              >
                <div className="flex flex-col gap-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div
                        className={`w-11 h-11 rounded-lg flex items-center justify-center shrink-0 ${
                          isCore
                            ? 'bg-primary text-on-primary'
                            : 'bg-primary-fixed text-on-primary-fixed'
                        }`}
                      >
                        <ModuleIcon name={mod.iconName} className="w-5 h-5" />
                      </div>
                      <div className="flex flex-col min-w-0">
                        <span className="font-mono text-[12px] font-bold text-on-surface">
                          {mod.code}
                        </span>
                        {isCore ? (
                          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-tertiary">
                            <Star className="w-3 h-3 fill-current shrink-0" />
                            <span>Core Focus</span>
                          </span>
                        ) : (
                          <span className="text-[11px] font-medium text-on-surface-variant">
                            {mod.category}
                          </span>
                        )}
                      </div>
                    </div>

                    <ProgressRing
                      percent={pct}
                      size={44}
                      strokeWidth={4}
                      trackClassName="text-primary/15"
                      indicatorClassName="text-primary"
                      textClassName="text-[11px] font-bold text-on-surface"
                    />
                  </div>

                  <div>
                    <h2 className="text-[16px] font-semibold text-on-surface mb-1 truncate group-hover:text-primary transition-colors">
                      {mod.name}
                    </h2>
                    <p className="text-[13px] text-on-surface-variant line-clamp-2 leading-relaxed">
                      {mod.description}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-5 mt-5 border-t border-surface-container-low">
                  <div className="flex items-center gap-1.5 text-on-surface-variant">
                    <BookOpen className="w-4 h-4" />
                    <span className="text-[12px] font-semibold tabular-nums">
                      {mod.lessonsCount} Lessons
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate('module-detail', mod.id);
                    }}
                    className="inline-flex items-center gap-1 text-[13px] font-semibold text-primary hover:text-primary-container transition-colors whitespace-nowrap"
                  >
                    <span>Open Module</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center text-center py-16 px-6 bg-surface-container-low rounded-xl mt-2">
          <SearchX className="w-12 h-12 text-on-surface-variant mb-3" />
          <h3 className="text-[18px] font-semibold text-on-surface mb-1">
            No matching modules found
          </h3>
          <p className="text-[14px] text-on-surface-variant mb-5 max-w-md">
            Try adjusting your search query or selecting a different functional category filter.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary text-on-primary text-[14px] font-semibold hover:bg-primary-container transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset Filters</span>
          </button>
        </div>
      )}
    </div>
  );
}
