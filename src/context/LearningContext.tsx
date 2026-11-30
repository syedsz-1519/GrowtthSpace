import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import {
  PageRoute,
  ChecklistItem,
  INITIAL_DAILY_CHECKLIST,
  INITIAL_QUICK_NOTES,
  EwmLabItem,
  INITIAL_EWM_LABS,
  PracticeScoreRow,
  INITIAL_PRACTICE_SCORES,
  SAP_LEARNING_SYLLABUS,
  LessonItem,
  ALL_MODULES,
  SapModule,
  ROADMAP_WEEKS,
  RoadmapWeek,
  CustomFlashcard,
  StudyNote,
  FocusSessionLog,
  CuratedResource,
  INITIAL_RESOURCES,
  ScheduleBlock,
  ScheduleTrack,
  INITIAL_SCHEDULE_BLOCKS,
} from '../data/curriculumData';

interface ToastMessage {
  id: number;
  text: string;
  tone: 'info' | 'success' | 'warning';
}

interface ActiveLessonContext {
  lesson: LessonItem;
  moduleCode: string;
  moduleName: string;
}

export type TimerPresetMode = 'pomodoro' | 'deep' | 'break' | 'custom';

interface DailyFocusBucket {
  dateKey: string;
  minutes: number;
}

interface BackupSnapshotPayload {
  app: 'learning-hub-for-syed';
  version: 1;
  exportedAt: string;
  data: {
    dailyChecklist: ChecklistItem[];
    quickNotes: ChecklistItem[];
    syllabusWeeks: typeof SAP_LEARNING_SYLLABUS;
    ewmLabs: EwmLabItem[];
    roadmapWeeks: RoadmapWeek[];
    completedLessonIds: Record<string, boolean>;
    practiceScores: PracticeScoreRow[];
    masteredFlashcardIds: string[];
    extraLoggedHours: number;
    customFlashcards: CustomFlashcard[];
    studyNotes: StudyNote[];
    dailyGoalMinutes: number;
    dailyFocusBucket: DailyFocusBucket;
    focusSessions: FocusSessionLog[];
    completedSandboxSteps: Record<string, boolean>;
    resources?: CuratedResource[];
    scheduleBlocks?: ScheduleBlock[];
  };
}

interface LearningContextValue {
  route: PageRoute;
  navigate: (next: PageRoute, moduleId?: string) => void;
  selectedModuleId: string;
  setSelectedModuleId: (id: string) => void;
  modules: SapModule[];
  getModuleById: (id: string) => SapModule;

  // Daily checklist (Home)
  dailyChecklist: ChecklistItem[];
  toggleDailyChecklistItem: (id: string) => void;

  // Quick notes (SAP Learning)
  quickNotes: ChecklistItem[];
  toggleQuickNote: (id: string) => void;
  addQuickNote: (text: string) => void;

  // Structured Study Notes (Notes Vault & Study Notes Studio)
  studyNotes: StudyNote[];
  addStudyNote: (note: Omit<StudyNote, 'id' | 'updatedAt'>) => void;
  updateStudyNote: (id: string, patch: Partial<Omit<StudyNote, 'id'>>) => void;
  deleteStudyNote: (id: string) => void;
  togglePinStudyNote: (id: string) => void;
  toggleBookmarkStudyNote: (id: string) => void;
  toggleNoteChecklistItem: (noteId: string, checklistId: string) => void;
  exportNotesVaultJson: () => void;

  // Curated Learning Resources
  resources: CuratedResource[];
  toggleResourceBookmark: (id: string) => void;
  addCustomResource: (
    resource: Omit<CuratedResource, 'id' | 'bookmarked' | 'isCustom'>
  ) => void;
  deleteCustomResource: (id: string) => void;
  exportResourcesJson: () => void;

  // Today's Timetable & Schedule Blocks
  scheduleBlocks: ScheduleBlock[];
  toggleScheduleBlock: (id: string) => void;
  toggleDualSubSlot: (blockId: string, slot: 'A' | 'B') => void;
  addScheduleBlock: (block: {
    track: ScheduleTrack;
    timeRange: string;
    durationMins: number;
    title: string;
    description: string;
    tagLabel: string;
  }) => void;
  deleteScheduleBlock: (id: string) => void;
  updateDualSubSlots: (blockId: string, subSlotADesc: string, subSlotBDesc: string) => void;

  // Auth Portal / Learner Identity
  userName: string;
  userEmail: string;
  isAuthPortalOpen: boolean;
  openAuthPortal: () => void;
  closeAuthPortal: () => void;
  signInUser: (name: string, email: string) => void;

  // Syllabus checkboxes (SAP Learning)
  syllabusWeeks: typeof SAP_LEARNING_SYLLABUS;
  toggleSyllabusItem: (itemId: string) => void;

  // EWM Labs (SAP EWM)
  ewmLabs: EwmLabItem[];
  toggleEwmLab: (id: string) => void;

  // Roadmap weeks & tasks
  roadmapWeeks: RoadmapWeek[];
  toggleRoadmapTask: (weekNumber: number, taskId: string) => void;

  // Module lesson completion
  completedLessonIds: Record<string, boolean>;
  toggleLessonComplete: (lessonId: string) => void;

  // Practice scores, flashcards & sandbox steps
  practiceScores: PracticeScoreRow[];
  addPracticeScore: (row: Omit<PracticeScoreRow, 'id'>) => void;
  masteredFlashcardIds: string[];
  toggleMasteredFlashcard: (id: string) => void;
  customFlashcards: CustomFlashcard[];
  addCustomFlashcard: (card: Omit<CustomFlashcard, 'id' | 'createdAt' | 'isCustom'>) => void;
  updateCustomFlashcard: (id: string, patch: Partial<Omit<CustomFlashcard, 'id' | 'isCustom'>>) => void;
  deleteCustomFlashcard: (id: string) => void;
  completedSandboxSteps: Record<string, boolean>;
  markSandboxStepDone: (stepId: string, done?: boolean) => void;

  // Study hours, Focus Timer & Daily Goal Tracker
  extraLoggedHours: number;
  logStudyHours: (hours: number, note?: string) => void;
  dailyGoalMinutes: number;
  setDailyGoalMinutes: (minutes: number) => void;
  todayFocusMinutes: number;
  focusSessions: FocusSessionLog[];
  timerMode: TimerPresetMode;
  timerDurationSeconds: number;
  timerSecondsLeft: number;
  timerRunning: boolean;
  timerModuleTag: string;
  setTimerModuleTag: (tag: string) => void;
  selectTimerPreset: (mode: TimerPresetMode, customMinutes?: number) => void;
  startTimer: () => void;
  pauseTimer: () => void;
  resetTimer: () => void;
  completeTimerEarly: () => void;

