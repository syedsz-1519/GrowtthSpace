import { X, CheckCircle2, Terminal, ArrowRight, BookOpen, Copy } from 'lucide-react';
import { useLearning } from '../context/LearningContext';

export function LessonModal() {
  const {
    activeLesson,
    closeLessonModal,
    completedLessonIds,
    toggleLessonComplete,
    copyToClipboard,
    navigate,
  } = useLearning();

  if (!activeLesson) return null;

  const { lesson, moduleCode, moduleName } = activeLesson;
  const isCompleted = !!completedLessonIds[lesson.id];

  return (
    <div
      className="fixed inset-0 z-50 bg-inverse-surface/60 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lesson-modal-title"
    >
      <div className="bg-surface-container-lowest rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto flex flex-col">
        {/* Header */}
        <div className="p-6 bg-surface-container-low flex items-start justify-between gap-4 border-b border-surface-container-high">
          <div className="flex flex-col gap-1.5 min-w-0">
            <div className="flex items-center gap-2 text-xs font-semibold text-primary">
              <span>{moduleCode}</span>
              <span aria-hidden="true">·</span>
              <span>{moduleName}</span>
              <span aria-hidden="true">·</span>
              <span className="text-on-surface-variant tabular-nums">{lesson.duration}</span>
            </div>
            <h2
              id="lesson-modal-title"
              className="text-xl font-bold text-on-surface leading-snug"
            >
              {lesson.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={closeLessonModal}
            aria-label="Close lesson viewer"
            className="w-9 h-9 rounded-lg bg-surface-container-lowest hover:bg-surface-container text-on-surface-variant flex items-center justify-center shrink-0 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 flex flex-col gap-6">
          {/* T-Code Bar */}
          <div className="flex items-center justify-between gap-3 bg-surface-container-low p-3.5 rounded-lg">
            <div className="flex items-center gap-2.5 min-w-0">
              <Terminal className="w-4 h-4 text-primary shrink-0" />
              <span className="font-mono text-sm font-semibold text-primary truncate">
                {lesson.tCodes}
              </span>
            </div>
            <button
              type="button"
              onClick={() => copyToClipboard(lesson.tCodes, 'T-Code')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-surface-container-lowest hover:bg-surface-container text-xs font-semibold text-on-surface transition-colors shrink-0"
            >
              <Copy className="w-3.5 h-3.5" />
              Copy
            </button>
          </div>

          {/* Summary */}
          <div>
            <h3 className="text-sm font-bold text-on-surface mb-1.5 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-primary" />
              Concept Summary
            </h3>
            <p className="text-sm text-on-surface-variant leading-relaxed">{lesson.summary}</p>
          </div>

          {/* Key Points */}
          <div>
            <h3 className="text-sm font-bold text-on-surface mb-2">Key Exam &amp; Lab Takeaways</h3>
            <ul className="flex flex-col gap-2">
              {lesson.keyPoints.map((pt, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-sm text-on-surface bg-surface-container-low/70 p-3 rounded-lg"
                >
                  <CheckCircle2 className="w-4 h-4 text-tertiary shrink-0 mt-0.5" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* SAP S/4HANA Workflow Steps */}
          <div>
            <h3 className="text-sm font-bold text-on-surface mb-2">SAP Execution Sequence</h3>
            <div className="flex flex-wrap items-center gap-2">
              {lesson.workflowSteps.map((step, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <div className="px-3 py-2 rounded-lg bg-surface-container text-xs font-semibold text-on-surface">
                    <span className="font-mono text-primary mr-1.5 tabular-nums">
                      0{idx + 1}.
                    </span>
                    {step}
                  </div>
                  {idx < lesson.workflowSteps.length - 1 && (
                    <ArrowRight className="w-3.5 h-3.5 text-on-surface-variant shrink-0" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-5 bg-surface-container-low border-t border-surface-container-high flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              closeLessonModal();
              navigate('practice');
            }}
            className="px-4 py-2 rounded-lg bg-surface-container-lowest hover:bg-surface-container text-sm font-semibold text-primary transition-colors"
          >
            Practice Related T-Codes
          </button>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={closeLessonModal}
              className="px-4 py-2 rounded-lg bg-surface-container text-sm font-semibold text-on-surface-variant hover:text-on-surface transition-colors"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => toggleLessonComplete(lesson.id)}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors inline-flex items-center gap-2 ${
                isCompleted
                  ? 'bg-tertiary text-on-tertiary hover:opacity-90'
                  : 'bg-primary-container text-on-primary-container hover:bg-primary'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              {isCompleted ? 'Completed' : 'Mark Lesson Complete'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
