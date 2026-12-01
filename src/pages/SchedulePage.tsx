import React, { useState, useMemo } from 'react';
import {
  Clock,
  List,
  LayoutGrid,
  Plus,
  Check,
  Bell,
  BellOff,
  Moon,
  Sun,
  MapPin,
  Pencil,
  Trash2,
  FileText,
  FolderOpen,
  X,
  CheckCircle2,
  Cloud,
} from 'lucide-react';
import { useLearning } from '../context/LearningContext';
import {
  PRAYER_TIMINGS_DATA,
  ScheduleBlock,
  ScheduleTrack,
  WEEKLY_MATRIX_ROWS,
} from '../data/curriculumData';

const WEEK_DAYS = [
  { key: 'mon', short: 'MON', date: '15', full: 'Monday, 15 December 2025' },
  { key: 'tue', short: 'TUE', date: '16', full: 'Tuesday, 16 December 2025' },
  { key: 'wed', short: 'WED', date: '17', full: 'Wednesday, 17 December 2025' },
  { key: 'thu', short: 'TODAY', date: '18 THU', full: 'Thursday, 18 December 2025', isToday: true },
  { key: 'fri', short: 'FRI', date: '19', full: 'Friday, 19 December 2025' },
  { key: 'sat', short: 'SAT', date: '20', full: 'Saturday, 20 December 2025' },
  { key: 'sun', short: 'SUN', date: '21', full: 'Sunday, 21 December 2025' },
];

const TRACK_META: Record<
  ScheduleTrack,
  {
    label: string;
    dot: string;
    cardBg: string;
    cardBorder: string;
    timeBadge: string;
    tagBadge: string;
    accentColor: string;
  }
> = {
  'sap-ewm': {
    label: 'SAP EWM',
    dot: 'bg-[#0070F2]',
    cardBg: 'bg-blue-50/45',
    cardBorder: 'border-blue-100 hover:border-blue-300',
    timeBadge: 'text-[#0070F2] bg-blue-100/80',
    tagBadge: 'text-primary bg-surface-container-lowest border border-blue-200',
    accentColor: '#0070F2',
  },
  arabic: {
    label: 'Arabic',
    dot: 'bg-[#07838F]',
    cardBg: 'bg-teal-50/45',
    cardBorder: 'border-teal-100 hover:border-teal-300',
    timeBadge: 'text-[#07838F] bg-teal-100/70',
    tagBadge: 'text-[#07838F] bg-surface-container-lowest border border-teal-200',
    accentColor: '#07838F',
  },
  german: {
    label: 'German',
    dot: 'bg-[#E9730C]',
    cardBg: 'bg-amber-50/45',
    cardBorder: 'border-amber-100 hover:border-amber-300',
    timeBadge: 'text-[#E9730C] bg-amber-100/70',
    tagBadge: 'text-[#E9730C] bg-surface-container-lowest border border-amber-200',
    accentColor: '#E9730C',
  },
  'ai-web': {
    label: 'AI & Web',
    dot: 'bg-[#6C4BC1]',
    cardBg: 'bg-purple-50/40',
    cardBorder: 'border-purple-200 hover:border-purple-300',
    timeBadge: 'text-white bg-[#6C4BC1]',
    tagBadge: 'text-purple-700 bg-purple-50 border border-purple-200',
    accentColor: '#6C4BC1',
  },
  prayer: {
    label: 'Prayer & Break',
    dot: 'bg-emerald-600',
    cardBg: 'bg-emerald-50/60',
    cardBorder: 'border-emerald-200 hover:border-emerald-300',
    timeBadge: 'text-emerald-800 bg-emerald-100',
    tagBadge: 'text-emerald-700 bg-surface-container-lowest border border-emerald-200',
    accentColor: '#107E3E',
  },
};