  // Global Cmd+K Search Modal
  isSearchOpen: boolean;
  openSearchModal: () => void;
  closeSearchModal: () => void;

  // Backup Export & Import
  exportBackupSnapshot: () => void;
  importBackupSnapshot: (rawJson: string) => boolean;

  // Lesson viewer modal
  activeLesson: ActiveLessonContext | null;
  openLessonModal: (lesson: LessonItem, moduleCode: string, moduleName: string) => void;
  closeLessonModal: () => void;

  // Toast notifications
  toasts: ToastMessage[];
  showToast: (text: string, tone?: 'info' | 'success' | 'warning') => void;
  copyToClipboard: (text: string, label?: string) => void;
}

const STORAGE_KEY = 'syed_sap_learning_hub_v1';

const getTodayKey = () => {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
};

const INITIAL_STUDY_NOTES: StudyNote[] = [
  {
    id: 'sn-ewm-mon',
    title: 'SAP EWM: Essential /SCWM/MON Cockpit & Inbound T-Codes',
    module: 'EWM',
    category: 'SAP EWM',
    tCodes: '/SCWM/MON, /SCWM/PRDI, /SCWM/RFUI, /SCWM/MAT1',
    pinned: true,
    bookmarked: true,
    updatedAt: '2 hrs ago',
    revisions: 7,
    proTip:
      'Always execute /SCWM/MON with a specific warehouse number (e.g., WH01) and restrict the node selection. Launching open wildcards on large decentral S/4HANA instances can cause memory lockouts in transaction SM50.',
    codeSnippet: `// Standard Goods Receipt Sequence (Decentralized EWM)\n/SCWM/MON  -> Inbound -> Documents -> Inbound Delivery -> Confirm WT\n/SCWM/PRDI -> Inbound Delivery Maintenance (ERP Document Sync)\n/SCWM/RFUI -> Mobile RF Terminal for Barcode Scanner Execution\n/SCWM/MAT1 -> Maintain EWM Warehouse Product Attributes`,
    checklist: [
      {
        id: 'chk-1',
        text: 'Verify Warehouse Product Master in /SCWM/MAT1',
        subtitle: 'Ensure Putaway Control Indicator (PACI) & Storage Section indicator are populated.',
        done: true,
      },
      {
        id: 'chk-2',
        text: 'Check Storage Type Search Sequence for Putaway Strategy (FIFO)',
        subtitle: 'Confirmed sequence: 0010 (High Rack) -> 0020 (Bulk Floor) -> 0030 (Reserve).',
        done: true,
      },
      {
        id: 'chk-3',
        text: 'Test Deconsolidation Work Center routing with mixed pallet HU',
        subtitle: "Configure POSC step 'IB02' (Deconsolidation) prior to final destination storage bin.",
        done: false,
      },
      {
        id: 'chk-4',
        text: 'Simulate qRFC queues in SMQ1/SMQ2 for decentralized instance',
        subtitle: 'Check outbound delivery order replication status between ERP client and SCM core.',
        done: false,
      },
    ],
    showStorageComparisonTable: true,
    tags: ['#sap-ewm', '#t-codes', '#warehouse-monitor', '#level-1-exam'],
    content:
      'The Warehouse Management Monitor (/SCWM/MON) is the central diagnostic and administrative console in SAP EWM. Every warehouse supervisor, inventory controller, and lead consultant uses this cockpit to monitor stock status, warehouse requests, warehouse tasks (WT), and handling units (HU) in real time. Pay particular attention to difference postings in transaction /SCWM/DIFF_ANALYZER when goods receipts fail physical cycle counting.',
  },
  {
    id: 'sn-arabic-2',
    title: 'Madinah Arabic Book 2: Broken Plurals & Verb Duals',
    module: 'General',
    category: 'Arabic',
    tCodes: 'Lesson 14 · Grammar',
    pinned: true,
    bookmarked: false,
    updatedAt: 'Yesterday',
    revisions: 3,
    proTip:
      'Memorize common jam taksir templates (af-al, fu-ul, fa-a-il) alongside singular nouns so agreement rules for non-human plurals (treated as feminine singular) become automatic.',
    checklist: [
      {
        id: 'ar-1',
        text: 'Drill nominal dual endings (-ani nominative vs -ayni accusative/genitive)',
        subtitle: 'Book 2 Chapter 14 reading passage',
        done: true,
      },
      {
        id: 'ar-2',
        text: 'Conjugate 10 sound verbs in dual past & present forms',
        subtitle: 'Katabaa / Yaktubaani',
        done: false,
      },
    ],
    tags: ['#arabic', '#madinah-book-2', '#grammar'],
    content:
      'Deep dive into jam taksir broken plural patterns (af-al, fu-ul), dual suffixes (-ani / -ayni), and Quranic vocabulary roots. Non-human broken plurals take feminine singular demonstrative pronouns (hadhihi) and feminine singular adjectives.',
  },
  {
    id: 'sn-german-1',
    title: 'German A1 Modalverben & Logistics Phrases',
    module: 'General',
    category: 'German',
    tCodes: 'Goethe A1 · Satzklammer',
    pinned: false,
    updatedAt: '3 days ago',
    revisions: 2,
    tags: ['#german-a1', '#logistics-vocab', '#satzklammer'],
    content:
      'konnen, mussen, wollen in warehouse contexts. Sentence brackets (Satzklammer) push the infinitive verb to the very end of the clause: "Wir mussen die Palette im Hochregallager einlagern." Key terms: Wareneingang (Goods Receipt), Einlagerung (Putaway), Kommissionierung (Picking).',
  },
  {
    id: 'sn-ai-rag',
    title: 'Vector Embeddings & RAG Architecture with LangChain',
    module: 'General',
    category: 'AI / ML',
    tCodes: 'RAG · Chunking · Embeddings',
    pinned: false,
    updatedAt: 'Dec 16',
    revisions: 4,
    codeSnippet: `splitter = RecursiveCharacterTextSplitter(chunk_size=800, chunk_overlap=120)\nretriever = vectorstore.as_retriever(search_type="mmr", search_kwargs={"k": 5})`,
    tags: ['#ai-ml', '#rag', '#langchain'],
    content:
      'Chunking strategies, cosine similarity, vector indexing, and contextual prompt compression for technical manuals and SAP configuration guides. Hybrid retrieval (BM25 + dense vector similarity) sharply reduces T-Code lookup misses.',
  },
  {
    id: 'sn-web-grid',
    title: 'Responsive CSS Grid & Sticky Headers (Learning Hub)',
    module: 'General',
    category: 'Web Dev',
    tCodes: 'CSS Grid · Tailwind v4',
    pinned: false,
    updatedAt: 'Dec 14',
    revisions: 2,
    tags: ['#web-dev', '#css-grid', '#sap-horizon'],
    content:
      'Flexbox vs CSS Grid for master-detail UI, tokenized SAP Horizon palette enforcement (#f8f9ff background, #0058c2 primary, #006771 tertiary), and zero-shift layout rules for multi-viewport sidebars.',
  },
  {
    id: 'sn-ewm-putaway',
    title: 'Putaway Strategies & Bin Determination (/SCWM/MAT1)',
    module: 'EWM',
    category: 'SAP EWM',
    tCodes: '/SCWM/MAT1, PACI, 0010/0020',
    pinned: false,
    updatedAt: 'Dec 12',
    revisions: 5,
    showStorageComparisonTable: true,
    tags: ['#sap-ewm', '#putaway', '#storage-types'],
    content:
      'Storage behavior 1 (standard), FIFO rules, bulk storage indicators, and section capacity verification. Putaway Control Indicator (PACI) maintained in /SCWM/MAT1 determines the Storage Type Search Sequence executed during WT creation.',
  },
  {
    id: 'sn-1',
    title: 'OBYC Stock & GR/IR Keys Summary (SAP MM / FI)',
    module: 'FI',
    category: 'SAP MM',
    tCodes: 'OBYC, MIGO, MIRO',
    pinned: false,
    updatedAt: 'Today',
    revisions: 4,
    codeSnippet: `MIGO (101 GR) -> Dr Inventory (BSX) / Cr GR/IR Clearing (WRX)\nMIRO (Invoice) -> Dr GR/IR Clearing (WRX) / Cr Vendor AP (KBS)\nPrice Variance (Std Price S) -> Dr/Cr Price Differences (PRD)`,
    tags: ['#sap-mm', '#fi-mm', '#obyc'],
    content:
      'MIGO 101 posts Dr Inventory (BSX) and Cr GR/IR Clearing (WRX). MIRO clears WRX and credits Vendor Reconciliation. Any standard price variance hits PRD.',
  },
  {
    id: 'sn-2',
    title: 'EWM Availability Group 001 vs 002',
    module: 'EWM',
    category: 'SAP EWM',
    tCodes: '/SCWM/PRDI, /SCWM/MON',
    pinned: false,
    updatedAt: 'Yesterday',
    revisions: 2,
    tags: ['#sap-ewm', '#availability-group'],
    content:
      'Storage Type 9010 (GR Zone) uses Availability Group 001 (Stock Type F1 = ROD). High Rack 0010 uses 002 (Stock Type F2 = AFS), triggering an automatic posting change on final putaway.',
  },
];

