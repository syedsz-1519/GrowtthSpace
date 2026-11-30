import React, { useState } from 'react';
import {
  ChevronRight,
  ChevronDown,
  Clock,
  CheckCircle2,
  PlayCircle,
  ArrowRight,
  Terminal,
  Copy,
  Check,
  ListChecks,
  StickyNote,
  Plus,
  Pencil,
  Trash2,
  X,
} from 'lucide-react';
import { useLearning } from '../context/LearningContext';
import { SAP_LEARNING_CARDS, StudyNote } from '../data/curriculumData';
import { ProgressRing } from '../components/ProgressRing';
import { ResilientImage } from '../components/ResilientImage';
import { ModuleIcon } from '../components/IconHelper';

export function SapLearningPage() {
  const {
    navigate,
    syllabusWeeks,
    toggleSyllabusItem,
    quickNotes,
    toggleQuickNote,
    addQuickNote,
    studyNotes,
    addStudyNote,
    updateStudyNote,
    deleteStudyNote,
    copyToClipboard,
    openLessonModal,
    showToast,
  } = useLearning();

  const [activeTrack, setActiveTrack] = useState<'all' | 'month-1' | 'month-2' | 'gui-fiori'>('all');
  const [openWeeks, setOpenWeeks] = useState<Record<string, boolean>>({ W1: true, W2: true });
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [newNoteText, setNewNoteText] = useState('');

  // Structured Study Note Creator state
  const [showStructuredForm, setShowStructuredForm] = useState(false);
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null);
  const [noteModule, setNoteModule] = useState<StudyNote['module']>('EWM');
  const [noteTitle, setNoteTitle] = useState('');
  const [noteTCodes, setNoteTCodes] = useState('');
  const [noteBody, setNoteBody] = useState('');
  const [noteFilter, setNoteFilter] = useState<string>('All');

  const filteredCards =
    activeTrack === 'all'
      ? SAP_LEARNING_CARDS
      : SAP_LEARNING_CARDS.filter((c) => c.category === activeTrack);

  const totalSylItems = syllabusWeeks.reduce((acc, w) => acc + w.items.length, 0);
  const doneSylItems = syllabusWeeks.reduce(
    (acc, w) => acc + w.items.filter((i) => i.done).length,
    0
  );
  const overallLessonsDone = Math.min(25, 9 + doneSylItems); // baseline 16 / 25
  const overallPct = Math.round((overallLessonsDone / 25) * 100);

  const handleCopy = (code: string) => {
    copyToClipboard(code, code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 1200);
  };

  const handleNoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNoteText.trim()) return;
    addQuickNote(newNoteText);
    setNewNoteText('');
  };

  const resetStructuredForm = () => {
    setEditingNoteId(null);
    setNoteModule('EWM');
    setNoteTitle('');
    setNoteTCodes('');
    setNoteBody('');
    setShowStructuredForm(false);
  };

  const handleSaveStructuredNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteTitle.trim() || !noteBody.trim()) {
      showToast('Enter a note title and body.', 'warning');
      return;
    }
    if (editingNoteId) {
      updateStudyNote(editingNoteId, {
        title: noteTitle.trim(),
        module: noteModule,
        tCodes: noteTCodes.trim(),
        content: noteBody.trim(),
      });
    } else {
      addStudyNote({
        title: noteTitle,
        module: noteModule,
        tCodes: noteTCodes,
        content: noteBody,
      });
    }
    resetStructuredForm();
  };

  const visibleStudyNotes =
    noteFilter === 'All' ? studyNotes : studyNotes.filter((n) => n.module === noteFilter);

  const handleOpenCard = (card: (typeof SAP_LEARNING_CARDS)[number]) => {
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
          `Essential transaction codes covered: ${card.tCodes}`,
          'Aligned with SAP Certified Associate & EWM Level 1 prerequisites',
        ],
        workflowSteps: card.tCodes.split(',').map((s) => s.trim()),
      },
      'SAP Core',
      'SAP Foundations & Core ERP'
    );
  };

  const cheatSheetCodes = [
    { code: 'MM01 / MM02', copyVal: 'MM01', desc: 'Create / Change Material' },
    { code: 'BP', copyVal: 'BP', desc: 'Maintain Business Partner' },
    { code: 'ME21N', copyVal: 'ME21N', desc: 'Create Purchase Order' },
    { code: 'MIGO', copyVal: 'MIGO', desc: 'Goods Movement (GR / GI)' },
    { code: 'VA01', copyVal: 'VA01', desc: 'Create Sales Order' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 flex flex-col gap-6">
      {/* 1. Page Header with Breadcrumb & Progress */}
      <section className="bg-surface-container-lowest rounded-xl p-6 shadow-sm flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 relative overflow-hidden">
        <div className="flex flex-col gap-2 min-w-0 relative z-10">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-[12px] font-semibold text-on-surface-variant"
          >
            <button
              type="button"
              onClick={() => navigate('home')}
              className="hover:text-primary transition-colors"
            >
              Home
            </button>
            <ChevronRight className="w-4 h-4" />
            <span className="text-primary">SAP Learning</span>
          </nav>
          <h1 className="text-[28px] font-bold text-on-surface tracking-tight">
            SAP Foundations &amp; Core ERP
          </h1>
          <p className="text-[14px] text-on-surface-variant max-w-2xl leading-relaxed">
            Month 1 &amp; 2 Core Curriculum: Master S/4HANA architecture, enterprise organizational
            units, master data (MM01/BP), and Fiori navigation.
          </p>
        </div>

        <div className="bg-surface-container-low rounded-xl p-4 flex items-center gap-4 shrink-0 relative z-10">
          <ProgressRing
            percent={overallPct}
            size={64}
            strokeWidth={6}
            trackClassName="text-surface-container-highest"
            indicatorClassName="text-primary-container"
            textClassName="text-[13px] font-bold text-on-surface"
          />
          <div className="flex flex-col gap-1.5 min-w-[180px]">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[14px] font-semibold text-on-surface">Overall Progress</span>
              <span className="text-[12px] font-semibold text-primary tabular-nums">
                {overallLessonsDone} / 25 Lessons
              </span>
            </div>
            <div className="w-full h-2 bg-surface-container-highest rounded-full overflow-hidden">
              <div
                className="h-full bg-primary-container rounded-full transition-all duration-500"
                style={{ width: `${overallPct}%` }}
              />
            </div>
            <span className="text-[11px] font-semibold text-on-surface-variant tabular-nums">
              Est. 4.5 hrs remaining in Month 1
            </span>
          </div>
        </div>
      </section>

      {/* 2. Filter Tabs */}
      <section className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2" role="tablist">
          {(
            [
              { key: 'all', label: 'All Tracks' },
              { key: 'month-1', label: 'Month 1: Foundations' },
              { key: 'month-2', label: 'Month 2: Core Logistics' },
              { key: 'gui-fiori', label: 'SAP GUI & Fiori' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTrack(tab.key)}
              className={`px-4 py-2 rounded-lg text-[14px] font-semibold transition-all whitespace-nowrap shrink-0 ${
                activeTrack === tab.key
                  ? 'bg-primary-container text-on-primary-container shadow-sm'
                  : 'bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container-low'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <span className="text-[13px] font-semibold text-on-surface-variant tabular-nums">
          Showing {filteredCards.length} module{filteredCards.length === 1 ? '' : 's'}
        </span>
      </section>

      {/* 3. Main 12-Col Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left 8 Cols */}
        <div className="lg:col-span-8 flex flex-col gap-8">
          {/* Structured Lesson Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filteredCards.map((card) => {
              const isCompleted = card.progress === 100;
              return (
                <article
                  key={card.id}
                  className="bg-surface-container-lowest rounded-lg shadow-sm hover:shadow-md transition-all flex flex-col justify-between overflow-hidden"
                >
                  {card.image ? (
                    <div className="h-36 w-full relative overflow-hidden">
                      <ResilientImage
                        src={card.image}
                        alt={card.title}
                        className="w-full h-full object-cover"
                        fallbackTitle={card.title}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface/60 via-transparent to-transparent" />
                      <div className="absolute top-3 left-3">
                        <span
                          className={`px-2.5 py-1 rounded-md text-[11px] font-semibold inline-flex items-center gap-1 ${
                            isCompleted
                              ? 'bg-tertiary-fixed text-on-tertiary-fixed-variant'
                              : 'bg-primary-fixed text-on-primary-fixed-variant'
                          }`}
                        >
                          {isCompleted ? (
                            <CheckCircle2 className="w-3.5 h-3.5" />
                          ) : (
                            <PlayCircle className="w-3.5 h-3.5" />
                          )}
                          {card.status}
                        </span>
                      </div>
                    </div>
                  ) : null}

                  <div className="p-5 flex flex-col gap-4 flex-1 justify-between">
                    <div className="flex flex-col gap-2.5">
                      {!card.image && (
                        <div className="flex items-center justify-between gap-2">
                          <div className="w-10 h-10 rounded-lg bg-primary-fixed flex items-center justify-center text-primary">
                            <ModuleIcon name={card.iconName || 'apps'} className="w-5 h-5" />
                          </div>
                          <span
                            className={`text-[12px] font-semibold ${
                              isCompleted ? 'text-tertiary' : 'text-primary'
                            }`}
                          >
                            {card.status}
                          </span>
                        </div>
                      )}

                      <div className="flex items-center justify-between gap-2 text-[12px] text-on-surface-variant font-semibold">
                        <span>{card.level}</span>
                        <span className="flex items-center gap-1 tabular-nums">
                          <Clock className="w-3.5 h-3.5" />
                          {card.duration}
                        </span>
                      </div>

                      <h2 className="text-[16px] font-semibold text-on-surface leading-snug">
                        {card.title}
                      </h2>
                      <p className="text-[14px] text-on-surface-variant line-clamp-2">
                        {card.description}
                      </p>
                    </div>

                    <div className="flex flex-col gap-3 pt-2">
                      <div className="w-full h-1.5 bg-surface-container-high rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            isCompleted ? 'bg-tertiary' : 'bg-primary-container'
                          }`}
                          style={{ width: `${card.progress}%` }}
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => handleOpenCard(card)}
                        className={`w-full py-2.5 px-4 rounded-lg text-[14px] font-semibold transition-colors flex items-center justify-center gap-1.5 ${
                          isCompleted
                            ? 'bg-surface-container-low text-primary hover:bg-primary-container hover:text-on-primary-container'
                            : 'bg-primary-container text-on-primary-container hover:bg-primary shadow-sm'
                        }`}
                      >
                        <span>{isCompleted ? 'Review Lesson' : 'Continue Lesson'}</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* 4. Expandable Accordion Syllabus (Week 1–4) */}
          <section className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-[22px] font-bold text-on-surface">
                Week 1–4 Curriculum Syllabus
              </h2>
              <span className="text-[12px] font-semibold text-on-surface-variant tabular-nums">
                {doneSylItems} / {totalSylItems} topics checked
              </span>
            </div>

            <div className="flex flex-col gap-2.5">
              {syllabusWeeks.map((wk) => {
                const isOpen = !!openWeeks[wk.week];
                return (
                  <div
                    key={wk.week}
                    className="bg-surface-container-lowest rounded-lg shadow-sm overflow-hidden"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() =>
                        setOpenWeeks((prev) => ({ ...prev, [wk.week]: !prev[wk.week] }))
                      }
                      className="w-full p-4 flex items-center justify-between gap-4 text-left hover:bg-surface-container-low/50 transition-colors"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <span
                          className={`w-8 h-8 rounded-full flex items-center justify-center text-[12px] font-bold shrink-0 ${
                            wk.week === 'W1'
                              ? 'bg-tertiary-fixed text-on-tertiary-fixed-variant'
                              : wk.week === 'W2'
                                ? 'bg-primary-fixed text-on-primary-fixed-variant'
                                : 'bg-surface-container-low text-on-surface-variant'
                          }`}
                        >
                          {wk.week}
                        </span>
                        <div className="flex flex-col min-w-0">
                          <span className="text-[15px] font-semibold text-on-surface truncate">
                            {wk.title}
                          </span>
                          <span className="text-[12px] text-on-surface-variant">
                            {wk.items.length} Topics · {wk.meta}
                          </span>
                        </div>
                      </div>
                      <ChevronDown
                        className={`w-5 h-5 text-on-surface-variant transition-transform duration-200 shrink-0 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <div className="px-4 pb-4 flex flex-col gap-1.5">
                        {wk.items.map((item) => (
                          <label
                            key={item.id}
                            className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-surface-container-low cursor-pointer transition-colors"
                          >
                            <input
                              type="checkbox"
                              checked={item.done}
                              onChange={() => toggleSyllabusItem(item.id)}
                              className="w-4 h-4 accent-primary rounded cursor-pointer shrink-0"
                            />
                            <span
                              className={`text-[14px] ${
                                item.done
                                  ? 'text-on-surface-variant line-through'
                                  : 'text-on-surface'
                              }`}
                            >
                              {item.text}
                            </span>
                          </label>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        {/* Right 4 Cols: Cheat Sheet & Quick Notes */}
        <aside className="lg:col-span-4 flex flex-col gap-5">
          {/* T-Code Cheat Sheet */}
          <div className="bg-surface-container-lowest rounded-xl p-6 shadow-sm flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Terminal className="w-5 h-5 text-primary" />
                <h2 className="text-[18px] font-bold text-on-surface">
                  Syed&apos;s T-Code Cheat Sheet
                </h2>
              </div>
              <span className="text-[11px] font-semibold text-on-primary-fixed-variant">
                Core ERP
              </span>
            </div>

            <div className="flex flex-col gap-2">
              {cheatSheetCodes.map((item) => (
                <div
                  key={item.code}
                  className="flex items-center justify-between p-2.5 rounded-lg bg-surface-container-low"
                >
                  <div className="flex flex-col">
                    <span className="font-mono text-[14px] font-bold text-primary">
                      {item.code}
                    </span>
                    <span className="text-[12px] text-on-surface-variant">{item.desc}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(item.copyVal)}
                    title={`Copy ${item.copyVal}`}
                    className="p-2 rounded-md hover:bg-surface-container-high text-on-surface-variant transition-colors"
                  >
                    {copiedCode === item.copyVal ? (
                      <Check className="w-4 h-4 text-tertiary" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Notes Checklist */}
          <div className="bg-surface-container-lowest rounded-xl p-6 shadow-sm flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <ListChecks className="w-5 h-5 text-tertiary" />
              <h2 className="text-[18px] font-bold text-on-surface">Quick Notes Checklist</h2>
            </div>

            <div className="flex flex-col gap-1.5">
              {quickNotes.map((note) => (
                <label
                  key={note.id}
                  className="flex items-start gap-2.5 p-2.5 rounded-lg hover:bg-surface-container-low cursor-pointer transition-colors"
                >
                  <input
                    type="checkbox"
                    checked={note.done}
                    onChange={() => toggleQuickNote(note.id)}
                    className="mt-0.5 w-4 h-4 accent-primary rounded cursor-pointer shrink-0"
                  />
                  <span
                    className={`text-[14px] ${
                      note.done ? 'text-on-surface-variant line-through' : 'text-on-surface'
                    }`}
                  >
                    {note.text}
                  </span>
                </label>
              ))}
            </div>

            <form onSubmit={handleNoteSubmit} className="flex items-center gap-2 pt-1">
              <input
                type="text"
                value={newNoteText}
                onChange={(e) => setNewNoteText(e.target.value)}
                placeholder="Add a study note..."
                className="flex-1 h-10 px-3.5 rounded-lg bg-surface-container-low text-on-surface text-[14px] focus:outline-none focus:ring-2 focus:ring-primary/40"
              />
              <button
                type="submit"
                className="h-10 px-4 rounded-lg bg-primary-container text-on-primary-container text-[14px] font-semibold hover:bg-primary transition-colors shrink-0"
              >
                Add
              </button>
            </form>
          </div>

          {/* Personal Study Notes Studio */}
          <div className="bg-surface-container-lowest rounded-xl p-6 shadow-sm flex flex-col gap-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <StickyNote className="w-5 h-5 text-primary" />
                <h2 className="text-[18px] font-bold text-on-surface">Study Notes Studio</h2>
              </div>
              <button
                type="button"
                onClick={() =>
                  showStructuredForm ? resetStructuredForm() : setShowStructuredForm(true)
                }
                className="px-2.5 py-1.5 rounded-lg bg-primary-fixed text-on-primary-fixed text-[12px] font-semibold hover:bg-primary hover:text-on-primary transition-colors inline-flex items-center gap-1"
              >
                {showStructuredForm ? (
                  <X className="w-3.5 h-3.5" />
                ) : (
                  <Plus className="w-3.5 h-3.5" />
                )}
                <span>{showStructuredForm ? 'Close' : 'New Note'}</span>
              </button>
            </div>

            {showStructuredForm && (
              <form
                onSubmit={handleSaveStructuredNote}
                className="p-3.5 rounded-xl bg-surface-container-low flex flex-col gap-2.5"
              >
                <div className="grid grid-cols-2 gap-2">
                  <select
                    aria-label="Study Note Module"
                    value={noteModule}
                    onChange={(e) => setNoteModule(e.target.value as StudyNote['module'])}
                    className="px-2.5 py-2 rounded-lg bg-surface-container-lowest text-[12px] font-semibold text-on-surface focus:outline-none"
                  >
                    {(['EWM', 'MM', 'FI', 'SD', 'Basis', 'General'] as const).map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    value={noteTCodes}
                    onChange={(e) => setNoteTCodes(e.target.value)}
                    placeholder="T-Codes (optional)"
                    className="px-2.5 py-2 rounded-lg bg-surface-container-lowest text-[12px] font-mono text-on-surface focus:outline-none"
                  />
                </div>
                <input
                  type="text"
                  value={noteTitle}
                  onChange={(e) => setNoteTitle(e.target.value)}
                  placeholder="Note Title (e.g. POSC vs LOSC)"
                  className="px-3 py-2 rounded-lg bg-surface-container-lowest text-[13px] font-semibold text-on-surface focus:outline-none"
                />
                <textarea
                  rows={3}
                  value={noteBody}
                  onChange={(e) => setNoteBody(e.target.value)}
                  placeholder="Write your SAP summary, configuration steps, or exam tip..."
                  className="px-3 py-2 rounded-lg bg-surface-container-lowest text-[13px] text-on-surface focus:outline-none resize-y"
                />
                <button
                  type="submit"
                  className="py-2 px-4 rounded-lg bg-primary-container text-on-primary-container text-[13px] font-semibold hover:bg-primary transition-colors"
                >
                  {editingNoteId ? 'Update Note' : 'Save Study Note'}
                </button>
              </form>
            )}

            <div className="flex items-center gap-1.5 flex-wrap">
              {['All', 'EWM', 'MM', 'FI', 'SD'].map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setNoteFilter(f)}
                  className={`px-2.5 py-1 rounded text-[11px] font-semibold transition-colors ${
                    noteFilter === f
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface-container-low text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>

            <div className="flex flex-col gap-2.5 max-h-[340px] overflow-y-auto pr-1">
              {visibleStudyNotes.length === 0 ? (
                <p className="text-[13px] text-on-surface-variant py-4 text-center">
                  No notes for {noteFilter}. Click &quot;New Note&quot; to create one.
                </p>
              ) : (
                visibleStudyNotes.map((note) => (
                  <div
                    key={note.id}
                    className="p-3.5 rounded-xl bg-surface-container-low flex flex-col gap-1.5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-primary">
                          {note.module} · {note.updatedAt}
                        </span>
                        <h3 className="text-[14px] font-bold text-on-surface leading-snug">
                          {note.title}
                        </h3>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={() => {
                            setEditingNoteId(note.id);
                            setNoteModule(note.module);
                            setNoteTitle(note.title);
                            setNoteTCodes(note.tCodes);
                            setNoteBody(note.content);
                            setShowStructuredForm(true);
                          }}
                          title="Edit note"
                          className="p-1 rounded hover:bg-surface-container text-on-surface-variant"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteStudyNote(note.id)}
                          title="Delete note"
                          className="p-1 rounded hover:bg-error-container/60 text-on-surface-variant hover:text-error"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                    {note.tCodes && (
                      <div className="font-mono text-[11px] font-semibold text-tertiary">
                        {note.tCodes}
                      </div>
                    )}
                    <p className="text-[12px] text-on-surface-variant leading-relaxed">
                      {note.content}
                    </p>
                  </div>
                ))
              )}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