function formatTime12h(time24: string): string {
  const [hStr, mStr] = time24.split(':');
  const h = Number(hStr);
  const m = mStr || '00';
  if (Number.isNaN(h)) return time24;
  const suffix = h >= 12 ? 'PM' : 'AM';
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${String(h12).padStart(2, '0')}:${m} ${suffix}`;
}

export function SchedulePage() {
  const {
    scheduleBlocks,
    toggleScheduleBlock,
    toggleDualSubSlot,
    addScheduleBlock,
    deleteScheduleBlock,
    updateDualSubSlots,
    studyNotes,
    resources,
    modules,
    navigate,
    showToast,
  } = useLearning();

  const [selectedDayKey, setSelectedDayKey] = useState('thu');
  const [viewMode, setViewMode] = useState<'day' | 'week'>('day');
  const [prayerAlertsOn, setPrayerAlertsOn] = useState(false);
  const [showPrayerSettings, setShowPrayerSettings] = useState(false);
  const [prayerCity, setPrayerCity] = useState('Secunderabad');

  // Modals
  const [showAddModal, setShowAddModal] = useState(false);
  const [newTrack, setNewTrack] = useState<ScheduleTrack>('sap-ewm');
  const [newStartTime, setNewStartTime] = useState('13:00');
  const [newEndTime, setNewEndTime] = useState('14:00');
  const [newTopic, setNewTopic] = useState('');
  const [newNotes, setNewNotes] = useState('');

  const [editingDualBlock, setEditingDualBlock] = useState<ScheduleBlock | null>(null);
  const [subSlotADraft, setSubSlotADraft] = useState('');
  const [subSlotBDraft, setSubSlotBDraft] = useState('');

  const activeDay = useMemo(
    () => WEEK_DAYS.find((d) => d.key === selectedDayKey) || WEEK_DAYS[3],
    [selectedDayKey]
  );

  const ewmModule = useMemo(
    () => modules.find((m) => m.id === 'EWM'),
    [modules]
  );

  // Study hours breakdown computed dynamically from scheduleBlocks
  const hoursBreakdown = useMemo(() => {
    const totals: Record<ScheduleTrack, number> = {
      'sap-ewm': 0,
      'ai-web': 0,
      arabic: 0,
      german: 0,
      prayer: 0,
    };
    scheduleBlocks.forEach((b) => {
      totals[b.track] = (totals[b.track] || 0) + b.durationMins;
    });
    const studyMinsTotal =
      totals['sap-ewm'] + totals['ai-web'] + totals.arabic + totals.german;
    const safeTotal = Math.max(1, studyMinsTotal);

    const items = [
      {
        key: 'sap-ewm' as const,
        label: 'SAP EWM',
        hours: (totals['sap-ewm'] / 60).toFixed(1),
        pct: Math.round((totals['sap-ewm'] / safeTotal) * 100),
        color: '#0070F2',
      },
      {
        key: 'ai-web' as const,
        label: 'AI / Web',
        hours: (totals['ai-web'] / 60).toFixed(1),
        pct: Math.round((totals['ai-web'] / safeTotal) * 100),
        color: '#6C4BC1',
      },
      {
        key: 'arabic' as const,
        label: 'Arabic',
        hours: (totals.arabic / 60).toFixed(1),
        pct: Math.round((totals.arabic / safeTotal) * 100),
        color: '#07838F',
      },
      {
        key: 'german' as const,
        label: 'German',
        hours: (totals.german / 60).toFixed(1),
        pct: Math.round((totals.german / safeTotal) * 100),
        color: '#E9730C',
      },
    ];

    const totalHoursDisplay = (studyMinsTotal / 60).toFixed(1);
    return { items, totalHoursDisplay };
  }, [scheduleBlocks]);

  const handleOpenEditDual = (block: ScheduleBlock) => {
    setEditingDualBlock(block);
    setSubSlotADraft(block.subSlotA?.description || '');
    setSubSlotBDraft(block.subSlotB?.description || '');
  };

  const handleSaveDual = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingDualBlock) return;
    updateDualSubSlots(editingDualBlock.id, subSlotADraft.trim(), subSlotBDraft.trim());
    setEditingDualBlock(null);
  };

  const handleCreateSession = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTopic.trim()) {
      showToast('Please enter a topic title for your session', 'warning');
      return;
    }
    const [sh, sm] = newStartTime.split(':').map(Number);
    const [eh, em] = newEndTime.split(':').map(Number);
    const startTotal = (sh || 0) * 60 + (sm || 0);
    const endTotal = (eh || 0) * 60 + (em || 0);
    const durationMins = endTotal > startTotal ? endTotal - startTotal : 60;

    addScheduleBlock({
      track: newTrack,
      timeRange: `${formatTime12h(newStartTime)} - ${formatTime12h(newEndTime)}`,
      durationMins,
      title: newTopic,
      description: newNotes || `${TRACK_META[newTrack].label} scheduled focus session.`,
      tagLabel: newTrack === 'prayer' ? 'Prayer Block' : 'Custom Session',
    });

    setShowAddModal(false);
    setNewTopic('');
    setNewNotes('');
  };

  const handleTogglePrayerAlert = () => {
    const next = !prayerAlertsOn;
    setPrayerAlertsOn(next);
    showToast(
      next
        ? `Adhan reminders enabled for ${prayerCity}`
        : `Adhan reminders muted for ${prayerCity}`,
      next ? 'success' : 'info'
    );
  };

  const focusedSessionCount = scheduleBlocks.filter((b) => b.track !== 'prayer').length;

  // SVG stroke offsets for donut ring
  const donutSegments = useMemo(() => {
    let offset = 0;
    return hoursBreakdown.items.map((item) => {
      const seg = {
        ...item,
        dashArray: `${Math.max(2, item.pct - 1.5)}, 100`,
        dashOffset: -offset,
      };
      offset += item.pct;
      return seg;
    });
  }, [hoursBreakdown.items]);

  const renderPrayerMarker = (
    time: string,
    title: string,
    rightNote: string,
    icon: 'moon' | 'sun'
  ) => (
    <div className="relative py-1">
      <div className="absolute -left-6 sm:-left-8 top-3 w-3.5 h-3.5 rounded-full bg-emerald-500 ring-4 ring-white shadow-sm flex items-center justify-center">
        <div className="w-1.5 h-1.5 bg-white rounded-full" />
      </div>
      <div className="flex flex-wrap items-center gap-2.5 px-3 py-2 rounded-lg bg-emerald-50/80 border border-emerald-200/70 text-emerald-900 text-xs font-semibold">
        <span className="font-mono font-bold text-emerald-700">{time}</span>
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
        <span className="flex items-center gap-1.5 font-bold">
          {icon === 'moon' ? (
            <Moon className="w-3.5 h-3.5 text-emerald-600" />
          ) : (
            <Sun className="w-3.5 h-3.5 text-emerald-600" />
          )}
          {title}
        </span>
        <span className="text-on-surface-variant/75 text-[11px] sm:ml-auto">{rightNote}</span>
      </div>
    </div>
  );

  const renderTimelineBlock = (block: ScheduleBlock) => {
    const meta = TRACK_META[block.track];

    // Active Running Highlight Block
    if (block.isActiveNow && !block.done) {
      const elapsed = block.elapsedMins || 42;
      const pct = Math.min(100, Math.round((elapsed / Math.max(1, block.durationMins)) * 100));
      const remaining = Math.max(0, block.durationMins - elapsed);

      return (
        <div key={block.id} className="relative group">
          <div className="absolute -left-6 sm:-left-8 top-4 w-4 h-4 rounded-full bg-primary-container ring-4 ring-blue-100 flex items-center justify-center shadow-sm">
            <div className="w-1.5 h-1.5 bg-white rounded-full" />
          </div>

          <div className="p-4 sm:p-5 rounded-xl bg-surface-container-lowest border-2 border-primary-container shadow-md relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary-container via-[#38BDF8] to-primary-container" />

            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
              <div className="flex items-start gap-3.5">
                <input
                  type="checkbox"
                  checked={block.done}
                  onChange={() => toggleScheduleBlock(block.id)}
                  aria-label={`Mark ${block.title} complete`}
                  className="mt-0.5 w-4 h-4 rounded cursor-pointer accent-primary-container"
                />
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-bold font-mono text-white bg-primary-container px-2 py-0.5 rounded shadow-xs">
                      {block.timeRange}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-extrabold uppercase tracking-wider text-primary-container bg-blue-50 border border-blue-200 px-2 py-0.5 rounded-full">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary-container" />
                      Now Active
                    </span>
                    <span className="text-xs font-semibold text-on-surface-variant tabular-nums">
                      {block.durationMins} mins
                    </span>
                  </div>
                  <h3 className="text-[15px] sm:text-base font-extrabold text-on-surface mt-1.5">
                    {block.title}
                  </h3>
                  <p className="text-xs text-on-surface-variant mt-1 leading-relaxed">
                    {block.description}
                  </p>
                </div>
              </div>

              <div className="flex sm:flex-col items-center sm:items-end justify-between gap-1.5 shrink-0">
                <span className="text-xs font-bold text-primary-container bg-blue-50 border border-blue-200 px-3 py-1 rounded-lg">
                  {block.tagLabel}
                </span>
                <span className="text-[11px] font-mono text-on-surface-variant tabular-nums">
                  {elapsed}m elapsed
                </span>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-surface-container">
              <div className="flex items-center justify-between text-xs font-medium text-on-surface-variant mb-1.5">
                <span className="flex items-center gap-1.5 font-semibold text-primary-container">
                  <Clock className="w-3.5 h-3.5" />
                  In-Progress Pace ({pct}%)
                </span>
                <span className="font-mono text-on-surface font-bold tabular-nums">
                  {remaining} mins remaining
                </span>
              </div>
              <div className="w-full bg-surface-container rounded-full h-2 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-primary-container to-[#38BDF8] h-2 rounded-full transition-all duration-500"
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      );
    }

    // Dual Tech Track Split Card (7:00 - 10:00 PM)
    if (block.isDualSplit && block.subSlotA && block.subSlotB) {
      return (
        <div key={block.id} className="relative group">
          <div className="absolute -left-6 sm:-left-8 top-4 w-3.5 h-3.5 rounded-full bg-[#6C4BC1] ring-4 ring-white shadow-sm" />

          <div className="p-4 sm:p-5 rounded-xl bg-purple-50/40 border border-purple-200 hover:border-purple-300 transition-all flex flex-col gap-3.5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-purple-100">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold font-mono text-white bg-[#6C4BC1] px-2 py-0.5 rounded">
                  {block.timeRange}
                </span>
                <span className="text-xs font-bold text-[#6C4BC1] tabular-nums">
                  {block.durationMins} mins total
                </span>
                <span className="text-[10px] font-bold text-purple-900 bg-purple-100 px-2 py-0.5 rounded-full">
                  {block.tagLabel}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-purple-700 font-semibold hidden sm:inline">
                  User Editable Split:
                </span>
                <button
                  type="button"
                  onClick={() => handleOpenEditDual(block)}
                  className="text-[11px] font-bold text-[#6C4BC1] bg-white border border-purple-200 hover:bg-purple-50 px-2.5 py-1 rounded transition-colors inline-flex items-center gap-1"
                >
                  <Pencil className="w-3 h-3" />
                  <span>Edit Sub-Slots</span>
                </button>
              </div>
            </div>

            {/* Sub-Slot A */}
            <div className="p-3.5 rounded-lg bg-white border border-purple-100 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  checked={block.subSlotA.done}
                  onChange={() => toggleDualSubSlot(block.id, 'A')}
                  aria-label="Toggle Sub-Slot A completion"
                  className="w-4 h-4 mt-0.5 rounded cursor-pointer accent-[#6C4BC1]"
                />
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-mono font-bold text-[#6C4BC1] bg-purple-50 px-1.5 py-0.5 rounded">
                      {block.subSlotA.timeRange}
                    </span>
                    <span className="text-[12px] font-bold text-on-surface">
                      {block.subSlotA.title}
                    </span>
                  </div>
                  <p
                    className={`text-xs mt-1 ${
                      block.subSlotA.done
                        ? 'line-through text-on-surface-variant/60'
                        : 'text-on-surface-variant'
                    }`}
                  >
                    {block.subSlotA.description}
                  </p>
                </div>
              </div>
              <span className="text-[10px] font-semibold text-purple-700 bg-purple-50 px-2 py-0.5 rounded border border-purple-100 shrink-0 self-end sm:self-center">
                {block.subSlotA.tagLabel}
              </span>
            </div>

            {/* Sub-Slot B */}
            <div className="p-3.5 rounded-lg bg-white border border-purple-100 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  checked={block.subSlotB.done}
                  onChange={() => toggleDualSubSlot(block.id, 'B')}
                  aria-label="Toggle Sub-Slot B completion"
                  className="w-4 h-4 mt-0.5 rounded cursor-pointer accent-[#6C4BC1]"
                />
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-mono font-bold text-[#6C4BC1] bg-purple-50 px-1.5 py-0.5 rounded">
                      {block.subSlotB.timeRange}
                    </span>
                    <span className="text-[12px] font-bold text-on-surface">
                      {block.subSlotB.title}
                    </span>
                  </div>
                  <p
                    className={`text-xs mt-1 ${
                      block.subSlotB.done
                        ? 'line-through text-on-surface-variant/60'
                        : 'text-on-surface-variant'
                    }`}
                  >
                    {block.subSlotB.description}
                  </p>
                </div>
              </div>
              <span className="text-[10px] font-semibold text-purple-700 bg-purple-50 px-2 py-0.5 rounded border border-purple-100 shrink-0 self-end sm:self-center">
                {block.subSlotB.tagLabel}
              </span>
            </div>

            <div className="flex items-center justify-between text-xs text-on-surface-variant pt-1">
              <span>10:00 - 10:30 PM: Day Recap, Journaling &amp; Sleep prep</span>
              <span className="font-mono text-emerald-700 font-semibold">Goal: 7.5 hrs sleep</span>
            </div>
          </div>
        </div>
      );
    }

    // Standard Learning / Prayer Block
    return (
      <div key={block.id} className="relative group">
        <div
          className={`absolute -left-6 sm:-left-8 top-4 w-3.5 h-3.5 rounded-full ${meta.dot} ring-4 ring-white shadow-sm`}
        />
        <div
          className={`p-4 rounded-xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${meta.cardBg} ${meta.cardBorder}`}
        >
          <div className="flex items-start gap-3.5">
            <input
              type="checkbox"
              checked={block.done}
              onChange={() => toggleScheduleBlock(block.id)}
              aria-label={`Mark ${block.title} complete`}
              className="mt-0.5 w-4 h-4 rounded cursor-pointer accent-primary-container"
            />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className={`text-xs font-bold font-mono px-2 py-0.5 rounded ${meta.timeBadge}`}>
                  {block.timeRange}
                </span>
                <span className="text-xs font-bold text-on-surface-variant tabular-nums">
                  {block.durationMins} mins
                </span>
                {block.done && (
                  <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-1.5 py-0.5 rounded inline-flex items-center gap-0.5">
                    <Check className="w-3 h-3" /> Done
                  </span>
                )}
              </div>
              <h3
                className={`text-sm font-bold mt-1 ${
                  block.done ? 'text-on-surface/75' : 'text-on-surface'
                }`}
              >
                {block.title}
              </h3>
              <p className="text-xs text-on-surface-variant mt-0.5">{block.description}</p>
            </div>
          </div>

          <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
            <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-md ${meta.tagBadge}`}>
              {block.tagLabel}
            </span>
            {block.isCustom && (
              <button
                type="button"
                onClick={() => deleteScheduleBlock(block.id)}
                title="Remove custom session"
                className="p-1.5 rounded-md text-on-surface-variant hover:text-error hover:bg-error-container/40 transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>
    );
  };

  // Interleave Prayer Markers cleanly in chronological positions with timeline blocks
  const customBlocks = scheduleBlocks.filter((b) => b.isCustom);
  const blockById = (id: string) => scheduleBlocks.find((b) => b.id === id);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 flex flex-col gap-6 w-full">
      {/* Top Schedule Banner & Controls */}
      <section className="bg-surface-container-lowest rounded-2xl border border-outline-variant/30 p-4 sm:p-5 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-primary-fixed/60 text-primary flex items-center justify-center shrink-0">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold text-on-surface tracking-tight">
                Today&apos;s Timetable
              </h1>
              <p className="text-xs text-on-surface-variant font-medium">
                {activeDay.full} • Week 4 • {focusedSessionCount} Focused Sessions Scheduled
              </p>
            </div>
          </div>

          {/* Weekday Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
            {WEEK_DAYS.map((day) => {
              const active = day.key === selectedDayKey;
              return (
                <button
                  key={day.key}
                  type="button"
                  onClick={() => setSelectedDayKey(day.key)}
                  className={`px-3 py-1.5 text-xs rounded-lg transition-all flex flex-col items-center min-w-[54px] shrink-0 ${
                    active
                      ? 'font-bold bg-primary-container text-on-primary shadow-sm ring-2 ring-primary/20'
                      : 'font-semibold bg-surface-container-low text-on-surface-variant hover:bg-surface-container'
                  }`}
                >
                  <span className={`text-[10px] ${active ? 'text-blue-100' : 'text-outline'}`}>
                    {day.short}
                  </span>
                  <span>{day.date}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* View Toggle + Add Session */}
        <div className="flex items-center gap-3 self-end sm:self-center shrink-0">
          <div className="bg-surface-container-low p-1 rounded-xl flex items-center border border-outline-variant/30">
            <button
              type="button"
              onClick={() => setViewMode('day')}
              className={`px-3.5 py-1.5 text-xs rounded-lg transition-all flex items-center gap-1.5 ${
                viewMode === 'day'
                  ? 'font-bold bg-surface-container-lowest text-primary-container shadow-xs'
                  : 'font-semibold text-on-surface-variant hover:text-on-surface'
              }`}
            >
              <List className="w-3.5 h-3.5" />
              <span>Day View</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('week')}
              className={`px-3.5 py-1.5 text-xs rounded-lg transition-all flex items-center gap-1.5 ${
                viewMode === 'week'
                  ? 'font-bold bg-surface-container-lowest text-primary-container shadow-xs'
                  : 'font-semibold text-on-surface-variant hover:text-on-surface'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>Week Grid</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => setShowAddModal(true)}
            className="px-4 py-2 bg-primary-container hover:bg-primary text-on-primary text-xs font-bold rounded-xl shadow-sm flex items-center gap-1.5 transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>+ Add Session</span>
          </button>
        </div>
      </section>

      {/* Main Two-Column Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left 8 Columns: Timeline or Week Grid */}
        <section className="lg:col-span-8 flex flex-col gap-4">
          {viewMode === 'day' ? (
            <div className="bg-surface-container-lowest rounded-2xl border border-outline-variant/30 p-5 sm:p-6 shadow-sm">
              {/* Timeline Subhead & Track Legend */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-surface-container">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-primary-container" />
                  <h2 className="text-sm font-bold text-on-surface uppercase tracking-wider">
                    Scheduled Learning Blocks &amp; Daily Prayers
                  </h2>
                </div>
                <div className="flex flex-wrap items-center gap-3 text-xs text-on-surface-variant">
                  <span className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#0070F2]" /> SAP EWM
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#07838F]" /> Arabic
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#E9730C]" /> German
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#6C4BC1]" /> AI &amp; Web
                  </span>
                </div>
              </div>

              {/* Vertical Timeline Rail */}
              <div className="relative pl-6 sm:pl-8 space-y-4 before:content-[''] before:absolute before:left-3 sm:before:left-4 before:top-2 before:bottom-2 before:w-[2px] before:bg-surface-container-high">
                {blockById('sb-1') && renderTimelineBlock(blockById('sb-1')!)}
                {renderPrayerMarker(
                  '05:13 AM',
                  'Fajr Prayer Marker',
                  `Sunrise at 06:30 AM • ${prayerCity}`,
                  'moon'
                )}
                {blockById('sb-2') && renderTimelineBlock(blockById('sb-2')!)}
                {blockById('sb-3') && renderTimelineBlock(blockById('sb-3')!)}
                {blockById('sb-4') && renderTimelineBlock(blockById('sb-4')!)}
                {blockById('sb-5') && renderTimelineBlock(blockById('sb-5')!)}
                {blockById('sb-6') && renderTimelineBlock(blockById('sb-6')!)}
                {renderPrayerMarker('03:17 PM', 'Asr Prayer Marker', 'Afternoon pause & tea', 'sun')}
                {blockById('sb-7') && renderTimelineBlock(blockById('sb-7')!)}
                <div className="space-y-2">
                  {renderPrayerMarker(
                    '05:40 PM',
                    'Maghrib Prayer Marker',
                    'Sunset prayer & reflection',
                    'sun'
                  )}
                  {renderPrayerMarker(
                    '06:57 PM',
                    'Isha Prayer Marker',
                    'Night prayer before evening sprint',
                    'moon'
                  )}
                </div>
                {blockById('sb-8') && renderTimelineBlock(blockById('sb-8')!)}
                {customBlocks.map((cb) => renderTimelineBlock(cb))}
              </div>
            </div>
          ) : (
            /* Week Grid View */
            <div className="bg-surface-container-lowest rounded-2xl border border-outline-variant/30 p-5 sm:p-6 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-4 border-b border-surface-container">
                <div>
                  <h2 className="text-base font-extrabold text-on-surface">
                    Weekly Schedule Matrix (Week 4)
                  </h2>
                  <p className="text-xs text-on-surface-variant">
                    Color-coded time distribution across all 7 days.
                  </p>
                </div>
                <div className="text-xs font-bold text-primary-container bg-blue-50 px-2.5 py-1 rounded-lg">
                  Total Target: 42.5 hrs/week
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left border-collapse min-w-[640px]">
                  <thead>
                    <tr className="bg-surface-container-low border-b border-outline-variant/30 text-on-surface-variant">
                      <th className="p-2.5 font-bold">Time Window</th>
                      <th className="p-2.5 font-bold text-center">Mon</th>
                      <th className="p-2.5 font-bold text-center">Tue</th>
                      <th className="p-2.5 font-bold text-center">Wed</th>
                      <th className="p-2.5 font-bold text-center bg-blue-50 text-primary-container">
                        Thu (Today)
                      </th>
                      <th className="p-2.5 font-bold text-center">Fri</th>
                      <th className="p-2.5 font-bold text-center">Sat</th>
                      <th className="p-2.5 font-bold text-center">Sun</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-surface-container">
                    {WEEKLY_MATRIX_ROWS.map((row, idx) => {
                      if (row.type === 'prayer') {
                        return (
                          <tr key={idx}>
                            <td className="p-2.5 font-mono text-emerald-700 font-bold">
                              {row.window}
                            </td>
                            <td
                              colSpan={7}
                              className="p-2 text-center bg-emerald-50 text-emerald-800 font-semibold"
                            >
                              {row.bannerText}
                            </td>
                          </tr>
                        );
                      }

                      const cellBadge =
                        row.track === 'sap-ewm'
                          ? 'bg-blue-100 text-[#0070F2]'
                          : row.track === 'arabic'
                            ? 'bg-teal-100 text-[#07838F]'
                            : row.track === 'german'
                              ? 'bg-amber-100 text-[#E9730C]'
                              : 'bg-purple-100 text-[#6C4BC1]';

                      const activeCellBadge =
                        row.track === 'sap-ewm'
                          ? 'bg-[#0070F2] text-white'
                          : row.track === 'arabic'
                            ? 'bg-[#07838F] text-white'
                            : row.track === 'german'
                              ? 'bg-[#E9730C] text-white'
                              : 'bg-[#6C4BC1] text-white';

                      return (
                        <tr key={idx}>
                          <td className="p-2.5 font-mono text-on-surface-variant font-semibold whitespace-nowrap">
                            {row.window}
                          </td>
                          {row.cells.map((cell, cIdx) => {
                            const isThu = cIdx === 3;
                            const isNeutral =
                              cell === 'Review' || cell === 'Buffer Time' || cell === 'Planning';
                            return (
                              <td
                                key={cIdx}
                                className={`p-2 text-center ${isThu ? 'bg-blue-50/50' : ''}`}
                              >
                                <span
                                  className={`block py-1 px-1.5 rounded font-semibold ${
                                    isThu
                                      ? `${activeCellBadge} font-bold shadow-xs`
                                      : isNeutral
                                        ? 'bg-surface-container text-on-surface-variant'
                                        : cellBadge
                                  }`}
                                >
                                  {cell}
                                </span>
                              </td>
                            );
                          })}
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </section>

        {/* Right 4 Columns: Prayer Timings, Study Donut, 90-Day Goal, Shortcuts */}
        <aside className="lg:col-span-4 flex flex-col gap-5">
          {/* 1. Prayer Timings Dark Card */}
          <div className="bg-[#1E1F3A] text-white rounded-[20px] p-5 sm:p-6 shadow-xl relative overflow-hidden border border-indigo-950/40">
            <div className="flex items-start justify-between gap-3 mb-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#8CC81E] flex items-center justify-center text-[#1E1F3A] shrink-0">
                  <Moon className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white leading-snug">Prayer Timings</h3>
                  <div className="text-[11px] text-[#C4B5FD] font-medium flex items-center gap-1.5 flex-wrap">
                    <span>20 Jumada II 1448</span>
                    <span className="text-indigo-400">•</span>
                    <span className="inline-flex items-center gap-1 text-slate-200">
                      <MapPin className="w-3 h-3 text-[#8CC81E]" />
                      {prayerCity}
                    </span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={handleTogglePrayerAlert}
                title="Toggle Adhan Notifications"
                className={`p-2 rounded-xl transition-colors ${
                  prayerAlertsOn
                    ? 'bg-[#8CC81E]/25 text-[#8CC81E]'
                    : 'bg-white/10 hover:bg-white/15 text-[#C4B5FD]'
                }`}
              >
                {prayerAlertsOn ? <Bell className="w-4 h-4" /> : <BellOff className="w-4 h-4" />}
              </button>
            </div>

            {/* Lime-Green Next Prayer Pill */}
            <div className="bg-[#8CC81E] text-[#1E1F3A] rounded-2xl p-3.5 mb-5 flex items-center justify-between shadow-md">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-[#1E1F3A]/15 flex items-center justify-center text-[#1E1F3A]">
                  <Cloud className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#1E1F3A]/80 leading-none">
                    Next Prayer
                  </div>
                  <div className="text-sm font-black tracking-tight mt-0.5">DHUHR</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-black font-mono leading-none tracking-tight">
                  12:05
                </div>
                <div className="text-[10px] font-bold text-[#1E1F3A]/80 mt-0.5">in 1h 23m</div>
              </div>
            </div>

            {/* Prayer Rows */}
            <div className="space-y-1 text-xs">
              {PRAYER_TIMINGS_DATA.map((pt, i) => (
                <React.Fragment key={pt.id}>
                  {pt.status === 'next' ? (
                    <div className="flex items-center justify-between py-2.5 px-3 rounded-xl bg-[#8CC81E]/20 border border-[#8CC81E]/40 font-bold">
                      <div className="flex items-center gap-2.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#8CC81E]" />
                        <span className="text-white">{pt.name}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-black text-white text-sm">{pt.time}</span>
                        <span className="text-[10px] bg-[#8CC81E] text-[#1E1F3A] font-extrabold px-1.5 py-0.5 rounded">
                          Upcoming
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center justify-between py-2 px-3 rounded-xl hover:bg-white/5 transition-colors text-[#C4B5FD]">
                      <div className="flex items-center gap-2.5">
                        <span className="w-2 h-2 rounded-full bg-slate-500" />
                        <span className="font-medium">{pt.name}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="font-mono font-semibold text-slate-200">{pt.time}</span>
                        {pt.status === 'done' && (
                          <span className="text-[10px] text-emerald-400 font-semibold">Done</span>
                        )}
                      </div>
                    </div>
                  )}
                  {i < PRAYER_TIMINGS_DATA.length - 1 && <div className="border-t border-white/5" />}
                </React.Fragment>
              ))}
            </div>

            {showPrayerSettings && (
              <div className="mt-3 p-3 rounded-xl bg-white/10 text-xs flex items-center justify-between gap-2">
                <span className="text-[#C4B5FD]">Location:</span>
                <div className="flex gap-1.5">
                  {['Secunderabad', 'Hyderabad', 'Riyadh'].map((city) => (
                    <button
                      key={city}
                      type="button"
                      onClick={() => {
                        setPrayerCity(city);
                        setShowPrayerSettings(false);
                        showToast(`Prayer location set to ${city}`, 'success');
                      }}
                      className={`px-2 py-0.5 rounded font-semibold ${
                        prayerCity === city
                          ? 'bg-[#8CC81E] text-[#1E1F3A]'
                          : 'bg-white/10 text-white hover:bg-white/20'
                      }`}
                    >
                      {city}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-[11px] text-[#C4B5FD]/80">
              <span>Qibla: 288° WNW</span>
              <button
                type="button"
                onClick={() => setShowPrayerSettings((s) => !s)}
                className="hover:text-white transition-colors"
              >
                Prayer Settings →
              </button>
            </div>
          </div>

          {/* 2. Study Hours Today SVG Donut */}
          <div className="bg-surface-container-lowest rounded-2xl border border-outline-variant/30 p-5 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-on-surface">Study Hours Today</h3>
              <span className="text-xs font-extrabold text-primary-container bg-blue-50 px-2 py-0.5 rounded tabular-nums">
                {hoursBreakdown.totalHoursDisplay} hrs Planned
              </span>
            </div>

            <div className="flex items-center justify-center gap-5 py-2">
              <div className="relative w-32 h-32 flex items-center justify-center shrink-0">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                  <path
                    className="text-surface-container"
                    strokeWidth="4.5"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                  {donutSegments.map((seg) => (
                    <path
                      key={seg.key}
                      style={{ color: seg.color }}
                      strokeDasharray={seg.dashArray}
                      strokeDashoffset={seg.dashOffset}
                      strokeWidth="4.5"
                      strokeLinecap="round"
                      stroke="currentColor"
                      fill="none"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    />
                  ))}
                </svg>
                <div className="absolute flex flex-col items-center justify-center text-center">
                  <span className="text-xl font-extrabold text-on-surface font-mono leading-none tabular-nums">
                    {hoursBreakdown.totalHoursDisplay}h
                  </span>
                  <span className="text-[10px] text-on-surface-variant font-semibold mt-0.5">
                    Total Today
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-2 text-xs flex-1 min-w-0">
                {hoursBreakdown.items.map((item) => (
                  <div key={item.key} className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-1.5 min-w-0">
                      <span
                        className="w-2.5 h-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="font-medium text-on-surface truncate">{item.label}</span>
                    </span>
                    <span className="font-bold text-on-surface font-mono tabular-nums shrink-0">
                      {item.hours}h ({item.pct}%)
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 3. 3-Month Fast-Track Goal */}
          <div className="bg-surface-container-lowest rounded-2xl border border-outline-variant/30 p-5 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h3 className="text-sm font-bold text-on-surface">3-Month Fast-Track Goal</h3>
                <p className="text-[11px] text-on-surface-variant">
                  Target: Complete the S/4HANA EWM Level 1 learning roadmap
                </p>
              </div>
              <div className="text-right">
                <div className="text-sm font-extrabold text-primary-container font-mono tabular-nums">
                  Day 24 <span className="text-outline font-normal">/ 90</span>
                </div>
                <span className="text-[10px] text-emerald-700 font-bold bg-emerald-50 px-1.5 py-0.5 rounded">
                  On Schedule
                </span>
              </div>
            </div>

            <div className="mb-4">
              <div className="flex items-center justify-between text-xs text-on-surface-variant mb-1 font-semibold">
                <span>90-Day Trajectory</span>
                <span className="font-mono text-on-surface tabular-nums">26.6% Complete</span>
              </div>
              <div className="w-full bg-surface-container rounded-full h-2 overflow-hidden">
                <div className="bg-primary-container h-2 rounded-full" style={{ width: '26.6%' }} />
              </div>
            </div>

            <div className="p-3 rounded-xl bg-surface-container-low border border-outline-variant/30">
              <div className="flex items-center justify-between text-xs font-semibold text-on-surface mb-1.5">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-primary-container" />
                  SAP EWM Level 1 Mastery
                </span>
                <span className="font-mono font-bold text-primary-container tabular-nums">
                  {ewmModule ? ewmModule.progress : 75}%
                </span>
              </div>
              <div className="w-full bg-surface-container-highest rounded-full h-2 overflow-hidden mb-2">
                <div
                  className="bg-gradient-to-r from-primary-container to-indigo-600 h-2 rounded-full"
                  style={{ width: `${ewmModule ? ewmModule.progress : 75}%` }}
                />
              </div>
              <p className="text-[11px] text-on-surface-variant">
                Inbound &amp; Storage done; next: Wave Picking &amp; RF Framework (/SCWM/RFUI).
              </p>
            </div>
          </div>

          {/* 4. Quick Study Shortcuts */}
          <div className="bg-surface-container-lowest rounded-2xl border border-outline-variant/30 p-5 shadow-sm">
            <h3 className="text-sm font-bold text-on-surface mb-3">Quick Study Shortcuts</h3>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => navigate('notes')}
                className="text-left p-3 rounded-xl bg-surface-container-low hover:bg-blue-50/80 border border-outline-variant/30 hover:border-blue-200 transition-all flex flex-col gap-1 group"
              >
                <div className="w-7 h-7 rounded-lg bg-blue-100 text-primary-container flex items-center justify-center group-hover:scale-105 transition-transform">
                  <FileText className="w-4 h-4" />
                </div>
                <span className="text-xs font-bold text-on-surface">Study Notes</span>
                <span className="text-[10px] text-on-surface-variant tabular-nums">
                  {studyNotes.length} saved cheatsheets
                </span>
              </button>

              <button
                type="button"
                onClick={() => navigate('resources')}
                className="text-left p-3 rounded-xl bg-surface-container-low hover:bg-emerald-50/70 border border-outline-variant/30 hover:border-emerald-200 transition-all flex flex-col gap-1 group"
              >
                <div className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center group-hover:scale-105 transition-transform">
                  <FolderOpen className="w-4 h-4" />
                </div>
                <span className="text-xs font-bold text-on-surface">Resources</span>
                <span className="text-[10px] text-on-surface-variant tabular-nums">
                  {resources.length} curated links
                </span>
              </button>
            </div>
          </div>
        </aside>
      </div>

      {/* Add Session Modal */}
      {showAddModal && (
        <div
          className="fixed inset-0 z-50 bg-inverse-surface/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowAddModal(false);
          }}
        >
          <div className="bg-surface-container-lowest rounded-2xl max-w-md w-full p-6 shadow-2xl border border-outline-variant/30">
            <div className="flex items-center justify-between pb-3 border-b border-surface-container mb-4">
              <h3 className="text-base font-bold text-on-surface">Add New Learning Session</h3>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="p-1 rounded-lg text-on-surface-variant hover:bg-surface-container"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateSession} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-on-surface mb-1">Subject / Track</label>
                <select
                  value={newTrack}
                  onChange={(e) => setNewTrack(e.target.value as ScheduleTrack)}
                  className="w-full p-2.5 rounded-lg border border-outline-variant/50 bg-surface text-on-surface font-medium focus:ring-2 focus:ring-primary focus:outline-none"
                >
                  <option value="sap-ewm">SAP EWM (#0070F2 Primary Blue)</option>
                  <option value="arabic">Arabic (#07838F Teal)</option>
                  <option value="german">German (#E9730C Amber)</option>
                  <option value="ai-web">AI/ML &amp; Web Dev (#6C4BC1 Purple)</option>
                  <option value="prayer">Prayer &amp; Personal Break (Green)</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-on-surface mb-1">Start Time</label>
                  <input
                    type="time"
                    value={newStartTime}
                    onChange={(e) => setNewStartTime(e.target.value)}
                    className="w-full p-2.5 rounded-lg border border-outline-variant/50 bg-surface font-mono text-on-surface"
                  />
                </div>
                <div>
                  <label className="block font-bold text-on-surface mb-1">End Time</label>
                  <input
                    type="time"
                    value={newEndTime}
                    onChange={(e) => setNewEndTime(e.target.value)}
                    className="w-full p-2.5 rounded-lg border border-outline-variant/50 bg-surface font-mono text-on-surface"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-on-surface mb-1">Session Title</label>
                <input
                  type="text"
                  required
                  value={newTopic}
                  onChange={(e) => setNewTopic(e.target.value)}
                  placeholder="e.g. Wave Management & Picking Strategies"
                  className="w-full p-2.5 rounded-lg border border-outline-variant/50 bg-surface text-on-surface"
                />
              </div>

              <div>
                <label className="block font-bold text-on-surface mb-1">Notes / T-Codes</label>
                <input
                  type="text"
                  value={newNotes}
                  onChange={(e) => setNewNotes(e.target.value)}
                  placeholder="e.g. /SCWM/WAVE, /SCWM/PRDO"
                  className="w-full p-2.5 rounded-lg border border-outline-variant/50 bg-surface text-on-surface"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-3.5 py-2 text-on-surface-variant font-bold hover:bg-surface-container rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-primary-container text-on-primary font-bold rounded-lg shadow-sm hover:bg-primary"
                >
                  Save to Timetable
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Dual Sub-Slots Modal */}
      {editingDualBlock && (
        <div
          className="fixed inset-0 z-50 bg-inverse-surface/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setEditingDualBlock(null);
          }}
        >
          <div className="bg-surface-container-lowest rounded-2xl max-w-md w-full p-6 shadow-2xl border border-outline-variant/30">
            <div className="flex items-center justify-between pb-3 border-b border-surface-container mb-4">
              <h3 className="text-base font-bold text-purple-900">
                Customize Evening Sub-Slots (7–10 PM)
              </h3>
              <button
                type="button"
                onClick={() => setEditingDualBlock(null)}
                className="p-1 rounded-lg text-on-surface-variant hover:bg-surface-container"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveDual} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-on-surface mb-1">
                  Sub-Slot A Topic (07:00 - 08:30 PM)
                </label>
                <input
                  type="text"
                  value={subSlotADraft}
                  onChange={(e) => setSubSlotADraft(e.target.value)}
                  className="w-full p-2.5 rounded-lg border border-outline-variant/50 bg-surface text-on-surface"
                />
              </div>

              <div>
                <label className="block font-bold text-on-surface mb-1">
                  Sub-Slot B Topic (08:30 - 10:00 PM)
                </label>
                <input
                  type="text"
                  value={subSlotBDraft}
                  onChange={(e) => setSubSlotBDraft(e.target.value)}
                  className="w-full p-2.5 rounded-lg border border-outline-variant/50 bg-surface text-on-surface"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingDualBlock(null)}
                  className="px-3.5 py-2 text-on-surface-variant font-bold hover:bg-surface-container rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#6C4BC1] text-white font-bold rounded-lg shadow-sm hover:opacity-90"
                >
                  Update Sub-Slots
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