const INITIAL_CUSTOM_FLASHCARDS: CustomFlashcard[] = [
  {
    id: 'cfc-1',
    module: 'EWM',
    tCode: '/SCWM/LS10',
    title: 'Generate Storage Bins from Template',
    description: 'Mass-creates aisle-stack-level physical bin coordinates inside a Storage Type.',
    exampleFlow: '/SCWM/LS10 → Select Warehouse WH01 & Template → Create Bins',
    createdAt: 'Built-in starter',
    isCustom: true,
  },
];

const LearningContext = createContext<LearningContextValue | null>(null);

export function LearningProvider({ children }: { children: React.ReactNode }) {
  const [route, setRoute] = useState<PageRoute>('home');
  const [selectedModuleId, setSelectedModuleId] = useState<string>('MM');

  const [dailyChecklist, setDailyChecklist] = useState<ChecklistItem[]>(() => {
    try {
      const saved = localStorage.getItem(`${STORAGE_KEY}_daily`);
      return saved ? JSON.parse(saved) : INITIAL_DAILY_CHECKLIST;
    } catch {
      return INITIAL_DAILY_CHECKLIST;
    }
  });

  const [quickNotes, setQuickNotes] = useState<ChecklistItem[]>(() => {
    try {
      const saved = localStorage.getItem(`${STORAGE_KEY}_notes`);
      return saved ? JSON.parse(saved) : INITIAL_QUICK_NOTES;
    } catch {
      return INITIAL_QUICK_NOTES;
    }
  });

  const [studyNotes, setStudyNotes] = useState<StudyNote[]>(() => {
    try {
      const saved = localStorage.getItem(`${STORAGE_KEY}_studyNotes`);
      if (saved) {
        const parsed = JSON.parse(saved) as StudyNote[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          // Ensure newly seeded rich notes are merged once if user only had the initial 2 starter notes
          const hasVaultSeed = parsed.some((n) => n.id === 'sn-ewm-mon');
          if (!hasVaultSeed) {
            const existingIds = new Set(parsed.map((p) => p.id));
            return [...INITIAL_STUDY_NOTES.filter((s) => !existingIds.has(s.id)), ...parsed];
          }
          return parsed;
        }
      }
      return INITIAL_STUDY_NOTES;
    } catch {
      return INITIAL_STUDY_NOTES;
    }
  });

  const [resources, setResources] = useState<CuratedResource[]>(() => {
    try {
      const saved = localStorage.getItem(`${STORAGE_KEY}_resources`);
      return saved ? JSON.parse(saved) : INITIAL_RESOURCES;
    } catch {
      return INITIAL_RESOURCES;
    }
  });

  const [scheduleBlocks, setScheduleBlocks] = useState<ScheduleBlock[]>(() => {
    try {
      const saved = localStorage.getItem(`${STORAGE_KEY}_scheduleBlocks`);
      return saved ? JSON.parse(saved) : INITIAL_SCHEDULE_BLOCKS;
    } catch {
      return INITIAL_SCHEDULE_BLOCKS;
    }
  });

  const [userName, setUserName] = useState<string>(() => {
    try {
      return localStorage.getItem(`${STORAGE_KEY}_userName`) || 'Syed M.';
    } catch {
      return 'Syed M.';
    }
  });

  const [userEmail, setUserEmail] = useState<string>(() => {
    try {
      return localStorage.getItem(`${STORAGE_KEY}_userEmail`) || 'syed@learninghub.com';
    } catch {
      return 'syed@learninghub.com';
    }
  });

  const [isAuthPortalOpen, setIsAuthPortalOpen] = useState<boolean>(false);

  const [syllabusWeeks, setSyllabusWeeks] = useState(() => {
    try {
      const saved = localStorage.getItem(`${STORAGE_KEY}_syllabus`);
      return saved ? JSON.parse(saved) : SAP_LEARNING_SYLLABUS;
    } catch {
      return SAP_LEARNING_SYLLABUS;
    }
  });

  const [ewmLabs, setEwmLabs] = useState<EwmLabItem[]>(() => {
    try {
      const saved = localStorage.getItem(`${STORAGE_KEY}_ewmLabs`);
      return saved ? JSON.parse(saved) : INITIAL_EWM_LABS;
    } catch {
      return INITIAL_EWM_LABS;
    }
  });

  const [roadmapWeeks, setRoadmapWeeks] = useState<RoadmapWeek[]>(() => {
    try {
      const saved = localStorage.getItem(`${STORAGE_KEY}_roadmap`);
      return saved ? JSON.parse(saved) : ROADMAP_WEEKS;
    } catch {
      return ROADMAP_WEEKS;
    }
  });

  const [completedLessonIds, setCompletedLessonIds] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem(`${STORAGE_KEY}_lessons`);
      if (saved) return JSON.parse(saved);
    } catch {
      // fall through
    }
    const defaults: Record<string, boolean> = {};
    ALL_MODULES.forEach((m) =>
      m.units.forEach((u) =>
        u.lessons.forEach((l) => {
          if (l.status === 'completed') defaults[l.id] = true;
        })
      )
    );
    return defaults;
  });

  const [practiceScores, setPracticeScores] = useState<PracticeScoreRow[]>(() => {
    try {
      const saved = localStorage.getItem(`${STORAGE_KEY}_scores`);
      return saved ? JSON.parse(saved) : INITIAL_PRACTICE_SCORES;
    } catch {
      return INITIAL_PRACTICE_SCORES;
    }
  });

  const [masteredFlashcardIds, setMasteredFlashcardIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(`${STORAGE_KEY}_flashcards`);
      return saved ? JSON.parse(saved) : ['fc-1', 'fc-2', 'fc-5'];
    } catch {
      return ['fc-1', 'fc-2', 'fc-5'];
    }
  });

  const [customFlashcards, setCustomFlashcards] = useState<CustomFlashcard[]>(() => {
    try {
      const saved = localStorage.getItem(`${STORAGE_KEY}_customFlashcards`);
      return saved ? JSON.parse(saved) : INITIAL_CUSTOM_FLASHCARDS;
    } catch {
      return INITIAL_CUSTOM_FLASHCARDS;
    }
  });

  const [completedSandboxSteps, setCompletedSandboxSteps] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem(`${STORAGE_KEY}_sandboxSteps`);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [extraLoggedHours, setExtraLoggedHours] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(`${STORAGE_KEY}_extraHours`);
      return saved ? Number(saved) : 0;
    } catch {
      return 0;
    }
  });

  const [dailyGoalMinutes, setDailyGoalMinutesState] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(`${STORAGE_KEY}_dailyGoalMin`);
      return saved ? Math.max(15, Number(saved)) : 60;
    } catch {
      return 60;
    }
  });

  const [dailyFocusBucket, setDailyFocusBucket] = useState<DailyFocusBucket>(() => {
    const todayKey = getTodayKey();
    try {
      const saved = localStorage.getItem(`${STORAGE_KEY}_todayFocus`);
      if (saved) {
        const parsed = JSON.parse(saved) as DailyFocusBucket;
        if (parsed.dateKey === todayKey) return parsed;
      }
    } catch {
      // fall through
    }
    return { dateKey: todayKey, minutes: 35 };
  });

  const [focusSessions, setFocusSessions] = useState<FocusSessionLog[]>(() => {
    try {
      const saved = localStorage.getItem(`${STORAGE_KEY}_focusLog`);
      return saved
        ? JSON.parse(saved)
        : [
            {
              id: 'fs-init-1',
              mode: 'Pomodoro',
              durationMinutes: 35,
              moduleTag: 'EWM',
              completedAt: 'Earlier today',
            },
          ];
    } catch {
      return [];
    }
  });

  // Focus timer runtime state (persists across route navigation)
  const [timerMode, setTimerMode] = useState<TimerPresetMode>('pomodoro');
  const [timerDurationSeconds, setTimerDurationSeconds] = useState<number>(25 * 60);
  const [timerSecondsLeft, setTimerSecondsLeft] = useState<number>(25 * 60);
  const [timerRunning, setTimerRunning] = useState<boolean>(false);
  const [timerModuleTag, setTimerModuleTag] = useState<string>('EWM');

  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [activeLesson, setActiveLesson] = useState<ActiveLessonContext | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // LocalStorage sync effects
  useEffect(() => {
    try {
      localStorage.setItem(`${STORAGE_KEY}_daily`, JSON.stringify(dailyChecklist));
    } catch {}
  }, [dailyChecklist]);

  useEffect(() => {
    try {
      localStorage.setItem(`${STORAGE_KEY}_notes`, JSON.stringify(quickNotes));
    } catch {}
  }, [quickNotes]);

  useEffect(() => {
    try {
      localStorage.setItem(`${STORAGE_KEY}_studyNotes`, JSON.stringify(studyNotes));
    } catch {}
  }, [studyNotes]);

  useEffect(() => {
    try {
      localStorage.setItem(`${STORAGE_KEY}_resources`, JSON.stringify(resources));
    } catch {}
  }, [resources]);

  useEffect(() => {
    try {
      localStorage.setItem(`${STORAGE_KEY}_scheduleBlocks`, JSON.stringify(scheduleBlocks));
    } catch {}
  }, [scheduleBlocks]);

  useEffect(() => {
    try {
      localStorage.setItem(`${STORAGE_KEY}_userName`, userName);
      localStorage.setItem(`${STORAGE_KEY}_userEmail`, userEmail);
    } catch {}
  }, [userName, userEmail]);

  useEffect(() => {
    try {
      localStorage.setItem(`${STORAGE_KEY}_syllabus`, JSON.stringify(syllabusWeeks));
    } catch {}
  }, [syllabusWeeks]);

  useEffect(() => {
    try {
      localStorage.setItem(`${STORAGE_KEY}_ewmLabs`, JSON.stringify(ewmLabs));
    } catch {}
  }, [ewmLabs]);

  useEffect(() => {
    try {
      localStorage.setItem(`${STORAGE_KEY}_roadmap`, JSON.stringify(roadmapWeeks));
    } catch {}
  }, [roadmapWeeks]);

  useEffect(() => {
    try {
      localStorage.setItem(`${STORAGE_KEY}_lessons`, JSON.stringify(completedLessonIds));
    } catch {}
  }, [completedLessonIds]);

  useEffect(() => {
    try {
      localStorage.setItem(`${STORAGE_KEY}_scores`, JSON.stringify(practiceScores));
    } catch {}
  }, [practiceScores]);

  useEffect(() => {
    try {
      localStorage.setItem(`${STORAGE_KEY}_flashcards`, JSON.stringify(masteredFlashcardIds));
    } catch {}
  }, [masteredFlashcardIds]);

  useEffect(() => {
    try {
      localStorage.setItem(`${STORAGE_KEY}_customFlashcards`, JSON.stringify(customFlashcards));
    } catch {}
  }, [customFlashcards]);

  useEffect(() => {
    try {
      localStorage.setItem(`${STORAGE_KEY}_sandboxSteps`, JSON.stringify(completedSandboxSteps));
    } catch {}
  }, [completedSandboxSteps]);

  useEffect(() => {
    try {
      localStorage.setItem(`${STORAGE_KEY}_extraHours`, String(extraLoggedHours));
    } catch {}
  }, [extraLoggedHours]);

  useEffect(() => {
    try {
      localStorage.setItem(`${STORAGE_KEY}_dailyGoalMin`, String(dailyGoalMinutes));
    } catch {}
  }, [dailyGoalMinutes]);

  useEffect(() => {
    try {
      localStorage.setItem(`${STORAGE_KEY}_todayFocus`, JSON.stringify(dailyFocusBucket));
    } catch {}
  }, [dailyFocusBucket]);

  useEffect(() => {
    try {
      localStorage.setItem(`${STORAGE_KEY}_focusLog`, JSON.stringify(focusSessions));
    } catch {}
  }, [focusSessions]);

  const showToast = useCallback((text: string, tone: 'info' | 'success' | 'warning' = 'success') => {
    const id = Date.now() + Math.floor(Math.random() * 1000);
    setToasts((prev) => [...prev, { id, text, tone }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 2800);
  }, []);

  // Global Cmd+K / Ctrl+K shortcut for Command Search Modal
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen((open) => !open);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const recordCompletedStudyMinutes = useCallback(
    (minutes: number, mode: TimerPresetMode, moduleTag: string) => {
      if (mode === 'break') {
        showToast('Break complete! Ready for your next focus sprint.', 'info');
        return;
      }
      const roundedMins = Math.max(1, Math.round(minutes));
      const todayKey = getTodayKey();
      setDailyFocusBucket((prev) => ({
        dateKey: todayKey,
        minutes: (prev.dateKey === todayKey ? prev.minutes : 0) + roundedMins,
      }));
      const hrs = Number((roundedMins / 60).toFixed(2));
      setExtraLoggedHours((prev) => Number((prev + hrs).toFixed(2)));
      const modeLabel: FocusSessionLog['mode'] =
        mode === 'deep' ? 'Deep Work' : mode === 'custom' ? 'Custom' : 'Pomodoro';
      setFocusSessions((prev) => [
        {
          id: `fs-${Date.now()}`,
          mode: modeLabel,
          durationMinutes: roundedMins,
          moduleTag,
          completedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
        ...prev.slice(0, 19),
      ]);
      showToast(`Logged +${roundedMins} min (${moduleTag}) to today's goal!`, 'success');
    },
    [showToast]
  );

  // Use ref so timer tick completion doesn't trigger stale closure issues
  const timerMetaRef = useRef({ timerMode, timerDurationSeconds, timerModuleTag });
  timerMetaRef.current = { timerMode, timerDurationSeconds, timerModuleTag };

  useEffect(() => {
    if (!timerRunning) return;
    const interval = window.setInterval(() => {
      setTimerSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(interval);
          setTimerRunning(false);
          const { timerMode: mode, timerDurationSeconds: dur, timerModuleTag: tag } =
            timerMetaRef.current;
          setTimeout(() => {
            recordCompletedStudyMinutes(dur / 60, mode, tag);
          }, 0);
          return dur;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [timerRunning, recordCompletedStudyMinutes]);

  const selectTimerPreset = useCallback((mode: TimerPresetMode, customMinutes?: number) => {
    setTimerRunning(false);
    setTimerMode(mode);
    const mins =
      mode === 'pomodoro'
        ? 25
        : mode === 'deep'
          ? 50
          : mode === 'break'
            ? 5
            : Math.max(1, Math.min(180, customMinutes || 30));
    const secs = mins * 60;
    setTimerDurationSeconds(secs);
    setTimerSecondsLeft(secs);
  }, []);

  const startTimer = useCallback(() => setTimerRunning(true), []);
  const pauseTimer = useCallback(() => setTimerRunning(false), []);
  const resetTimer = useCallback(() => {
    setTimerRunning(false);
    setTimerSecondsLeft(timerDurationSeconds);
  }, [timerDurationSeconds]);

  const completeTimerEarly = useCallback(() => {
    const elapsedSeconds = Math.max(60, timerDurationSeconds - timerSecondsLeft);
    const elapsedMinutes = Math.max(1, Math.round(elapsedSeconds / 60));
    setTimerRunning(false);
    setTimerSecondsLeft(timerDurationSeconds);
    recordCompletedStudyMinutes(elapsedMinutes, timerMode, timerModuleTag);
  }, [timerDurationSeconds, timerSecondsLeft, timerMode, timerModuleTag, recordCompletedStudyMinutes]);

  const setDailyGoalMinutes = useCallback(
    (minutes: number) => {
      const clamped = Math.max(15, Math.min(360, Math.round(minutes)));
      setDailyGoalMinutesState(clamped);
      showToast(`Daily study goal updated to ${clamped} mins`, 'success');
    },
    [showToast]
  );

  const copyToClipboard = useCallback(
    (text: string, label?: string) => {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(text).catch(() => {});
      }
      showToast(`Copied ${label || text} to clipboard`, 'success');
    },
    [showToast]
  );

  const navigate = useCallback((next: PageRoute, moduleId?: string) => {
    if (moduleId) {
      setSelectedModuleId(moduleId);
    }
    setRoute(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const getModuleById = useCallback((id: string) => {
    return ALL_MODULES.find((m) => m.id === id) || ALL_MODULES[2];
  }, []);

  const toggleDailyChecklistItem = useCallback((id: string) => {
    setDailyChecklist((prev) =>
      prev.map((item) => (item.id === id ? { ...item, done: !item.done } : item))
    );
  }, []);

  const toggleQuickNote = useCallback((id: string) => {
    setQuickNotes((prev) =>
      prev.map((item) => (item.id === id ? { ...item, done: !item.done } : item))
    );
  }, []);

  const addQuickNote = useCallback((text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setQuickNotes((prev) => [...prev, { id: `qn-${Date.now()}`, text: trimmed, done: false }]);
  }, []);

  const addStudyNote = useCallback(
    (note: Omit<StudyNote, 'id' | 'updatedAt'>) => {
      const trimmedTitle = note.title.trim();
      const trimmedContent = note.content.trim();
      if (!trimmedTitle || !trimmedContent) return;
      const newNote: StudyNote = {
        ...note,
        id: `sn-${Date.now()}`,
        title: trimmedTitle,
        module: note.module,
        category: note.category || (note.module === 'EWM' ? 'SAP EWM' : note.module === 'MM' ? 'SAP MM' : 'General'),
        tCodes: note.tCodes.trim(),
        content: trimmedContent,
        revisions: 1,
        updatedAt: new Date().toLocaleDateString([], { month: 'short', day: 'numeric' }),
      };
      setStudyNotes((prev) => [newNote, ...prev]);
      showToast(`Saved note "${trimmedTitle}"`, 'success');
    },
    [showToast]
  );

  const updateStudyNote = useCallback(
    (id: string, patch: Partial<Omit<StudyNote, 'id'>>) => {
      setStudyNotes((prev) =>
        prev.map((n) =>
          n.id === id
            ? {
                ...n,
                ...patch,
                revisions: (n.revisions || 1) + 1,
                updatedAt: 'Just now',
              }
            : n
        )
      );
      showToast('Updated study note', 'success');
    },
    [showToast]
  );

  const deleteStudyNote = useCallback(
    (id: string) => {
      setStudyNotes((prev) => prev.filter((n) => n.id !== id));
      showToast('Deleted study note', 'info');
    },
    [showToast]
  );

  const togglePinStudyNote = useCallback(
    (id: string) => {
      setStudyNotes((prev) =>
        prev.map((n) => (n.id === id ? { ...n, pinned: !n.pinned } : n))
      );
    },
    []
  );

  const toggleBookmarkStudyNote = useCallback(
    (id: string) => {
      setStudyNotes((prev) =>
        prev.map((n) => (n.id === id ? { ...n, bookmarked: !n.bookmarked } : n))
      );
    },
    []
  );

  const toggleNoteChecklistItem = useCallback((noteId: string, checklistId: string) => {
    setStudyNotes((prev) =>
      prev.map((n) => {
        if (n.id !== noteId || !n.checklist) return n;
        return {
          ...n,
          checklist: n.checklist.map((item) =>
            item.id === checklistId ? { ...item, done: !item.done } : item
          ),
        };
      })
    );
  }, []);

  const exportNotesVaultJson = useCallback(() => {
    const payload = {
      app: 'learning-hub-for-syed-notes-vault',
      exportedAt: new Date().toISOString(),
      totalNotes: studyNotes.length,
      notes: studyNotes,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `syed-study-notes-vault-${getTodayKey()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast(`Exported ${studyNotes.length} notes from Vault`, 'success');
  }, [studyNotes, showToast]);

  const toggleResourceBookmark = useCallback(
    (id: string) => {
      setResources((prev) =>
        prev.map((r) => (r.id === id ? { ...r, bookmarked: !r.bookmarked } : r))
      );
    },
    []
  );

  const addCustomResource = useCallback(
    (resource: Omit<CuratedResource, 'id' | 'bookmarked' | 'isCustom'>) => {
      const created: CuratedResource = {
        ...resource,
        id: `res-custom-${Date.now()}`,
        bookmarked: true,
        isCustom: true,
      };
      setResources((prev) => [created, ...prev]);
      showToast(`Added resource "${resource.title}"`, 'success');
    },
    [showToast]
  );

  const deleteCustomResource = useCallback(
    (id: string) => {
      setResources((prev) => prev.filter((r) => r.id !== id));
      showToast('Removed custom resource', 'info');
    },
    [showToast]
  );

  const exportResourcesJson = useCallback(() => {
    const payload = {
      app: 'learning-hub-for-syed-resources',
      exportedAt: new Date().toISOString(),
      bookmarkedCount: resources.filter((r) => r.bookmarked).length,
      resources,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `syed-curated-resources-${getTodayKey()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast('Exported curated resources JSON pack', 'success');
  }, [resources, showToast]);

  const toggleScheduleBlock = useCallback((id: string) => {
    setScheduleBlocks((prev) =>
      prev.map((b) => (b.id === id ? { ...b, done: !b.done } : b))
    );
  }, []);

  const toggleDualSubSlot = useCallback((blockId: string, slot: 'A' | 'B') => {
    setScheduleBlocks((prev) =>
      prev.map((b) => {
        if (b.id !== blockId) return b;
        if (slot === 'A' && b.subSlotA) {
          return { ...b, subSlotA: { ...b.subSlotA, done: !b.subSlotA.done } };
        }
        if (slot === 'B' && b.subSlotB) {
          return { ...b, subSlotB: { ...b.subSlotB, done: !b.subSlotB.done } };
        }
        return b;
      })
    );
  }, []);

  const addScheduleBlock = useCallback(
    (block: {
      track: ScheduleTrack;
      timeRange: string;
      durationMins: number;
      title: string;
      description: string;
      tagLabel: string;
    }) => {
      const created: ScheduleBlock = {
        id: `sb-custom-${Date.now()}`,
        timeRange: block.timeRange,
        durationMins: block.durationMins,
        title: block.title.trim(),
        description: block.description.trim() || 'Focused learning block',
        track: block.track,
        tagLabel: block.tagLabel,
        done: false,
        isCustom: true,
      };
      setScheduleBlocks((prev) => [...prev, created]);
      showToast(`Added "${created.title}" to today's timetable`, 'success');
    },
    [showToast]
  );

  const deleteScheduleBlock = useCallback(
    (id: string) => {
      setScheduleBlocks((prev) => prev.filter((b) => b.id !== id));
      showToast('Removed custom timetable block', 'info');
    },
    [showToast]
  );

  const updateDualSubSlots = useCallback(
    (blockId: string, subSlotADesc: string, subSlotBDesc: string) => {
      setScheduleBlocks((prev) =>
        prev.map((b) => {
          if (b.id !== blockId) return b;
          return {
            ...b,
            subSlotA: b.subSlotA ? { ...b.subSlotA, description: subSlotADesc } : b.subSlotA,
            subSlotB: b.subSlotB ? { ...b.subSlotB, description: subSlotBDesc } : b.subSlotB,
          };
        })
      );
      showToast('Updated 7–10 PM Dual Tech sub-slots', 'success');
    },
    [showToast]
  );

  const openAuthPortal = useCallback(() => setIsAuthPortalOpen(true), []);
  const closeAuthPortal = useCallback(() => setIsAuthPortalOpen(false), []);
  const signInUser = useCallback(
    (name: string, email: string) => {
      const cleanedName = name.trim() || 'Syed M.';
      const cleanedEmail = email.trim() || 'syed@learninghub.com';
      setUserName(cleanedName);
      setUserEmail(cleanedEmail);
      setIsAuthPortalOpen(false);
      showToast(`Signed in as ${cleanedName}`, 'success');
    },
    [showToast]
  );

  const toggleSyllabusItem = useCallback((itemId: string) => {
    setSyllabusWeeks((prev: typeof SAP_LEARNING_SYLLABUS) =>
      prev.map((wk) => ({
        ...wk,
        items: wk.items.map((it) => (it.id === itemId ? { ...it, done: !it.done } : it)),
      }))
    );
  }, []);

  const toggleEwmLab = useCallback((id: string) => {
    setEwmLabs((prev) =>
      prev.map((lab) => {
        if (lab.id !== id) return lab;
        const nextCompleted = !lab.completed;
        return {
          ...lab,
          completed: nextCompleted,
          statusLabel: nextCompleted ? 'Completed' : 'In Progress',
        };
      })
    );
  }, []);

  const toggleRoadmapTask = useCallback((weekNumber: number, taskId: string) => {
    setRoadmapWeeks((prev) =>
      prev.map((wk) => {
        if (wk.weekNumber !== weekNumber) return wk;
        const updatedTasks = wk.tasks.map((t) => {
          if (t.id !== taskId) return t;
          const nextStatus: 'completed' | 'active' | 'pending' =
            t.status === 'completed' ? 'active' : 'completed';
          return { ...t, status: nextStatus };
        });
        return { ...wk, tasks: updatedTasks };
      })
    );
  }, []);

  const toggleLessonComplete = useCallback(
    (lessonId: string) => {
      setCompletedLessonIds((prev) => {
        const nextVal = !prev[lessonId];
        showToast(nextVal ? 'Lesson marked as completed' : 'Lesson marked in progress', 'success');
        return { ...prev, [lessonId]: nextVal };
      });
    },
    [showToast]
  );

  const addPracticeScore = useCallback((row: Omit<PracticeScoreRow, 'id'>) => {
    setPracticeScores((prev) => [{ ...row, id: `ps-${Date.now()}` }, ...prev]);
  }, []);

  const toggleMasteredFlashcard = useCallback((id: string) => {
    setMasteredFlashcardIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }, []);

  const addCustomFlashcard = useCallback(
    (card: Omit<CustomFlashcard, 'id' | 'createdAt' | 'isCustom'>) => {
      const tCode = card.tCode.trim().toUpperCase();
      const title = card.title.trim();
      const description = card.description.trim();
      if (!tCode || !title) return;
      const created: CustomFlashcard = {
        id: `cfc-${Date.now()}`,
        module: card.module,
        tCode,
        title,
        description: description || 'Custom personal T-Code flashcard',
        exampleFlow: card.exampleFlow.trim() || `${tCode} → Execute`,
        createdAt: new Date().toLocaleDateString([], { month: 'short', day: 'numeric' }),
        isCustom: true,
      };
      setCustomFlashcards((prev) => [created, ...prev]);
      showToast(`Added custom flashcard ${tCode}`, 'success');
    },
    [showToast]
  );

  const updateCustomFlashcard = useCallback(
    (id: string, patch: Partial<Omit<CustomFlashcard, 'id' | 'isCustom'>>) => {
      setCustomFlashcards((prev) =>
        prev.map((fc) => (fc.id === id ? { ...fc, ...patch } : fc))
      );
      showToast('Updated custom flashcard', 'success');
    },
    [showToast]
  );

  const deleteCustomFlashcard = useCallback(
    (id: string) => {
      setCustomFlashcards((prev) => prev.filter((fc) => fc.id !== id));
      setMasteredFlashcardIds((prev) => prev.filter((fid) => fid !== id));
      showToast('Deleted custom flashcard', 'info');
    },
    [showToast]
  );

  const markSandboxStepDone = useCallback((stepId: string, done = true) => {
    setCompletedSandboxSteps((prev) => ({ ...prev, [stepId]: done }));
  }, []);

  const logStudyHours = useCallback(
    (hours: number, note?: string) => {
      const todayKey = getTodayKey();
      const addedMins = Math.round(hours * 60);
      setExtraLoggedHours((prev) => Number((prev + hours).toFixed(2)));
      setDailyFocusBucket((prev) => ({
        dateKey: todayKey,
        minutes: (prev.dateKey === todayKey ? prev.minutes : 0) + addedMins,
      }));
      showToast(`Logged +${hours} hrs${note ? ` (${note})` : ''}`, 'success');
    },
    [showToast]
  );

  const exportBackupSnapshot = useCallback(() => {
    const payload: BackupSnapshotPayload = {
      app: 'learning-hub-for-syed',
      version: 1,
      exportedAt: new Date().toISOString(),
      data: {
        dailyChecklist,
        quickNotes,
        syllabusWeeks,
        ewmLabs,
        roadmapWeeks,
        completedLessonIds,
        practiceScores,
        masteredFlashcardIds,
        extraLoggedHours,
        customFlashcards,
        studyNotes,
        dailyGoalMinutes,
        dailyFocusBucket,
        focusSessions,
        completedSandboxSteps,
        resources,
        scheduleBlocks,
      },
    };
    const json = JSON.stringify(payload, null, 2);
    const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `syed-learning-hub-backup-${getTodayKey()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast('Exported full JSON study backup', 'success');
  }, [
    dailyChecklist,
    quickNotes,
    syllabusWeeks,
    ewmLabs,
    roadmapWeeks,
    completedLessonIds,
    practiceScores,
    masteredFlashcardIds,
    extraLoggedHours,
    customFlashcards,
    studyNotes,
    dailyGoalMinutes,
    dailyFocusBucket,
    focusSessions,
    completedSandboxSteps,
    resources,
    scheduleBlocks,
    showToast,
  ]);

  const importBackupSnapshot = useCallback(
    (rawJson: string): boolean => {
      try {
        const parsed = JSON.parse(rawJson) as Partial<BackupSnapshotPayload>;
        if (
          !parsed ||
          parsed.app !== 'learning-hub-for-syed' ||
          parsed.version !== 1 ||
          !parsed.data ||
          typeof parsed.data !== 'object'
        ) {
          showToast('Invalid backup file format. Expected Learning Hub for Syed JSON.', 'warning');
          return false;
        }
        const d = parsed.data;
        if (
          !Array.isArray(d.dailyChecklist) ||
          !Array.isArray(d.roadmapWeeks) ||
          !Array.isArray(d.ewmLabs) ||
          typeof d.completedLessonIds !== 'object'
        ) {
          showToast('Backup file is missing required curriculum fields.', 'warning');
          return false;
        }

        setDailyChecklist(d.dailyChecklist);
        if (Array.isArray(d.quickNotes)) setQuickNotes(d.quickNotes);
        if (Array.isArray(d.syllabusWeeks)) setSyllabusWeeks(d.syllabusWeeks);
        setEwmLabs(d.ewmLabs);
        setRoadmapWeeks(d.roadmapWeeks);
        setCompletedLessonIds(d.completedLessonIds);
        if (Array.isArray(d.practiceScores)) setPracticeScores(d.practiceScores);
        if (Array.isArray(d.masteredFlashcardIds)) setMasteredFlashcardIds(d.masteredFlashcardIds);
        if (typeof d.extraLoggedHours === 'number') setExtraLoggedHours(d.extraLoggedHours);
        if (Array.isArray(d.customFlashcards)) setCustomFlashcards(d.customFlashcards);
        if (Array.isArray(d.studyNotes)) setStudyNotes(d.studyNotes);
        if (typeof d.dailyGoalMinutes === 'number') {
          setDailyGoalMinutesState(Math.max(15, d.dailyGoalMinutes));
        }
        if (d.dailyFocusBucket && typeof d.dailyFocusBucket.minutes === 'number') {
          setDailyFocusBucket({
            dateKey: d.dailyFocusBucket.dateKey || getTodayKey(),
            minutes: d.dailyFocusBucket.minutes,
          });
        }
        if (Array.isArray(d.focusSessions)) setFocusSessions(d.focusSessions);
        if (d.completedSandboxSteps && typeof d.completedSandboxSteps === 'object') {
          setCompletedSandboxSteps(d.completedSandboxSteps);
        }
        if (Array.isArray(d.resources)) setResources(d.resources);
        if (Array.isArray(d.scheduleBlocks)) setScheduleBlocks(d.scheduleBlocks);

        showToast('Backup restored successfully across all modules!', 'success');
        return true;
      } catch {
        showToast('Could not parse JSON backup file.', 'warning');
        return false;
      }
    },
    [showToast]
  );

  const openSearchModal = useCallback(() => setIsSearchOpen(true), []);
  const closeSearchModal = useCallback(() => setIsSearchOpen(false), []);

  const openLessonModal = useCallback(
    (lesson: LessonItem, moduleCode: string, moduleName: string) => {
      setActiveLesson({ lesson, moduleCode, moduleName });
    },
    []
  );

  const closeLessonModal = useCallback(() => {
    setActiveLesson(null);
  }, []);

  const todayFocusMinutes =
    dailyFocusBucket.dateKey === getTodayKey() ? dailyFocusBucket.minutes : 0;

  return (
    <LearningContext.Provider
      value={{
        route,
        navigate,
        selectedModuleId,
        setSelectedModuleId,
        modules: ALL_MODULES,
        getModuleById,
        dailyChecklist,
        toggleDailyChecklistItem,
        quickNotes,
        toggleQuickNote,
        addQuickNote,
        studyNotes,
        addStudyNote,
        updateStudyNote,
        deleteStudyNote,
        togglePinStudyNote,
        toggleBookmarkStudyNote,
        toggleNoteChecklistItem,
        exportNotesVaultJson,
        resources,
        toggleResourceBookmark,
        addCustomResource,
        deleteCustomResource,
        exportResourcesJson,
        scheduleBlocks,
        toggleScheduleBlock,
        toggleDualSubSlot,
        addScheduleBlock,
        deleteScheduleBlock,
        updateDualSubSlots,
        userName,
        userEmail,
        isAuthPortalOpen,
        openAuthPortal,
        closeAuthPortal,
        signInUser,
        syllabusWeeks,
        toggleSyllabusItem,
        ewmLabs,
        toggleEwmLab,
        roadmapWeeks,
        toggleRoadmapTask,
        completedLessonIds,
        toggleLessonComplete,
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
        extraLoggedHours,
        logStudyHours,
        dailyGoalMinutes,
        setDailyGoalMinutes,
        todayFocusMinutes,
        focusSessions,
        timerMode,
        timerDurationSeconds,
        timerSecondsLeft,
        timerRunning,
        timerModuleTag,
        setTimerModuleTag,
        selectTimerPreset,
        startTimer,
        pauseTimer,
        resetTimer,
        completeTimerEarly,
        isSearchOpen,
        openSearchModal,
        closeSearchModal,
        exportBackupSnapshot,
        importBackupSnapshot,
        activeLesson,
        openLessonModal,
        closeLessonModal,
        toasts,
        showToast,
        copyToClipboard,
      }}
    >
      {children}
    </LearningContext.Provider>
  );
}

export function useLearning() {
  const ctx = useContext(LearningContext);
  if (!ctx) throw new Error('useLearning must be used inside LearningProvider');
  return ctx;
}
