import { useState, useMemo } from 'react';
import {
  Flame,
  Layers,
  HelpCircle,
  Terminal,
  Mic,
  CheckCircle2,
  XCircle,
  Clock,
  ChevronRight,
  ChevronLeft,
  RotateCw,
  Check,
  PlayCircle,
  Send,
  Sparkles,
  BookOpen,
  Plus,
  Pencil,
  Trash2,
  X,
} from 'lucide-react';
import { useLearning } from '../context/LearningContext';
import { ProgressRing } from '../components/ProgressRing';
import { ResilientImage } from '../components/ResilientImage';
import {
  IMAGES,
  QUIZ_QUESTIONS,
  FLASHCARDS,
  SANDBOX_INBOUND_STEPS,
  SANDBOX_OUTBOUND_STEPS,
  INTERVIEW_QAS,
  FlashcardItem,
  CustomFlashcard,
} from '../data/curriculumData';

type PracticeMode = 'flashcards' | 'quizzes' | 'sandbox' | 'interview';
type AnyFlashcard = FlashcardItem | CustomFlashcard;

export function PracticePage() {
  const {
    practiceScores,
    addPracticeScore,
    masteredFlashcardIds,
    toggleMasteredFlashcard,
    customFlashcards,
    addCustomFlashcard,
    updateCustomFlashcard,
    deleteCustomFlashcard,
    completedSandboxSteps,
    markSandboxStepDone,
    showToast,
  } = useLearning();

  const [activeMode, setActiveMode] = useState<PracticeMode>('quizzes');

  // Quiz state
  const [questionIdx, setQuestionIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({
    'q-1': '/SCWM/MON',
  });
  const [checkedQuestions, setCheckedQuestions] = useState<Record<string, boolean>>({});

  // Flashcard state
  const [cardModuleFilter, setCardModuleFilter] = useState<string>('All');
  const [cardIndex, setCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [showCardForm, setShowCardForm] = useState(false);
  const [editingCardId, setEditingCardId] = useState<string | null>(null);
  const [formModule, setFormModule] = useState<'EWM' | 'MM' | 'FI' | 'SD' | 'Basis'>('EWM');
  const [formTCode, setFormTCode] = useState('');
  const [formTitle, setFormTitle] = useState('');
  const [formDesc, setFormDesc] = useState('');
  const [formFlow, setFormFlow] = useState('');

  // Sandbox Lab state
  const [sandboxTrack, setSandboxTrack] = useState<'inbound' | 'outbound'>('inbound');
  const [sandboxStepIdx, setSandboxStepIdx] = useState(0);
  const [terminalInput, setTerminalInput] = useState('/nME23N');

  // Interview state
  const [expandedQaId, setExpandedQaId] = useState<string>(INTERVIEW_QAS[0].id);
  const [practicedQaIds, setPracticedQaIds] = useState<Record<string, boolean>>({});

  const currentQuestion = QUIZ_QUESTIONS[questionIdx];
  const selectedVal = selectedAnswers[currentQuestion.id] || '';
  const isChecked = Boolean(checkedQuestions[currentQuestion.id]);
  const isCorrect = selectedVal === currentQuestion.correctValue;

  const correctTotal = useMemo(() => {
    return QUIZ_QUESTIONS.filter(
      (q) => checkedQuestions[q.id] && selectedAnswers[q.id] === q.correctValue
    ).length;
  }, [checkedQuestions, selectedAnswers]);

  const checkedTotal = Object.keys(checkedQuestions).length;

  const combinedFlashcards: AnyFlashcard[] = useMemo(
    () => [...customFlashcards, ...FLASHCARDS],
    [customFlashcards]
  );

  const filteredFlashcards = useMemo(() => {
    if (cardModuleFilter === 'All') return combinedFlashcards;
    if (cardModuleFilter === 'Custom') {
      return combinedFlashcards.filter((fc) => 'isCustom' in fc);
    }
    return combinedFlashcards.filter((fc) => fc.module === cardModuleFilter);
  }, [cardModuleFilter, combinedFlashcards]);

  const safeCardIndex = Math.min(cardIndex, Math.max(0, filteredFlashcards.length - 1));
  const currentCard = filteredFlashcards[safeCardIndex];
  const isCustomCard = Boolean(currentCard && 'isCustom' in currentCard);
  const isCardMastered = currentCard ? masteredFlashcardIds.includes(currentCard.id) : false;

  const activeSandboxSteps =
    sandboxTrack === 'inbound' ? SANDBOX_INBOUND_STEPS : SANDBOX_OUTBOUND_STEPS;
  const currentSandboxStep = activeSandboxSteps[Math.min(sandboxStepIdx, activeSandboxSteps.length - 1)];
  const sandboxCompletedCount = activeSandboxSteps.filter((s) => completedSandboxSteps[s.id]).length;

  const resetCardForm = () => {
    setEditingCardId(null);
    setFormModule('EWM');
    setFormTCode('');
    setFormTitle('');
    setFormDesc('');
    setFormFlow('');
    setShowCardForm(false);
  };

  const handleSaveCardForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTCode.trim() || !formTitle.trim()) {
      showToast('Enter both T-Code and Title for your flashcard.', 'warning');
      return;
    }
    if (editingCardId) {
      updateCustomFlashcard(editingCardId, {
        module: formModule,
        tCode: formTCode.trim().toUpperCase(),
        title: formTitle.trim(),
        description: formDesc.trim(),
        exampleFlow: formFlow.trim(),
      });
    } else {
      addCustomFlashcard({
        module: formModule,
        tCode: formTCode,
        title: formTitle,
        description: formDesc,
        exampleFlow: formFlow,
      });
      setCardModuleFilter('All');
      setCardIndex(0);
      setIsFlipped(false);
    }
    resetCardForm();
  };

  const handleCheckAnswer = () => {
    if (!selectedVal) {
      showToast('Select an option first before checking your answer.', 'warning');
      return;
    }
    setCheckedQuestions((prev) => ({ ...prev, [currentQuestion.id]: true }));
  };

  const handleSaveQuizAttempt = () => {
    const answered = Math.max(1, checkedTotal);
    const pct = Math.round((correctTotal / QUIZ_QUESTIONS.length) * 100);
    const status = pct >= 80 ? 'Success' : pct >= 60 ? 'Warning' : 'Needs Review';
    addPracticeScore({
      title: `SAP EWM & MM Scenario Drill (${answered}/${QUIZ_QUESTIONS.length} checked)`,
      mode: 'Scenario Quizzes',
      date: 'Just now',
      score: `${pct}% (${correctTotal}/${QUIZ_QUESTIONS.length})`,
      status,
    });
    showToast(`Saved attempt (${pct}%) to Recent Practice Scores`, 'success');
  };

  const handleExecuteSandboxCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const expectedCode = currentSandboxStep.tCode.toUpperCase();
    const entered = terminalInput.trim().toUpperCase();
    if (!entered) return;

    const matches =
      entered.includes(expectedCode.replace('/N', '')) ||
      entered.includes('ME23N') ||
      entered.includes('VA03') ||
      entered.includes('FOLLOW-ON');

    if (matches || entered.startsWith('/N')) {
      markSandboxStepDone(currentSandboxStep.id, true);
      showToast(`Step ${currentSandboxStep.stepNumber} executed (${currentSandboxStep.tCode})`, 'success');
      if (sandboxStepIdx < activeSandboxSteps.length - 1) {
        const nextStep = activeSandboxSteps[sandboxStepIdx + 1];
        setSandboxStepIdx(sandboxStepIdx + 1);
        setTerminalInput(`/n${nextStep.tCode}`);
      } else {
        addPracticeScore({
          title:
            sandboxTrack === 'inbound'
              ? 'EWM Inbound & Putaway Guided Lab'
              : 'EWM Outbound Wave & Goods Issue Lab',
          mode: 'Sandbox Labs',
          date: 'Just now',
          score: '100% (5/5)',
          status: 'Success',
        });
      }
    } else {
      showToast(`Try entering ${currentSandboxStep.tCode} in the SAP command field.`, 'warning');
    }
  };

  const modeBadgeLabel: Record<PracticeMode, string> = {
    flashcards: 'T-Code Flashcard · Active',
    quizzes: 'Scenario Quiz · Active',
    sandbox: 'Sandbox Lab · Active',
    interview: 'Interview Prep · Active',
  };

  const masteredTotal = 139 + masteredFlashcardIds.length; // 142 baseline
  const readinessPct = Math.min(98, 84 + Math.max(0, masteredFlashcardIds.length - 3));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 flex flex-col gap-7 w-full">
      {/* 1. Header & Readiness Strip */}
      <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="flex flex-col gap-2 max-w-2xl">
          <div className="flex items-center gap-2 text-[12px] font-semibold">
            <span className="uppercase tracking-wider text-primary bg-primary-fixed px-2.5 py-1 rounded-md text-[11px]">
              Level 1 Practice &amp; Review
            </span>
            <span className="text-on-surface-variant">SAP S/4HANA · EWM • verify the release</span>
          </div>
          <h1 className="text-[28px] md:text-[34px] font-bold text-on-surface tracking-tight leading-tight">
            Practice Labs, T-Code Drills &amp; Level 1 Scenarios
          </h1>
          <p className="text-[14px] text-on-surface-variant">
            Sharpen transaction-code recall, test warehouse scenarios, and review areas for further study.
          </p>
        </div>

        {/* Readiness KPI Strip */}
        <div className="flex items-center gap-4 bg-surface-container-lowest shadow-sm rounded-xl p-4 shrink-0">
          <ProgressRing
            percent={readinessPct}
            size={56}
            strokeWidth={5}
            trackClassName="text-primary/15"
            indicatorClassName="text-primary"
            textClassName="text-[12px] font-bold text-on-surface"
          />
          <div className="flex flex-col min-w-0">
            <span className="text-[11px] font-semibold uppercase text-on-surface-variant">
              Practice Review
            </span>
            <span className="text-[16px] font-bold text-on-surface truncate tabular-nums">
              {masteredTotal} T-Codes Mastered
            </span>
            <span className="text-[12px] font-semibold text-tertiary flex items-center gap-1">
              <Flame className="w-3.5 h-3.5 fill-current" />
              <span>7-day practice streak</span>
            </span>
          </div>
        </div>
      </section>

      {/* 2. Mode Selector Tabs */}
      <section
        aria-label="Practice Modes"
        role="tablist"
        className="flex flex-wrap items-center gap-1.5 bg-surface-container-low p-1.5 rounded-xl w-fit"
      >
        {(
          [
            { key: 'flashcards', label: 'T-Code Flashcards', icon: Layers },
            { key: 'quizzes', label: 'Scenario Quizzes', icon: HelpCircle },
            { key: 'sandbox', label: 'Sandbox Labs', icon: Terminal },
            { key: 'interview', label: 'Interview Prep', icon: Mic },
          ] as const
        ).map((tab) => {
          const Icon = tab.icon;
          const isActive = activeMode === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveMode(tab.key)}
              className={`px-4 py-2.5 rounded-lg text-[14px] font-semibold transition-all flex items-center gap-2 whitespace-nowrap shrink-0 ${
                isActive
                  ? 'bg-primary-container text-on-primary-container shadow-sm'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </section>

      {/* 3. Main Bento Workspace */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left 7 Cols: Active Workspace */}
        <div className="lg:col-span-7 bg-surface-container-lowest shadow-md rounded-xl p-6 md:p-7 flex flex-col gap-6">
          {/* QUIZZES MODE */}
          {activeMode === 'quizzes' && (
            <>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-[12px] font-semibold">
                  <span className="px-3 py-1 rounded-md bg-secondary-container text-on-secondary-container tabular-nums">
                    Question 0{questionIdx + 1} of 0{QUIZ_QUESTIONS.length}
                  </span>
                  <span className="px-3 py-1 rounded-md bg-surface-container text-on-surface-variant">
                    {currentQuestion.topic}
                  </span>
                </div>
                <span className="text-[11px] font-semibold text-primary uppercase tracking-wider">
                  {modeBadgeLabel[activeMode]}
                </span>
              </div>

              <h2 className="text-[18px] md:text-[21px] font-bold text-on-surface leading-snug">
                {currentQuestion.question}
              </h2>

              <form className="flex flex-col gap-3" onSubmit={(e) => e.preventDefault()}>
                {currentQuestion.options.map((opt) => {
                  const chosen = selectedVal === opt.value;
                  const showCorrectHighlight = isChecked && opt.value === currentQuestion.correctValue;
                  const showWrongHighlight =
                    isChecked && chosen && opt.value !== currentQuestion.correctValue;

                  return (
                    <label
                      key={opt.value}
                      className={`flex items-center gap-4 p-4 rounded-xl cursor-pointer transition-colors ${
                        showCorrectHighlight
                          ? 'bg-tertiary-fixed/50 ring-1 ring-tertiary'
                          : showWrongHighlight
                            ? 'bg-error-container/50 ring-1 ring-error'
                            : chosen
                              ? 'bg-surface-container ring-1 ring-primary/40'
                              : 'bg-surface-container-low hover:bg-surface-container'
                      }`}
                    >
                      <input
                        type="radio"
                        name={`quiz_${currentQuestion.id}`}
                        value={opt.value}
                        checked={chosen}
                        onChange={() => {
                          setSelectedAnswers((prev) => ({
                            ...prev,
                            [currentQuestion.id]: opt.value,
                          }));
                        }}
                        className="w-4 h-4 accent-primary shrink-0"
                      />
                      <div className="flex flex-col min-w-0">
                        <span className="text-[15px] font-semibold text-on-surface font-mono">
                          {opt.label}
                        </span>
                        <span className="text-[13px] text-on-surface-variant">
                          {opt.subtitle}
                        </span>
                      </div>
                    </label>
                  );
                })}
              </form>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleCheckAnswer}
                    className="px-5 py-2.5 rounded-lg bg-primary-container text-on-primary-container text-[14px] font-semibold shadow-sm hover:bg-primary transition-colors inline-flex items-center gap-2"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Check Answer</span>
                  </button>

                  {questionIdx > 0 && (
                    <button
                      type="button"
                      onClick={() => setQuestionIdx((i) => i - 1)}
                      className="px-3.5 py-2.5 rounded-lg bg-surface-container text-on-surface text-[13px] font-semibold hover:bg-surface-container-high transition-colors inline-flex items-center gap-1"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      <span>Prev</span>
                    </button>
                  )}

                  {questionIdx < QUIZ_QUESTIONS.length - 1 ? (
                    <button
                      type="button"
                      onClick={() => setQuestionIdx((i) => i + 1)}
                      className="px-3.5 py-2.5 rounded-lg bg-surface-container text-primary text-[13px] font-semibold hover:bg-surface-container-high transition-colors inline-flex items-center gap-1"
                    >
                      <span>Next Question</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleSaveQuizAttempt}
                      className="px-4 py-2.5 rounded-lg bg-tertiary text-on-tertiary text-[13px] font-semibold hover:opacity-90 transition-opacity"
                    >
                      Save Attempt to Scoreboard
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-1.5 text-on-surface-variant text-[12px] font-semibold tabular-nums">
                  <Clock className="w-4 h-4" />
                  <span>
                    Score: {correctTotal}/{QUIZ_QUESTIONS.length}
                  </span>
                </div>
              </div>

              {/* Explanation Box */}
              <div
                className={`rounded-xl p-5 flex flex-col gap-2 transition-all ${
                  !isChecked
                    ? 'bg-surface-container'
                    : isCorrect
                      ? 'bg-tertiary-fixed/50'
                      : 'bg-error-container/60'
                }`}
              >
                <div className="flex items-center gap-2">
                  {!isChecked ? (
                    <BookOpen className="w-5 h-5 text-primary shrink-0" />
                  ) : isCorrect ? (
                    <CheckCircle2 className="w-5 h-5 text-tertiary shrink-0" />
                  ) : (
                    <XCircle className="w-5 h-5 text-error shrink-0" />
                  )}
                  <span className="text-[15px] font-semibold text-on-surface">
                    {!isChecked
                      ? `Study Hint: ${currentQuestion.correctValue}`
                      : isCorrect
                        ? `Correct! ${currentQuestion.correctValue}`
                        : `Not quite — you selected ${selectedVal || 'none'}`}
                  </span>
                </div>
                <p className="text-[13px] text-on-surface-variant leading-relaxed">
                  {currentQuestion.explanation}
                </p>
              </div>
            </>
          )}

          {/* FLASHCARDS MODE */}
          {activeMode === 'flashcards' && (
            <>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-1.5 flex-wrap">
                  {['All', 'Custom', 'EWM', 'MM', 'FI', 'SD'].map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => {
                        setCardModuleFilter(m);
                        setCardIndex(0);
                        setIsFlipped(false);
                      }}
                      className={`px-3 py-1 rounded-md text-[12px] font-semibold transition-colors ${
                        cardModuleFilter === m
                          ? 'bg-primary text-on-primary'
                          : 'bg-surface-container text-on-surface-variant hover:text-on-surface'
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="text-[12px] font-semibold text-primary tabular-nums">
                    {filteredFlashcards.length > 0
                      ? `Card ${safeCardIndex + 1} of ${filteredFlashcards.length}`
                      : '0 cards'}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      if (showCardForm) {
                        resetCardForm();
                      } else {
                        setShowCardForm(true);
                      }
                    }}
                    className="px-3 py-1.5 rounded-lg bg-tertiary-fixed text-on-tertiary-fixed text-[12px] font-semibold hover:opacity-90 transition-opacity inline-flex items-center gap-1"
                  >
                    {showCardForm ? <X className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                    <span>{showCardForm ? 'Close' : 'New Flashcard'}</span>
                  </button>
                </div>
              </div>

              {/* Custom Flashcard Creator / Editor Form */}
              {showCardForm && (
                <form
                  onSubmit={handleSaveCardForm}
                  className="rounded-xl bg-surface-container-low p-4 flex flex-col gap-3 border border-primary/20"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[13px] font-bold text-on-surface">
                      {editingCardId ? 'Edit Custom Flashcard' : 'Create Custom SAP Flashcard'}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    <select
                      aria-label="Flashcard Module"
                      value={formModule}
                      onChange={(e) =>
                        setFormModule(e.target.value as 'EWM' | 'MM' | 'FI' | 'SD' | 'Basis')
                      }
                      className="px-3 py-2 rounded-lg bg-surface-container-lowest text-[13px] font-semibold text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/30"
                    >
                      {(['EWM', 'MM', 'FI', 'SD', 'Basis'] as const).map((mod) => (
                        <option key={mod} value={mod}>
                          SAP {mod}
                        </option>
                      ))}
                    </select>
                    <input
                      type="text"
                      value={formTCode}
                      onChange={(e) => setFormTCode(e.target.value)}
                      placeholder="T-Code (e.g. /SCWM/WAVE)"
                      className="px-3 py-2 rounded-lg bg-surface-container-lowest text-[13px] font-mono text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/30"
                    />
                    <input
                      type="text"
                      value={formTitle}
                      onChange={(e) => setFormTitle(e.target.value)}
                      placeholder="Short Title"
                      className="px-3 py-2 rounded-lg bg-surface-container-lowest text-[13px] text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/30"
                    />
                  </div>
                  <input
                    type="text"
                    value={formDesc}
                    onChange={(e) => setFormDesc(e.target.value)}
                    placeholder="Key explanation or configuration rule..."
                    className="px-3 py-2 rounded-lg bg-surface-container-lowest text-[13px] text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/30"
                  />
                  <div className="flex flex-col sm:flex-row gap-2">
                    <input
                      type="text"
                      value={formFlow}
                      onChange={(e) => setFormFlow(e.target.value)}
                      placeholder="Process Flow (e.g. VL01N → /SCWM/WAVE → /SCWM/PACK)"
                      className="flex-1 px-3 py-2 rounded-lg bg-surface-container-lowest text-[13px] font-mono text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/30"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 rounded-lg bg-primary text-on-primary text-[13px] font-semibold hover:bg-primary-container transition-colors shrink-0"
                    >
                      {editingCardId ? 'Update Card' : 'Save Flashcard'}
                    </button>
                  </div>
                </form>
              )}

              {currentCard ? (
                <>
                  {/* Flip Card */}
                  <div
                    onClick={() => setIsFlipped((f) => !f)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setIsFlipped((f) => !f);
                      }
                    }}
                    className={`cursor-pointer rounded-xl p-8 min-h-[260px] flex flex-col justify-between transition-all select-none ${
                      isFlipped
                        ? 'bg-inverse-surface text-inverse-on-surface shadow-lg'
                        : 'bg-surface-container-low text-on-surface hover:bg-surface-container'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span
                          className={`px-2.5 py-0.5 rounded text-[11px] font-semibold ${
                            isFlipped
                              ? 'bg-white/15 text-primary-fixed'
                              : 'bg-primary-fixed text-on-primary-fixed'
                          }`}
                        >
                          SAP {currentCard.module}
                        </span>
                        {isCustomCard && (
                          <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-tertiary-fixed text-on-tertiary-fixed">
                            Custom
                          </span>
                        )}
                      </div>
                      <span className="text-[11px] font-semibold opacity-75 inline-flex items-center gap-1">
                        <RotateCw className="w-3.5 h-3.5" />
                        Click card to flip
                      </span>
                    </div>

                    {!isFlipped ? (
                      <div className="text-center my-6">
                        <span className="block text-[11px] font-semibold uppercase tracking-wider text-on-surface-variant mb-2">
                          Transaction Code
                        </span>
                        <div className="font-mono text-[34px] md:text-[40px] font-bold text-primary tracking-tight">
                          {currentCard.tCode}
                        </div>
                        <p className="text-[13px] text-on-surface-variant mt-2">
                          Recall the transaction name and SAP process flow, then flip to check.
                        </p>
                      </div>
                    ) : (
                      <div className="my-4 flex flex-col gap-3">
                        <div>
                          <span className="font-mono text-[13px] font-bold text-tertiary-fixed">
                            {currentCard.tCode}
                          </span>
                          <h3 className="text-[22px] font-bold text-on-primary mt-0.5">
                            {currentCard.title}
                          </h3>
                        </div>
                        <p className="text-[14px] text-inverse-on-surface/90 leading-relaxed">
                          {currentCard.description}
                        </p>
                        <div className="p-3 rounded-lg bg-white/10 font-mono text-[12px] text-primary-fixed">
                          Flow: {currentCard.exampleFlow}
                        </div>
                      </div>
                    )}

                    <div className="flex items-center justify-between text-[12px] opacity-80">
                      <span>{isCardMastered ? 'Status: Mastered' : 'Status: Practicing'}</span>
                      <span className="tabular-nums">
                        {masteredFlashcardIds.length} / {combinedFlashcards.length} deck mastered
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setIsFlipped(false);
                          setCardIndex((i) =>
                            i === 0 ? filteredFlashcards.length - 1 : i - 1
                          );
                        }}
                        className="px-4 py-2 rounded-lg bg-surface-container text-on-surface text-[13px] font-semibold hover:bg-surface-container-high inline-flex items-center gap-1"
                      >
                        <ChevronLeft className="w-4 h-4" />
                        Previous
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setIsFlipped(false);
                          setCardIndex((i) => (i + 1) % filteredFlashcards.length);
                        }}
                        className="px-4 py-2 rounded-lg bg-surface-container text-on-surface text-[13px] font-semibold hover:bg-surface-container-high inline-flex items-center gap-1"
                      >
                        Next
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex items-center gap-2">
                      {isCustomCard && (
                        <>
                          <button
                            type="button"
                            onClick={() => {
                              setEditingCardId(currentCard.id);
                              setFormModule(currentCard.module);
                              setFormTCode(currentCard.tCode);
                              setFormTitle(currentCard.title);
                              setFormDesc(currentCard.description);
                              setFormFlow(currentCard.exampleFlow);
                              setShowCardForm(true);
                            }}
                            title="Edit custom flashcard"
                            className="p-2 rounded-lg bg-surface-container text-on-surface hover:bg-surface-container-high transition-colors"
                          >
                            <Pencil className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              deleteCustomFlashcard(currentCard.id);
                              setCardIndex(0);
                              setIsFlipped(false);
                            }}
                            title="Delete custom flashcard"
                            className="p-2 rounded-lg bg-error-container/50 text-error hover:bg-error-container transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </>
                      )}
                      <button
                        type="button"
                        onClick={() => {
                          toggleMasteredFlashcard(currentCard.id);
                          showToast(
                            isCardMastered
                              ? `Removed ${currentCard.tCode} from mastered`
                              : `Marked ${currentCard.tCode} mastered!`,
                            'success'
                          );
                        }}
                        className={`px-4 py-2 rounded-lg text-[13px] font-semibold inline-flex items-center gap-1.5 transition-colors ${
                          isCardMastered
                            ? 'bg-tertiary text-on-tertiary'
                            : 'bg-primary-container text-on-primary hover:bg-primary'
                        }`}
                      >
                        <Check className="w-4 h-4" />
                        <span>{isCardMastered ? 'Mastered' : 'Mark Mastered'}</span>
                      </button>
                    </div>
                  </div>
                </>
              ) : (
                <div className="rounded-xl bg-surface-container-low p-8 text-center text-[14px] text-on-surface-variant">
                  No flashcards in this filter yet. Click &quot;New Flashcard&quot; to add one!
                </div>
              )}
            </>
          )}

          {/* SANDBOX LAB MODE */}
          {activeMode === 'sandbox' && (
            <>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-tertiary">
                    Interactive SAP GUI Simulation
                  </span>
                  <h2 className="text-[20px] font-bold text-on-surface">
                    {sandboxTrack === 'inbound'
                      ? 'EWM Inbound Putaway Guided Lab'
                      : 'EWM Outbound Wave & Goods Issue Lab'}
                  </h2>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1 bg-surface-container-low p-1 rounded-lg">
                    <button
                      type="button"
                      onClick={() => {
                        setSandboxTrack('inbound');
                        setSandboxStepIdx(0);
                        setTerminalInput(`/n${SANDBOX_INBOUND_STEPS[0].tCode}`);
                      }}
                      className={`px-2.5 py-1 rounded text-[12px] font-semibold transition-colors ${
                        sandboxTrack === 'inbound'
                          ? 'bg-primary text-on-primary'
                          : 'text-on-surface-variant hover:text-on-surface'
                      }`}
                    >
                      Inbound
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSandboxTrack('outbound');
                        setSandboxStepIdx(0);
                        setTerminalInput(`/n${SANDBOX_OUTBOUND_STEPS[0].tCode}`);
                      }}
                      className={`px-2.5 py-1 rounded text-[12px] font-semibold transition-colors ${
                        sandboxTrack === 'outbound'
                          ? 'bg-tertiary text-on-tertiary'
                          : 'text-on-surface-variant hover:text-on-surface'
                      }`}
                    >
                      Outbound
                    </button>
                  </div>
                  <span className="px-3 py-1 rounded-md bg-tertiary-fixed text-on-tertiary-fixed text-[12px] font-semibold tabular-nums">
                    {sandboxCompletedCount} / {activeSandboxSteps.length} Done
                  </span>
                </div>
              </div>

              {/* Step Switcher Strip */}
              <div className="grid grid-cols-5 gap-2">
                {activeSandboxSteps.map((st, idx) => {
                  const done = Boolean(completedSandboxSteps[st.id]);
                  const active = idx === sandboxStepIdx;
                  return (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => {
                        setSandboxStepIdx(idx);
                        setTerminalInput(`/n${st.tCode}`);
                      }}
                      className={`p-2.5 rounded-lg text-left transition-colors ${
                        active
                          ? 'bg-primary text-on-primary shadow-sm'
                          : done
                            ? 'bg-tertiary-fixed text-on-tertiary-fixed'
                            : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container'
                      }`}
                    >
                      <span className="block text-[10px] font-bold uppercase tabular-nums">
                        Step 0{st.stepNumber}
                      </span>
                      <span className="block font-mono text-[11px] font-bold truncate">
                        {st.tCode}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Active Step Card */}
              <div className="rounded-xl bg-inverse-surface text-inverse-on-surface p-5 flex flex-col gap-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-tertiary-fixed">
                    {currentSandboxStep.screenZone}
                  </span>
                  <span className="font-mono text-[12px] font-bold text-primary-fixed">
                    {currentSandboxStep.tCode}
                  </span>
                </div>
                <div>
                  <h3 className="text-[17px] font-bold text-on-primary">
                    {currentSandboxStep.title}
                  </h3>
                  <p className="text-[13px] text-inverse-on-surface/85 mt-1 leading-relaxed">
                    {currentSandboxStep.instruction}
                  </p>
                </div>

                <div className="p-3 rounded-lg bg-white/10 text-[12px]">
                  <span className="font-semibold text-tertiary-fixed">Command Path: </span>
                  <span className="font-mono text-on-primary">
                    {currentSandboxStep.commandPrompt}
                  </span>
                </div>

                <form onSubmit={handleExecuteSandboxCommand} className="flex gap-2">
                  <input
                    type="text"
                    value={terminalInput}
                    onChange={(e) => setTerminalInput(e.target.value)}
                    placeholder={`Enter ${currentSandboxStep.tCode}...`}
                    className="flex-1 px-3.5 py-2 rounded-lg bg-white/15 text-on-primary font-mono text-[13px] placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-primary-fixed"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-lg bg-primary-container text-on-primary text-[13px] font-semibold hover:bg-primary inline-flex items-center gap-1.5 shrink-0"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Execute Step</span>
                  </button>
                </form>

                <div className="text-[12px] text-primary-fixed">
                  <strong>Expected System Result:</strong> {currentSandboxStep.expectedResult}
                </div>
              </div>
            </>
          )}

          {/* INTERVIEW PREP MODE */}
          {activeMode === 'interview' && (
            <>
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-primary">
                    SAP Consultant Readiness
                  </span>
                  <h2 className="text-[20px] font-bold text-on-surface">
                    Level 1 Functional Interview Q&amp;A
                  </h2>
                </div>
                <span className="text-[12px] font-semibold text-tertiary tabular-nums">
                  {Object.values(practicedQaIds).filter(Boolean).length} / {INTERVIEW_QAS.length}{' '}
                  Reviewed
                </span>
              </div>

              <div className="flex flex-col gap-3">
                {INTERVIEW_QAS.map((qa) => {
                  const isOpen = expandedQaId === qa.id;
                  const isReviewed = Boolean(practicedQaIds[qa.id]);
                  return (
                    <div
                      key={qa.id}
                      className="rounded-xl bg-surface-container-low overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() => setExpandedQaId(isOpen ? '' : qa.id)}
                        className="w-full p-4 text-left flex items-start justify-between gap-3 hover:bg-surface-container transition-colors"
                      >
                        <div>
                          <span className="text-[11px] font-semibold text-primary uppercase">
                            {qa.category}
                          </span>
                          <h3 className="text-[15px] font-semibold text-on-surface mt-0.5">
                            {qa.question}
                          </h3>
                        </div>
                        <span className="text-[12px] font-semibold text-secondary shrink-0">
                          {isOpen ? 'Hide' : 'Reveal'}
                        </span>
                      </button>

                      {isOpen && (
                        <div className="px-4 pb-4 pt-1 flex flex-col gap-3 border-t border-surface-container">
                          <p className="text-[13px] text-on-surface-variant leading-relaxed">
                            {qa.answer}
                          </p>
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex flex-wrap gap-1.5">
                              {qa.keyTerms.map((term) => (
                                <span
                                  key={term}
                                  className="px-2 py-0.5 rounded bg-surface-container-lowest text-[11px] font-mono font-semibold text-primary"
                                >
                                  {term}
                                </span>
                              ))}
                            </div>
                            <button
                              type="button"
                              onClick={() =>
                                setPracticedQaIds((p) => ({ ...p, [qa.id]: !p[qa.id] }))
                              }
                              className={`px-3 py-1.5 rounded-lg text-[12px] font-semibold inline-flex items-center gap-1 ${
                                isReviewed
                                  ? 'bg-tertiary text-on-tertiary'
                                  : 'bg-surface-container-lowest text-on-surface hover:bg-surface-container'
                              }`}
                            >
                              <Sparkles className="w-3.5 h-3.5" />
                              <span>{isReviewed ? 'Confident' : 'Mark Reviewed'}</span>
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>

        {/* Right 5 Cols: Visual Lab Preview & Topic Accuracy */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          {/* Sandbox Lab Visual Card */}
          <div className="bg-surface-container-lowest shadow-sm rounded-xl overflow-hidden flex flex-col">
            <div className="relative h-44 w-full">
              <ResilientImage
                src={IMAGES.ewmWarehouseHero}
                alt="Automated SAP EWM warehouse high-bay storage interior"
                className="w-full h-full object-cover"
                fallbackTitle="SAP EWM Guided Sandbox"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface/85 via-inverse-surface/20 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-2">
                <div className="flex flex-col">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-inverse-primary">
                    Hands-On Lab
                  </span>
                  <span className="text-[16px] font-bold text-on-primary">
                    EWM Inbound &amp; Putaway Flow
                  </span>
                </div>
                <span className="px-2.5 py-1 rounded-lg bg-primary-container text-on-primary-container text-[11px] font-semibold tabular-nums">
                  25 min
                </span>
              </div>
            </div>

            <div className="p-5 flex flex-col gap-3">
              <p className="text-[13px] text-on-surface-variant">
                Practice executing <span className="font-mono text-on-surface">/SCWM/PRDI</span>{' '}
                and confirming warehouse tasks in a guided sandbox simulation.
              </p>
              <div className="flex items-center justify-between pt-1">
                <button
                  type="button"
                  onClick={() => setActiveMode('sandbox')}
                  className="text-[13px] font-semibold text-primary hover:underline inline-flex items-center gap-1.5"
                >
                  <PlayCircle className="w-4 h-4" />
                  <span>Launch Lab Simulation</span>
                </button>
                <span className="text-[11px] font-semibold text-on-surface-variant tabular-nums">
                  5 interactive steps
                </span>
              </div>
            </div>
          </div>

          {/* Topic Accuracy Breakdown */}
          <div className="bg-surface-container-lowest shadow-sm rounded-xl p-5 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h3 className="text-[16px] font-semibold text-on-surface">Topic Accuracy</h3>
              <span className="text-[11px] font-semibold text-on-surface-variant">Last 7 days</span>
            </div>

            <div className="flex flex-col gap-3">
              {[
                {
                  label: 'Warehouse Monitoring (/SCWM/MON)',
                  pct: 92,
                  textCls: 'text-tertiary',
                  barCls: 'bg-tertiary',
                },
                {
                  label: 'Inbound & Putaway Strategies',
                  pct: 78,
                  textCls: 'text-primary',
                  barCls: 'bg-primary',
                },
                {
                  label: 'RF Framework & Packing',
                  pct: 61,
                  textCls: 'text-error',
                  barCls: 'bg-error',
                },
              ].map((item) => (
                <div key={item.label} className="flex flex-col gap-1.5">
                  <div className="flex justify-between text-[12px] font-semibold">
                    <span className="text-on-surface">{item.label}</span>
                    <span className={`${item.textCls} tabular-nums`}>{item.pct}%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-surface-container overflow-hidden">
                    <div
                      className={`h-full rounded-full ${item.barCls}`}
                      style={{ width: `${item.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Recent Practice Scores Table */}
      <section className="bg-surface-container-lowest shadow-sm rounded-xl p-6 flex flex-col gap-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-[18px] font-bold text-on-surface">Recent Practice Scores</h2>
            <p className="text-[13px] text-on-surface-variant">
              Your latest practice scenarios, T-Code drills, and sandbox evaluations.
            </p>
          </div>
          <span className="text-[12px] font-semibold text-primary bg-primary-fixed px-3 py-1.5 rounded-lg w-fit tabular-nums">
            {practiceScores.length} Completed This Week
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container-low text-on-surface-variant text-[11px] font-semibold uppercase tracking-wider">
                <th className="py-3 px-4 rounded-l-lg">Assessment / Drill</th>
                <th className="py-3 px-4">Mode</th>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Score</th>
                <th className="py-3 px-4 rounded-r-lg">Status</th>
              </tr>
            </thead>
            <tbody className="text-[14px] text-on-surface">
              {practiceScores.map((row, idx) => {
                const badgeCls =
                  row.status === 'Success'
                    ? 'bg-tertiary-fixed text-on-tertiary-fixed'
                    : row.status === 'Warning'
                      ? 'bg-primary-fixed text-on-primary-fixed'
                      : 'bg-error-container text-on-error-container';
                return (
                  <tr
                    key={row.id}
                    className={`${
                      idx % 2 === 1 ? 'bg-surface-container-low/40' : ''
                    } hover:bg-surface-container-low/80 transition-colors`}
                  >
                    <td className="py-3.5 px-4 font-semibold">{row.title}</td>
                    <td className="py-3.5 px-4 text-on-surface-variant">{row.mode}</td>
                    <td className="py-3.5 px-4 text-on-surface-variant">{row.date}</td>
                    <td className="py-3.5 px-4 font-semibold tabular-nums">{row.score}</td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-semibold ${badgeCls}`}
                      >
                        {row.status}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
