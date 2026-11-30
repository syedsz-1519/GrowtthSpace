import { useState, useEffect, useMemo, useRef } from 'react';
import {
  Search,
  X,
  Terminal,
  BookOpen,
  Layers,
  StickyNote,
  Copy,
  CornerDownLeft,
  LayoutGrid,
  ExternalLink,
} from 'lucide-react';
import { useLearning } from '../context/LearningContext';
import { FLASHCARDS, SAP_LEARNING_CARDS, LessonItem } from '../data/curriculumData';

type SearchCategory = 'All' | 'T-Code' | 'Module' | 'Lesson' | 'Flashcard' | 'Note' | 'Resource';

interface SearchEntry {
  id: string;
  category: Exclude<SearchCategory, 'All'>;
  title: string;
  subtitle: string;
  badge: string;
  copyValue?: string;
  onSelect: () => void;
}

export function CommandSearchModal() {
  const {
    isSearchOpen,
    closeSearchModal,
    modules,
    customFlashcards,
    studyNotes,
    resources,
    navigate,
    openLessonModal,
    copyToClipboard,
  } = useLearning();

  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<SearchCategory>('All');
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchOpen) {
      setQuery('');
      setCategory('All');
      setActiveIdx(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [isSearchOpen]);

  const allEntries = useMemo<SearchEntry[]>(() => {
    const entries: SearchEntry[] = [];

    // 1. Modules
    modules.forEach((mod) => {
      entries.push({
        id: `mod-${mod.id}`,
        category: 'Module',
        title: `SAP ${mod.code} — ${mod.name}`,
        subtitle: mod.description,
        badge: `${mod.progress}% Complete`,
        onSelect: () => {
          closeSearchModal();
          if (mod.id === 'EWM') {
            navigate('sap-ewm');
          } else {
            navigate('module-detail', mod.id);
          }
        },
      });

      // 2. Module T-Codes
      mod.quickTcodes.forEach((tc, i) => {
        entries.push({
          id: `tc-${mod.id}-${i}`,
          category: 'T-Code',
          title: tc.code,
          subtitle: `${tc.label} — ${tc.detail}`,
          badge: `SAP ${mod.code}`,
          copyValue: tc.code.split('/')[0].trim(),
          onSelect: () => {
            closeSearchModal();
            if (mod.id === 'EWM') {
              navigate('sap-ewm');
            } else {
              navigate('module-detail', mod.id);
            }
          },
        });
      });

      // 3. Module Lessons
      mod.units.forEach((unit) => {
        unit.lessons.forEach((lesson: LessonItem) => {
          entries.push({
            id: `les-${lesson.id}`,
            category: 'Lesson',
            title: lesson.title,
            subtitle: `${lesson.tCodes} · ${lesson.duration}`,
            badge: `SAP ${mod.code}`,
            onSelect: () => {
              closeSearchModal();
              openLessonModal(lesson, mod.code, mod.fullName);
            },
          });
        });
      });
    });

    // 4. SAP Learning track cards
    SAP_LEARNING_CARDS.forEach((card) => {
      entries.push({
        id: `slc-${card.id}`,
        category: 'Lesson',
        title: card.title,
        subtitle: `${card.tCodes} · ${card.duration}`,
        badge: 'Foundations',
        onSelect: () => {
          closeSearchModal();
          openLessonModal(
            {
              id: card.id,
              title: card.title,
              tCodes: card.tCodes,
              duration: card.duration,
              status: card.progress === 100 ? 'completed' : 'in_progress',
              summary: card.description,
              keyPoints: [
                `Core track focus: ${card.level} level S/4HANA foundational competency`,
                `Essential transaction codes: ${card.tCodes}`,
              ],
              workflowSteps: card.tCodes.split(',').map((s) => s.trim()),
            },
            'SAP Core',
            'SAP Foundations & Core ERP'
          );
        },
      });
    });

    // 5. Built-in & Custom Flashcards
    [...customFlashcards, ...FLASHCARDS].forEach((fc) => {
      entries.push({
        id: `fc-search-${fc.id}`,
        category: 'Flashcard',
        title: `${fc.tCode} — ${fc.title}`,
        subtitle: fc.description,
        badge: 'isCustom' in fc ? `Custom · ${fc.module}` : `SAP ${fc.module}`,
        copyValue: fc.tCode,
        onSelect: () => {
          closeSearchModal();
          navigate('practice');
        },
      });
    });

    // 6. Custom Study Notes
    studyNotes.forEach((note) => {
      entries.push({
        id: `sn-search-${note.id}`,
        category: 'Note',
        title: note.title,
        subtitle: `${note.tCodes ? `${note.tCodes} · ` : ''}${note.content}`,
        badge: `Note · ${note.category || note.module}`,
        onSelect: () => {
          closeSearchModal();
          navigate('notes');
        },
      });
    });

    // 7. Curated Learning Resources
    resources.forEach((res) => {
      entries.push({
        id: `res-search-${res.id}`,
        category: 'Resource',
        title: res.title,
        subtitle: `${res.provider} · ${res.description}`,
        badge: res.domain,
        copyValue: res.url,
        onSelect: () => {
          closeSearchModal();
          navigate('resources');
        },
      });
    });

    return entries;
  }, [modules, customFlashcards, studyNotes, resources, closeSearchModal, navigate, openLessonModal]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allEntries
      .filter((item) => {
        if (category !== 'All' && item.category !== category) return false;
        if (!q) return true;
        return (
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.badge.toLowerCase().includes(q)
        );
      })
      .slice(0, 18);
  }, [allEntries, query, category]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query, category]);

  useEffect(() => {
    if (!isSearchOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeSearchModal();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIdx((idx) => (filtered.length === 0 ? 0 : (idx + 1) % filtered.length));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIdx((idx) =>
          filtered.length === 0 ? 0 : (idx - 1 + filtered.length) % filtered.length
        );
      } else if (e.key === 'Enter' && filtered[activeIdx]) {
        e.preventDefault();
        filtered[activeIdx].onSelect();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isSearchOpen, filtered, activeIdx, closeSearchModal]);

  if (!isSearchOpen) return null;

  const renderCategoryIcon = (cat: SearchEntry['category']) => {
    switch (cat) {
      case 'T-Code':
        return <Terminal className="w-4 h-4 text-primary" />;
      case 'Module':
        return <LayoutGrid className="w-4 h-4 text-tertiary" />;
      case 'Lesson':
        return <BookOpen className="w-4 h-4 text-primary" />;
      case 'Flashcard':
        return <Layers className="w-4 h-4 text-secondary" />;
      case 'Note':
        return <StickyNote className="w-4 h-4 text-tertiary" />;
      case 'Resource':
        return <ExternalLink className="w-4 h-4 text-primary" />;
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-inverse-surface/65 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Global T-Code and Curriculum Search"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeSearchModal();
      }}
    >
      <div className="w-full max-w-2xl rounded-2xl bg-surface-container-lowest shadow-2xl overflow-hidden border border-outline-variant/20 flex flex-col">
        {/* Search Input Header */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-surface-container">
          <Search className="w-5 h-5 text-primary shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search T-Codes (/SCWM/PRDI, OBYC, ME21N), modules, lessons, or notes..."
            className="flex-1 bg-transparent text-[15px] text-on-surface placeholder:text-on-surface-variant focus:outline-none"
          />
          <button
            type="button"
            onClick={closeSearchModal}
            aria-label="Close search"
            className="p-1.5 rounded-lg text-on-surface-variant hover:bg-surface-container transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center gap-1.5 px-4 py-2 bg-surface-container-low overflow-x-auto">
          {(['All', 'T-Code', 'Module', 'Lesson', 'Flashcard', 'Note', 'Resource'] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-2.5 py-1 rounded-md text-[12px] font-semibold whitespace-nowrap shrink-0 transition-colors ${
                category === cat
                  ? 'bg-primary text-on-primary'
                  : 'text-on-surface-variant hover:bg-surface-container'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Results List */}
        <div className="max-h-[380px] overflow-y-auto p-2 flex flex-col gap-1">
          {filtered.length === 0 ? (
            <div className="py-10 text-center flex flex-col items-center gap-2">
              <Search className="w-6 h-6 text-on-surface-variant/60" />
              <span className="text-[14px] font-semibold text-on-surface">
                No matching SAP topics or T-Codes found
              </span>
              <span className="text-[12px] text-on-surface-variant">
                Try searching &quot;/SCWM&quot;, &quot;OBYC&quot;, &quot;MIGO&quot;, or &quot;Putaway&quot;.
              </span>
            </div>
          ) : (
            filtered.map((item, idx) => {
              const isHighlighted = idx === activeIdx;
              return (
                <div
                  key={item.id}
                  onMouseEnter={() => setActiveIdx(idx)}
                  className={`flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl cursor-pointer transition-colors ${
                    isHighlighted ? 'bg-primary-fixed/45' : 'hover:bg-surface-container-low'
                  }`}
                  onClick={item.onSelect}
                >
                  <div className="flex items-start gap-3 min-w-0 flex-1">
                    <div className="w-8 h-8 rounded-lg bg-surface-container-low flex items-center justify-center shrink-0 mt-0.5">
                      {renderCategoryIcon(item.category)}
                    </div>
                    <div className="flex flex-col min-w-0">
                      <div className="flex items-center gap-2">
                        <span
                          className={`text-[14px] font-semibold text-on-surface truncate ${
                            item.category === 'T-Code' ? 'font-mono text-primary' : ''
                          }`}
                        >
                          {item.title}
                        </span>
                      </div>
                      <span className="text-[12px] text-on-surface-variant truncate">
                        {item.subtitle}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {item.copyValue && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          copyToClipboard(item.copyValue!, item.copyValue!);
                        }}
                        title={`Copy ${item.copyValue}`}
                        className="p-1.5 rounded-md bg-surface-container hover:bg-surface-container-high text-on-surface-variant hover:text-primary transition-colors"
                      >
                        <Copy className="w-3.5 h-3.5" />
                      </button>
                    )}
                    <span className="px-2 py-0.5 rounded bg-surface-container text-[11px] font-semibold text-on-surface-variant">
                      {item.badge}
                    </span>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Keyboard Hint Footer */}
        <div className="px-4 py-2.5 bg-surface-container-low border-t border-surface-container flex items-center justify-between text-[11px] font-semibold text-on-surface-variant">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1">
              <CornerDownLeft className="w-3 h-3" /> Open / Jump
            </span>
            <span>↑↓ Navigate</span>
            <span>Esc Close</span>
          </div>
          <span className="tabular-nums">{filtered.length} shown</span>
        </div>
      </div>
    </div>
  );
}
