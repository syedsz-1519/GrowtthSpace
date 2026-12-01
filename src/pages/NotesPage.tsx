import React, { useState, useMemo, useEffect } from 'react';
import {
  ChevronRight,
  Search,
  X,
  Plus,
  Pin,
  Bookmark,
  Download,
  Trash2,
  CheckCircle2,
  Terminal,
  Copy,
  Lightbulb,
  Table as TableIcon,
  ListChecks,
  Tag,
  ArrowLeft,
  HardDrive,
  FileText,
} from 'lucide-react';
import { useLearning } from '../context/LearningContext';
import { NoteCategory, StudyNote } from '../data/curriculumData';

const NOTE_CATEGORIES: NoteCategory[] = [
  'SAP EWM',
  'SAP MM',
  'Arabic',
  'German',
  'AI / ML',
  'Web Dev',
  'General',
];

const STORAGE_TYPE_ROWS = [
  {
    indicator: '1 (Standard)',
    behavior: 'One bin per handling unit coordinate',
    capacityCheck: 'Weight + Volume Max Limit',
    useCase: 'High Rack automated storage',
  },
  {
    indicator: '2 (Bulk)',
    behavior: 'Block storage with multiple stacks',
    capacityCheck: 'Block definition & stack count',
    useCase: 'Chemical or heavy floor crates',
  },
  {
    indicator: '7 (Pallet)',
    behavior: 'Fixed bin assignment per material master',
    capacityCheck: 'Zero checks or bin volume max',
    useCase: 'Fast-mover picking front line',
  },
];

