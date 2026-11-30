import { useState } from 'react';
import { Play, Pause, RotateCcw, CheckCircle2, Target, Clock } from 'lucide-react';
import { useLearning, TimerPresetMode } from '../context/LearningContext';

interface StudyTimerCardProps {
  compact?: boolean;
}

export function StudyTimerCard({ compact = false }: StudyTimerCardProps) {
  const {
    timerMode,
    timerSecondsLeft,
    timerDurationSeconds,
    timerRunning,
    timerModuleTag,
    setTimerModuleTag,
    selectTimerPreset,
    startTimer,
    pauseTimer,
    resetTimer,
    completeTimerEarly,
    todayFocusMinutes,
    dailyGoalMinutes,
    setDailyGoalMinutes,
    focusSessions,
  } = useLearning();

  const [editingGoal, setEditingGoal] = useState(false);

  const mins = Math.floor(timerSecondsLeft / 60);
  const secs = timerSecondsLeft % 60;
  const formattedClock = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

  const timerProgressPct =
    timerDurationSeconds > 0
      ? Math.round(((timerDurationSeconds - timerSecondsLeft) / timerDurationSeconds) * 100)
      : 0;

  const dailyGoalPct = Math.min(100, Math.round((todayFocusMinutes / dailyGoalMinutes) * 100));

  const presets: { key: TimerPresetMode; label: string; mins: number }[] = [
    { key: 'pomodoro', label: '25m Focus', mins: 25 },
    { key: 'deep', label: '50m Deep', mins: 50 },
    { key: 'break', label: '5m Break', mins: 5 },
  ];

  return (
    <div className="rounded-xl bg-surface-container-lowest p-5 md:p-6 shadow-sm flex flex-col gap-4">
      {/* Header & Daily Goal Badge */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-wider text-primary">
            Focus Timer &amp; Daily Goal
          </span>
          <h3 className="text-[18px] font-bold text-on-surface">Study Session Tracker</h3>
        </div>

        <button
          type="button"
          onClick={() => setEditingGoal((e) => !e)}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-tertiary-fixed text-on-tertiary-fixed text-[12px] font-semibold tabular-nums hover:opacity-90 transition-opacity"
          title="Adjust daily minute goal"
        >
          <Target className="w-3.5 h-3.5" />
          <span>
            {todayFocusMinutes} / {dailyGoalMinutes}m Today
          </span>
        </button>
      </div>

      {/* Daily Goal Progress Bar + Quick Target Selector */}
      <div className="flex flex-col gap-2">
        <div className="w-full h-2 rounded-full bg-surface-container overflow-hidden">
          <div
            className="h-full rounded-full bg-tertiary transition-all duration-300"
            style={{ width: `${dailyGoalPct}%` }}
          />
        </div>
        {editingGoal && (
          <div className="flex items-center justify-between gap-2 bg-surface-container-low p-2.5 rounded-lg">
            <span className="text-[12px] font-semibold text-on-surface-variant">
              Daily Goal (mins):
            </span>
            <div className="flex items-center gap-1.5">
              {[30, 60, 90, 120].map((val) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => {
                    setDailyGoalMinutes(val);
                    setEditingGoal(false);
                  }}
                  className={`px-2.5 py-1 rounded text-[11px] font-semibold tabular-nums ${
                    dailyGoalMinutes === val
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface-container-lowest text-on-surface hover:bg-surface-container'
                  }`}
                >
                  {val}m
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Preset Mode Tabs & Module Selector */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1 bg-surface-container-low p-1 rounded-lg">
          {presets.map((p) => (
            <button
              key={p.key}
              type="button"
              onClick={() => selectTimerPreset(p.key)}
              className={`px-2.5 py-1 rounded-md text-[12px] font-semibold transition-colors whitespace-nowrap ${
                timerMode === p.key
                  ? 'bg-surface-container-lowest text-primary shadow-xs'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>

        <select
          aria-label="Study Module Tag"
          value={timerModuleTag}
          onChange={(e) => setTimerModuleTag(e.target.value)}
          className="px-2.5 py-1.5 rounded-lg bg-surface-container-low text-[12px] font-semibold text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/30"
        >
          {['EWM', 'MM', 'FI', 'SD', 'PP', 'Basis'].map((tag) => (
            <option key={tag} value={tag}>
              SAP {tag}
            </option>
          ))}
        </select>
      </div>

      {/* Live Countdown Clock & Action Buttons */}
      <div className="rounded-xl bg-inverse-surface text-inverse-on-surface p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-col">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-tertiary-fixed">
            {timerRunning ? `Running · SAP ${timerModuleTag}` : `Ready · SAP ${timerModuleTag}`}
          </span>
          <span className="font-mono text-[32px] font-bold text-on-primary tabular-nums leading-tight">
            {formattedClock}
          </span>
          <span className="text-[11px] text-inverse-on-surface/75 tabular-nums">
            {timerProgressPct}% elapsed
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={timerRunning ? pauseTimer : startTimer}
            className="px-4 py-2 rounded-lg bg-primary-container text-on-primary-container text-[13px] font-semibold hover:bg-primary transition-colors inline-flex items-center gap-1.5"
          >
            {timerRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
            <span>{timerRunning ? 'Pause' : 'Start'}</span>
          </button>

          <button
            type="button"
            onClick={completeTimerEarly}
            title="Log completed minutes immediately"
            className="px-3 py-2 rounded-lg bg-tertiary text-on-tertiary text-[12px] font-semibold hover:opacity-90 transition-opacity inline-flex items-center gap-1"
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Log</span>
          </button>

          <button
            type="button"
            onClick={resetTimer}
            aria-label="Reset timer"
            className="p-2 rounded-lg bg-white/10 text-on-primary hover:bg-white/20 transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Recent Focus Sessions (Full View Only) */}
      {!compact && focusSessions.length > 0 && (
        <div className="flex flex-col gap-2 pt-1">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-on-surface-variant">
            Recent Focus Sessions
          </span>
          <div className="flex flex-col gap-1.5">
            {focusSessions.slice(0, 3).map((sess) => (
              <div
                key={sess.id}
                className="flex items-center justify-between px-3 py-2 rounded-lg bg-surface-container-low text-[12px]"
              >
                <div className="flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-primary" />
                  <span className="font-semibold text-on-surface">
                    {sess.mode} · SAP {sess.moduleTag}
                  </span>
                </div>
                <span className="font-mono font-semibold text-tertiary tabular-nums">
                  +{sess.durationMinutes}m · {sess.completedAt}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