export function NotesPage() {
  const {
    studyNotes,
    addStudyNote,
    updateStudyNote,
    deleteStudyNote,
    togglePinStudyNote,
    toggleBookmarkStudyNote,
    toggleNoteChecklistItem,
    exportNotesVaultJson,
    navigate,
    copyToClipboard,
    showToast,
  } = useLearning();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | NoteCategory>('All');
  const [activeNoteId, setActiveNoteId] = useState<string>(() => studyNotes[0]?.id || '');
  const [mobilePane, setMobilePane] = useState<'list' | 'editor'>('list');

  // Inline editor drafts
  const [titleDraft, setTitleDraft] = useState('');
  const [tCodesDraft, setTCodesDraft] = useState('');
  const [contentDraft, setContentDraft] = useState('');
  const [proTipDraft, setProTipDraft] = useState('');
  const [codeSnippetDraft, setCodeSnippetDraft] = useState('');
  const [newChecklistText, setNewChecklistText] = useState('');
  const [newTagInput, setNewTagInput] = useState('');
  const [showNewNoteModal, setShowNewNoteModal] = useState(false);

  // New note modal state
  const [createTitle, setCreateTitle] = useState('');
  const [createCategory, setCreateCategory] = useState<NoteCategory>('SAP EWM');
  const [createTCodes, setCreateTCodes] = useState('');
  const [createContent, setCreateContent] = useState('');
  const [createCodeSnippet, setCreateCodeSnippet] = useState('');

  const activeNote = useMemo(
    () => studyNotes.find((n) => n.id === activeNoteId) || studyNotes[0] || null,
    [studyNotes, activeNoteId]
  );

  useEffect(() => {
    if (activeNote) {
      setTitleDraft(activeNote.title);
      setTCodesDraft(activeNote.tCodes || '');
      setContentDraft(activeNote.content);
      setProTipDraft(activeNote.proTip || '');
      setCodeSnippetDraft(activeNote.codeSnippet || '');
    }
  }, [activeNote?.id]);

  // Ctrl+N shortcut inside Notes Vault
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'n') {
        e.preventDefault();
        setShowNewNoteModal(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const getNoteCategory = (note: StudyNote): NoteCategory => {
    if (note.category) return note.category;
    if (note.module === 'EWM') return 'SAP EWM';
    if (note.module === 'MM' || note.module === 'FI') return 'SAP MM';
    return 'General';
  };

  const categoryCounts = useMemo(() => {
    const map: Record<string, number> = { All: studyNotes.length };
    NOTE_CATEGORIES.forEach((c) => {
      map[c] = studyNotes.filter((n) => getNoteCategory(n) === c).length;
    });
    return map;
  }, [studyNotes]);

  const filteredNotes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return studyNotes.filter((n) => {
      const cat = getNoteCategory(n);
      if (selectedCategory !== 'All' && cat !== selectedCategory) return false;
      if (!q) return true;
      return (
        n.title.toLowerCase().includes(q) ||
        n.content.toLowerCase().includes(q) ||
        (n.tCodes || '').toLowerCase().includes(q) ||
        (n.tags || []).some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [studyNotes, selectedCategory, searchQuery]);

  const pinnedNotes = filteredNotes.filter((n) => n.pinned);
  const recentNotes = filteredNotes.filter((n) => !n.pinned);

  const countWords = (text: string) =>
    text
      .trim()
      .split(/\s+/)
      .filter(Boolean).length;

  const vaultBytesEstimate = useMemo(() => {
    const jsonSize = new Blob([JSON.stringify(studyNotes)]).size;
    return Math.max(12, Math.round(jsonSize / 1024));
  }, [studyNotes]);

  const handleSaveActiveNote = () => {
    if (!activeNote) return;
    if (!titleDraft.trim() || !contentDraft.trim()) {
      showToast('Note title and body cannot be empty.', 'warning');
      return;
    }
    updateStudyNote(activeNote.id, {
      title: titleDraft.trim(),
      tCodes: tCodesDraft.trim(),
      content: contentDraft.trim(),
      proTip: proTipDraft.trim() || undefined,
      codeSnippet: codeSnippetDraft.trim() || undefined,
    });
  };

  const handleCategoryChange = (cat: NoteCategory) => {
    if (!activeNote) return;
    const modMap: Record<NoteCategory, StudyNote['module']> = {
      'SAP EWM': 'EWM',
      'SAP MM': 'MM',
      Arabic: 'General',
      German: 'General',
      'AI / ML': 'General',
      'Web Dev': 'General',
      General: 'General',
    };
    updateStudyNote(activeNote.id, { category: cat, module: modMap[cat] });
  };

  const handleAddChecklistItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeNote || !newChecklistText.trim()) return;
    const nextList = [
      ...(activeNote.checklist || []),
      {
        id: `chk-${Date.now()}`,
        text: newChecklistText.trim(),
        done: false,
      },
    ];
    updateStudyNote(activeNote.id, { checklist: nextList });
    setNewChecklistText('');
  };

  const handleAddTag = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeNote || !newTagInput.trim()) return;
    const formatted = newTagInput.trim().startsWith('#')
      ? newTagInput.trim().toLowerCase()
      : `#${newTagInput.trim().toLowerCase()}`;
    const existing = activeNote.tags || [];
    if (!existing.includes(formatted)) {
      updateStudyNote(activeNote.id, { tags: [...existing, formatted] });
    }
    setNewTagInput('');
  };

  const handleRemoveTag = (tag: string) => {
    if (!activeNote) return;
    updateStudyNote(activeNote.id, {
      tags: (activeNote.tags || []).filter((t) => t !== tag),
    });
  };

  const handleExportSingleMarkdown = () => {
    if (!activeNote) return;
    const mdLines = [
      `# ${titleDraft}`,
      `Category: ${getNoteCategory(activeNote)} | T-Codes: ${tCodesDraft || 'N/A'}`,
      ``,
      contentDraft,
      proTipDraft ? `\n> Pro-Tip: ${proTipDraft}` : '',
      codeSnippetDraft ? `\n\`\`\`\n${codeSnippetDraft}\n\`\`\`` : '',
      activeNote.checklist?.length
        ? `\n## Checklist\n${activeNote.checklist
            .map((c) => `- [${c.done ? 'x' : ' '}] ${c.text}`)
            .join('\n')}`
        : '',
    ];
    const blob = new Blob([mdLines.filter(Boolean).join('\n')], {
      type: 'text/markdown;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${activeNote.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 48)}.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast('Exported note as Markdown (.md)', 'success');
  };

  const handleCreateNewNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!createTitle.trim() || !createContent.trim()) {
      showToast('Enter a title and study content.', 'warning');
      return;
    }
    const modMap: Record<NoteCategory, StudyNote['module']> = {
      'SAP EWM': 'EWM',
      'SAP MM': 'MM',
      Arabic: 'General',
      German: 'General',
      'AI / ML': 'General',
      'Web Dev': 'General',
      General: 'General',
    };
    addStudyNote({
      title: createTitle.trim(),
      category: createCategory,
      module: modMap[createCategory],
      tCodes: createTCodes.trim(),
      content: createContent.trim(),
      codeSnippet: createCodeSnippet.trim() || undefined,
      tags: [`#${createCategory.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`],
    });
    setCreateTitle('');
    setCreateTCodes('');
    setCreateContent('');
    setCreateCodeSnippet('');
    setShowNewNoteModal(false);
    setMobilePane('editor');
  };

  const renderNoteListCard = (note: StudyNote) => {
    const isActive = activeNote?.id === note.id;
    const cat = getNoteCategory(note);
    const doneTasks = (note.checklist || []).filter((c) => c.done).length;
    const totalTasks = (note.checklist || []).length;
    return (
      <button
        key={note.id}
        type="button"
        onClick={() => {
          setActiveNoteId(note.id);
          setMobilePane('editor');
        }}
        className={`w-full text-left rounded-xl p-4 transition-all cursor-pointer ${
          isActive
            ? 'bg-surface-container-lowest shadow-md ring-2 ring-primary'
            : 'bg-surface-container-lowest hover:bg-surface-container-low shadow-xs'
        }`}
      >
        <div className="flex items-center justify-between gap-2 mb-1.5">
          <div className="flex items-center gap-2 text-[11px] font-semibold text-primary">
            <span>{cat}</span>
            {note.pinned && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-tertiary inline-flex items-center gap-0.5">
                  <Pin className="w-3 h-3" /> Pinned
                </span>
              </>
            )}
          </div>
          <span className="text-[11px] text-on-surface-variant whitespace-nowrap">
            {note.updatedAt}
          </span>
        </div>
        <h3 className="text-[15px] font-bold text-on-surface line-clamp-1 mb-1">{note.title}</h3>
        <p className="text-[13px] text-on-surface-variant line-clamp-2 leading-snug">
          {note.content}
        </p>
        {(totalTasks > 0 || note.tCodes) && (
          <div className="flex items-center justify-between mt-2.5 pt-2 border-t border-surface-container text-[11px] font-semibold text-on-surface-variant">
            {totalTasks > 0 ? (
              <span className="tabular-nums">
                {doneTasks}/{totalTasks} tasks complete
              </span>
            ) : (
              <span className="font-mono text-primary truncate max-w-[160px]">{note.tCodes}</span>
            )}
            <span className="tabular-nums">{countWords(note.content)} words</span>
          </div>
        )}
      </button>
    );
  };

  return (
    <div className="flex flex-col w-full pb-12">
      {/* Top Command & Breadcrumb Surface */}
      <section className="w-full bg-surface-container-low/80 border-b border-outline-variant/25 px-4 sm:px-6 py-4">
        <div className="max-w-7xl mx-auto flex flex-col gap-3.5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-1.5 text-[12px] font-semibold text-on-surface-variant"
            >
              <button
                type="button"
                onClick={() => navigate('home')}
                className="hover:text-primary transition-colors"
              >
                Learning Hub
              </button>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="text-primary">Personal Study Notes</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums text-on-surface">
                {studyNotes.length} Notes Saved
              </span>
            </nav>

            <div className="flex items-center gap-2 text-[12px] font-semibold text-tertiary">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>Local Vault Active</span>
              <span className="text-on-surface-variant hidden sm:inline font-normal">
                · S/4HANA SAP Help Reference
              </span>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-2xl">
              <Search className="w-4 h-4 text-on-surface-variant absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search notes, T-codes (/SCWM/MON, OBYC), or keywords..."
                className="w-full pl-10 pr-9 py-2.5 rounded-lg bg-surface-container-lowest text-[14px] text-on-surface placeholder:text-on-surface-variant/70 focus:outline-none focus:ring-2 focus:ring-primary shadow-xs"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear notes search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-on-surface"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="flex items-center justify-between sm:justify-end gap-2">
              <div className="inline-flex rounded-lg bg-surface-container-lowest p-1 shadow-xs lg:hidden">
                <button
                  type="button"
                  onClick={() => setMobilePane('list')}
                  className={`px-3 py-1 rounded text-[12px] font-semibold ${
                    mobilePane === 'list'
                      ? 'bg-primary text-on-primary'
                      : 'text-on-surface-variant'
                  }`}
                >
                  List
                </button>
                <button
                  type="button"
                  onClick={() => setMobilePane('editor')}
                  className={`px-3 py-1 rounded text-[12px] font-semibold ${
                    mobilePane === 'editor'
                      ? 'bg-primary text-on-primary'
                      : 'text-on-surface-variant'
                  }`}
                >
                  Editor
                </button>
              </div>

              <button
                type="button"
                onClick={() => setShowNewNoteModal(true)}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg bg-primary-container hover:bg-primary text-on-primary-container text-[13px] font-semibold shadow-sm transition-colors whitespace-nowrap shrink-0"
              >
                <Plus className="w-4 h-4" />
                <span>New Note</span>
                <kbd className="hidden sm:inline-block ml-1 px-1.5 py-0.5 rounded bg-white/15 font-mono text-[10px]">
                  Ctrl+N
                </kbd>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Master-Detail Workspace */}
      <section className="max-w-7xl mx-auto w-full px-4 sm:px-6 pt-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* LEFT SIDEBAR: Filter & Note Cards */}
          <aside
            className={`lg:col-span-4 flex flex-col gap-4 ${
              mobilePane === 'editor' ? 'hidden lg:flex' : 'flex'
            }`}
          >
            {/* Interactive Filter Buttons */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
              {(['All', 'SAP EWM', 'SAP MM', 'Arabic', 'German', 'AI / ML', 'Web Dev'] as const).map(
                (cat) => {
                  const active = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-3 py-1.5 rounded-lg text-[12px] font-semibold whitespace-nowrap shrink-0 transition-colors tabular-nums ${
                        active
                          ? 'bg-primary text-on-primary shadow-xs'
                          : 'bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container'
                      }`}
                    >
                      {cat} ({categoryCounts[cat] ?? 0})
                    </button>
                  );
                }
              )}
            </div>

            {filteredNotes.length === 0 ? (
              <div className="rounded-xl bg-surface-container-lowest p-6 text-center shadow-xs">
                <FileText className="w-7 h-7 text-on-surface-variant mx-auto mb-2" />
                <p className="text-[14px] font-semibold text-on-surface">
                  No matching notes found
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('All');
                  }}
                  className="mt-3 px-3 py-1.5 rounded-lg bg-surface-container text-primary text-[12px] font-semibold"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-2.5">
                {pinnedNotes.length > 0 && (
                  <>
                    <div className="flex items-center justify-between px-1">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-on-surface-variant">
                        Pinned Documents
                      </span>
                      <span className="text-[11px] text-on-surface-variant tabular-nums">
                        {pinnedNotes.length} pinned
                      </span>
                    </div>
                    {pinnedNotes.map(renderNoteListCard)}
                  </>
                )}

                {recentNotes.length > 0 && (
                  <>
                    <div className="flex items-center justify-between px-1 pt-2">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-on-surface-variant">
                        Recent Study Entries
                      </span>
                      <span className="text-[11px] text-on-surface-variant">Sorted by recency</span>
                    </div>
                    {recentNotes.map(renderNoteListCard)}
                  </>
                )}
              </div>
            )}

            {/* Local Vault Footprint */}
            <div className="bg-surface-container-low rounded-xl p-4 flex flex-col gap-2">
              <div className="flex items-center justify-between text-[12px] font-semibold">
                <span className="text-on-surface inline-flex items-center gap-1.5">
                  <HardDrive className="w-4 h-4 text-tertiary" />
                  Local Vault Footprint
                </span>
                <span className="text-on-surface-variant tabular-nums">
                  {vaultBytesEstimate} KB / 5,120 KB
                </span>
              </div>
              <div className="w-full bg-surface-container-highest h-2 rounded-full overflow-hidden">
                <div
                  className="bg-primary h-full rounded-full transition-all"
                  style={{
                    width: `${Math.min(100, Math.max(4, Math.round((vaultBytesEstimate / 5120) * 100)))}%`,
                  }}
                />
              </div>
              <div className="flex items-center justify-between text-[11px] text-on-surface-variant">
                <span>Browser LocalStorage + JSON</span>
                <button
                  type="button"
                  onClick={exportNotesVaultJson}
                  className="font-semibold text-primary hover:underline"
                >
                  Export Vault (.json)
                </button>
              </div>
            </div>
          </aside>

          {/* RIGHT PANE: Rich Document Workspace */}
          <div
            className={`lg:col-span-8 bg-surface-container-lowest rounded-2xl shadow-sm flex flex-col min-h-[680px] overflow-hidden ${
              mobilePane === 'list' ? 'hidden lg:flex' : 'flex'
            }`}
          >
            {activeNote ? (
              <>
                {/* Mobile Back Bar */}
                <div className="lg:hidden flex items-center justify-between px-4 py-2.5 bg-surface-container-low border-b border-surface-container">
                  <button
                    type="button"
                    onClick={() => setMobilePane('list')}
                    className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-primary"
                  >
                    <ArrowLeft className="w-4 h-4" /> Back to All Notes
                  </button>
                  <span className="text-[11px] font-semibold text-on-surface-variant">
                    Editor View
                  </span>
                </div>

                {/* Metadata & Actions Header */}
                <div className="p-5 sm:p-6 border-b border-surface-container flex flex-col gap-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <select
                        aria-label="Note Category"
                        value={getNoteCategory(activeNote)}
                        onChange={(e) => handleCategoryChange(e.target.value as NoteCategory)}
                        className="px-3 py-1.5 rounded-lg bg-surface-container text-[12px] font-semibold text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                      >
                        {NOTE_CATEGORIES.map((c) => (
                          <option key={c} value={c}>
                            {c} Track
                          </option>
                        ))}
                      </select>

                      <span className="inline-flex items-center gap-1 text-[12px] font-semibold text-tertiary">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Vault Synced
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => togglePinStudyNote(activeNote.id)}
                        title={activeNote.pinned ? 'Unpin note' : 'Pin note'}
                        className={`p-2 rounded-lg transition-colors ${
                          activeNote.pinned
                            ? 'bg-tertiary-fixed text-on-tertiary-fixed'
                            : 'hover:bg-surface-container text-on-surface-variant'
                        }`}
                      >
                        <Pin className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleBookmarkStudyNote(activeNote.id)}
                        title="Bookmark note"
                        className={`p-2 rounded-lg transition-colors ${
                          activeNote.bookmarked
                            ? 'bg-primary-fixed text-primary'
                            : 'hover:bg-surface-container text-on-surface-variant'
                        }`}
                      >
                        <Bookmark className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={handleExportSingleMarkdown}
                        title="Download Markdown (.md)"
                        className="p-2 rounded-lg hover:bg-surface-container text-on-surface-variant hover:text-on-surface transition-colors"
                      >
                        <Download className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          deleteStudyNote(activeNote.id);
                          setMobilePane('list');
                        }}
                        title="Delete note"
                        className="p-2 rounded-lg hover:bg-error-container/60 text-on-surface-variant hover:text-error transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={handleSaveActiveNote}
                        className="ml-1 px-3.5 py-1.5 rounded-lg bg-primary-container hover:bg-primary text-on-primary-container text-[12px] font-semibold transition-colors"
                      >
                        Save Changes
                      </button>
                    </div>
                  </div>

                  <div>
                    <input
                      type="text"
                      value={titleDraft}
                      onChange={(e) => setTitleDraft(e.target.value)}
                      onBlur={handleSaveActiveNote}
                      placeholder="Enter note title..."
                      className="w-full text-[22px] sm:text-[26px] font-bold text-on-surface bg-transparent focus:outline-none"
                    />
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] text-on-surface-variant mt-1">
                      <span>Updated {activeNote.updatedAt}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{countWords(contentDraft)} words</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{activeNote.revisions || 1} revisions</span>
                      <span aria-hidden="true">·</span>
                      <input
                        type="text"
                        value={tCodesDraft}
                        onChange={(e) => setTCodesDraft(e.target.value)}
                        onBlur={handleSaveActiveNote}
                        placeholder="Add T-Codes (e.g. /SCWM/MON)"
                        className="font-mono text-[12px] font-semibold text-primary bg-surface-container-low px-2 py-0.5 rounded focus:outline-none min-w-[180px]"
                      />
                    </div>
                  </div>
                </div>

                {/* Quick Structure Toolbar */}
                <div className="bg-surface-container-low px-5 py-2 border-b border-surface-container flex items-center gap-2 flex-wrap">
                  <button
                    type="button"
                    onClick={() =>
                      updateStudyNote(activeNote.id, {
                        proTip:
                          proTipDraft ||
                          'Always verify the Warehouse Number (WH01) and Availability Group before executing stock postings.',
                      })
                    }
                    className="px-2.5 py-1 rounded-md hover:bg-surface-container-high text-[12px] font-semibold text-on-surface-variant hover:text-primary inline-flex items-center gap-1 transition-colors"
                  >
                    <Lightbulb className="w-3.5 h-3.5" /> Add Pro-Tip
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const sample =
                        codeSnippetDraft ||
                        '/SCWM/MON -> Inbound -> Warehouse Tasks\n/SCWM/PRDI -> Post Goods Receipt';
                      setCodeSnippetDraft(sample);
                      updateStudyNote(activeNote.id, { codeSnippet: sample });
                    }}
                    className="px-2.5 py-1 rounded-md hover:bg-surface-container-high text-[12px] font-semibold text-on-surface-variant hover:text-primary inline-flex items-center gap-1 transition-colors"
                  >
                    <Terminal className="w-3.5 h-3.5" /> Code / T-Code Block
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      updateStudyNote(activeNote.id, {
                        showStorageComparisonTable: !activeNote.showStorageComparisonTable,
                      })
                    }
                    className="px-2.5 py-1 rounded-md hover:bg-surface-container-high text-[12px] font-semibold text-on-surface-variant hover:text-primary inline-flex items-center gap-1 transition-colors"
                  >
                    <TableIcon className="w-3.5 h-3.5" />{' '}
                    {activeNote.showStorageComparisonTable
                      ? 'Hide Storage Table'
                      : 'Insert Storage Table'}
                  </button>
                </div>

                {/* Note Body & Rich Structured Modules */}
                <div className="p-5 sm:p-6 flex flex-col gap-5 flex-1">
                  <textarea
                    rows={5}
                    value={contentDraft}
                    onChange={(e) => setContentDraft(e.target.value)}
                    onBlur={handleSaveActiveNote}
                    className="w-full text-[15px] leading-relaxed text-on-surface bg-surface-container-low/50 rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-primary/40 resize-y"
                  />

                  {/* Architect Pro-Tip Box (clean hairline surface without left stripe) */}
                  {(activeNote.proTip || proTipDraft) && (
                    <div className="rounded-xl bg-surface-container-low p-4 border border-outline-variant/25 flex items-start gap-3">
                      <Lightbulb className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                      <div className="flex-1 min-w-0">
                        <span className="text-[13px] font-bold text-on-surface block mb-1">
                          Architect Pro-Tip
                        </span>
                        <textarea
                          rows={2}
                          value={proTipDraft}
                          onChange={(e) => setProTipDraft(e.target.value)}
                          onBlur={handleSaveActiveNote}
                          className="w-full bg-transparent text-[13px] text-on-surface-variant leading-relaxed focus:outline-none resize-none"
                        />
                      </div>
                    </div>
                  )}

                  {/* Copyable T-Code Flow Block */}
                  {(activeNote.codeSnippet || codeSnippetDraft) && (
                    <div className="rounded-xl bg-inverse-surface text-inverse-on-surface p-4 font-mono text-[13px] leading-6 relative">
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="text-[11px] font-semibold text-tertiary-fixed flex items-center gap-1.5">
                          <Terminal className="w-3.5 h-3.5" /> Primary Execution Syntax &amp; Flow
                        </span>
                        <button
                          type="button"
                          onClick={() => copyToClipboard(codeSnippetDraft, 'T-Code sequence')}
                          className="px-2.5 py-1 rounded bg-white/10 hover:bg-white/20 text-[11px] font-semibold inline-flex items-center gap-1 transition-colors"
                        >
                          <Copy className="w-3 h-3" /> Copy T-Codes
                        </button>
                      </div>
                      <textarea
                        rows={4}
                        value={codeSnippetDraft}
                        onChange={(e) => setCodeSnippetDraft(e.target.value)}
                        onBlur={handleSaveActiveNote}
                        className="w-full bg-transparent text-inverse-on-surface focus:outline-none resize-y font-mono text-[13px] leading-6"
                      />
                    </div>
                  )}

                  {/* Interactive Study Checklist */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-[15px] font-bold text-on-surface inline-flex items-center gap-1.5">
                        <ListChecks className="w-4 h-4 text-primary" />
                        Verification Checklist
                      </h3>
                      <span className="text-[11px] font-semibold text-on-surface-variant tabular-nums">
                        {(activeNote.checklist || []).filter((c) => c.done).length} /{' '}
                        {(activeNote.checklist || []).length} checked
                      </span>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      {(activeNote.checklist || []).map((item) => (
                        <label
                          key={item.id}
                          className="flex items-start gap-3 p-2.5 rounded-lg hover:bg-surface-container-low cursor-pointer transition-colors"
                        >
                          <input
                            type="checkbox"
                            checked={item.done}
                            onChange={() => toggleNoteChecklistItem(activeNote.id, item.id)}
                            className="mt-1 w-4 h-4 accent-primary rounded cursor-pointer shrink-0"
                          />
                          <div className="flex flex-col min-w-0">
                            <span
                              className={`text-[14px] ${
                                item.done
                                  ? 'line-through text-on-surface-variant'
                                  : 'font-medium text-on-surface'
                              }`}
                            >
                              {item.text}
                            </span>
                            {item.subtitle && (
                              <span className="text-[12px] text-on-surface-variant">
                                {item.subtitle}
                              </span>
                            )}
                          </div>
                        </label>
                      ))}
                    </div>

                    <form onSubmit={handleAddChecklistItem} className="flex items-center gap-2 mt-2">
                      <input
                        type="text"
                        value={newChecklistText}
                        onChange={(e) => setNewChecklistText(e.target.value)}
                        placeholder="Add verification task..."
                        className="flex-1 px-3 py-1.5 rounded-lg bg-surface-container-low text-[13px] text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/40"
                      />
                      <button
                        type="submit"
                        className="px-3 py-1.5 rounded-lg bg-surface-container text-primary text-[12px] font-semibold hover:bg-surface-container-high transition-colors"
                      >
                        Add Task
                      </button>
                    </form>
                  </div>

                  {/* Storage Type Reference Table */}
                  {activeNote.showStorageComparisonTable && (
                    <div>
                      <h3 className="text-[15px] font-bold text-on-surface mb-2">
                        Storage Type Behavior Comparison
                      </h3>
                      <div className="w-full overflow-x-auto rounded-xl border border-surface-container">
                        <table className="w-full text-left text-[13px] border-collapse">
                          <thead>
                            <tr className="bg-surface-container text-on-surface font-semibold">
                              <th className="p-3">Indicator</th>
                              <th className="p-3">Behavior</th>
                              <th className="p-3">Capacity Check Method</th>
                              <th className="p-3">Typical EWM Use</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-surface-container">
                            {STORAGE_TYPE_ROWS.map((row) => (
                              <tr key={row.indicator} className="hover:bg-surface-container-low/50">
                                <td className="p-3 font-mono text-primary font-semibold whitespace-nowrap">
                                  {row.indicator}
                                </td>
                                <td className="p-3 text-on-surface">{row.behavior}</td>
                                <td className="p-3 text-on-surface-variant">{row.capacityCheck}</td>
                                <td className="p-3 text-on-surface">{row.useCase}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
                </div>

                {/* Tags Footer */}
                <div className="px-5 sm:px-6 py-3.5 border-t border-surface-container bg-surface-container-low/40 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-[12px] font-semibold text-on-surface-variant inline-flex items-center gap-1">
                      <Tag className="w-3.5 h-3.5" /> Tags:
                    </span>
                    {(activeNote.tags || []).map((tag) => (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => handleRemoveTag(tag)}
                        title="Click to remove tag"
                        className="text-[12px] font-semibold text-primary hover:text-error transition-colors"
                      >
                        {tag}
                      </button>
                    ))}
                    <form onSubmit={handleAddTag} className="inline-flex items-center gap-1">
                      <input
                        type="text"
                        value={newTagInput}
                        onChange={(e) => setNewTagInput(e.target.value)}
                        placeholder="+ tag"
                        className="w-20 px-2 py-0.5 rounded bg-surface-container-lowest text-[11px] text-on-surface focus:outline-none border border-outline-variant/30"
                      />
                    </form>
                  </div>
                  <span className="text-[11px] font-semibold text-on-surface-variant">
                    Persisted in Local Vault
                  </span>
                </div>
              </>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center p-10 text-center">
                <FileText className="w-10 h-10 text-on-surface-variant mb-3" />
                <p className="text-[16px] font-bold text-on-surface">No notes yet</p>
                <button
                  type="button"
                  onClick={() => setShowNewNoteModal(true)}
                  className="mt-4 px-4 py-2 rounded-lg bg-primary text-on-primary text-[13px] font-semibold"
                >
                  Create Your First Note
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* New Note Modal */}
      {showNewNoteModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-inverse-surface/60 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label="Create New Study Note"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowNewNoteModal(false);
          }}
        >
          <form
            onSubmit={handleCreateNewNote}
            className="w-full max-w-lg rounded-2xl bg-surface-container-lowest shadow-2xl p-6 flex flex-col gap-4"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-[18px] font-bold text-on-surface">Create Study Note</h2>
              <button
                type="button"
                onClick={() => setShowNewNoteModal(false)}
                className="p-1.5 rounded-lg hover:bg-surface-container text-on-surface-variant"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-[11px] font-semibold text-on-surface-variant block mb-1">
                  Track Category
                </label>
                <select
                  value={createCategory}
                  onChange={(e) => setCreateCategory(e.target.value as NoteCategory)}
                  className="w-full px-3 py-2 rounded-lg bg-surface-container-low text-[13px] font-semibold text-on-surface focus:outline-none"
                >
                  {NOTE_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-[11px] font-semibold text-on-surface-variant block mb-1">
                  T-Codes / Topic Ref
                </label>
                <input
                  type="text"
                  value={createTCodes}
                  onChange={(e) => setCreateTCodes(e.target.value)}
                  placeholder="/SCWM/PRDI, OBYC..."
                  className="w-full px-3 py-2 rounded-lg bg-surface-container-low text-[13px] font-mono text-on-surface focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="text-[11px] font-semibold text-on-surface-variant block mb-1">
                Note Title
              </label>
              <input
                type="text"
                value={createTitle}
                onChange={(e) => setCreateTitle(e.target.value)}
                placeholder="e.g. POSC Step IB02 Deconsolidation Setup"
                className="w-full px-3 py-2 rounded-lg bg-surface-container-low text-[14px] font-semibold text-on-surface focus:outline-none"
              />
            </div>

            <div>
              <label className="text-[11px] font-semibold text-on-surface-variant block mb-1">
                Summary &amp; Key Rules
              </label>
              <textarea
                rows={4}
                value={createContent}
                onChange={(e) => setCreateContent(e.target.value)}
                placeholder="Write configuration notes, vocabulary, or exam takeaways..."
                className="w-full px-3 py-2 rounded-lg bg-surface-container-low text-[13px] text-on-surface focus:outline-none resize-y"
              />
            </div>

            <div>
              <label className="text-[11px] font-semibold text-on-surface-variant block mb-1">
                T-Code Sequence / Snippet (Optional)
              </label>
              <textarea
                rows={2}
                value={createCodeSnippet}
                onChange={(e) => setCreateCodeSnippet(e.target.value)}
                placeholder="VL31N -> /SCWM/PRDI -> /SCWM/RFUI"
                className="w-full px-3 py-2 rounded-lg bg-surface-container-low text-[12px] font-mono text-on-surface focus:outline-none resize-none"
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowNewNoteModal(false)}
                className="px-4 py-2 rounded-lg bg-surface-container text-[13px] font-semibold text-on-surface"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-primary-container hover:bg-primary text-on-primary-container text-[13px] font-semibold"
              >
                Save to Vault
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
