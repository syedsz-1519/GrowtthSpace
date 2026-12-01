export type PageRoute =
  | 'home'
  | 'roadmap'
  | 'sap-learning'
  | 'sap-ewm'
  | 'all-modules'
  | 'module-detail'
  | 'practice'
  | 'notes'
  | 'resources'
  | 'schedule'
  | 'progress';

export interface LessonItem {
  id: string;
  title: string;
  tCodes: string;
  duration: string;
  status: 'completed' | 'in_progress' | 'upcoming' | 'locked';
  pausedAt?: string;
  summary: string;
  keyPoints: string[];
  workflowSteps: string[];
  moduleCode?: string;
}

export interface ModuleUnit {
  id: string;
  title: string;
  description: string;
  iconName: string;
  lessons: LessonItem[];
}

export interface SapModule {
  id: string;
  code: string;
  name: string;
  fullName: string;
  category: 'Finance' | 'Logistics' | 'Warehouse' | 'Cross-Functional';
  description: string;
  overview: string;
  progress: number;
  lessonsCount: number;
  completedLessons: number;
  estimatedHours: number;
  hoursLogged: number;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  isCoreFocus?: boolean;
  iconName: string;
  quickTcodes: { code: string; label: string; detail: string }[];
  notesAndCheatsheets: { title: string; tag: string; summary: string; formulaOrPath: string }[];
  practiceLabs: { id: string; title: string; path: string; duration: string; objective: string }[];
  units: ModuleUnit[];
}

export interface ChecklistItem {
  id: string;
  text: string;
  done: boolean;
}

export interface RoadmapTask {
  id: string;
  day: string;
  title: string;
  subtitle: string;
  hours: string;
  status: 'completed' | 'active' | 'pending';
  tCode?: string;
}

export interface RoadmapWeek {
  weekNumber: number;
  month: 1 | 2 | 3;
  title: string;
  subtitle: string;
  dateRange: string;
  moduleFocus: string;
  status: 'completed' | 'active' | 'upcoming';
  hoursLogged: number;
  hoursTarget: number;
  badgeText: string;
  tCodeBadge?: string;
  tasks: RoadmapTask[];
}

export interface EwmLabItem {
  id: string;
  title: string;
  path: string;
  completed: boolean;
  statusLabel: 'Completed' | 'In Progress' | 'Pending';
}

export interface QuizQuestion {
  id: string;
  topic: string;
  question: string;
  options: { value: string; label: string; subtitle: string }[];
  correctValue: string;
  explanation: string;
}

export interface FlashcardItem {
  id: string;
  module: 'EWM' | 'MM' | 'FI' | 'SD' | 'Basis';
  tCode: string;
  title: string;
  description: string;
  exampleFlow: string;
}

export interface SandboxStep {
  id: string;
  stepNumber: number;
  tCode: string;
  title: string;
  screenZone: string;
  instruction: string;
  expectedResult: string;
  commandPrompt: string;
}

export interface InterviewQA {
  id: string;
  category: 'SAP EWM' | 'SAP MM' | 'FI-MM Integration';
  question: string;
  answer: string;
  keyTerms: string[];
}

export interface PracticeScoreRow {
  id: string;
  title: string;
  mode: 'Scenario Quizzes' | 'T-Code Flashcards' | 'Sandbox Labs' | 'Interview Prep';
  date: string;
  score: string;
  status: 'Success' | 'Warning' | 'Needs Review';
}

export const IMAGES = {
  ewmWarehouseHero: '/src/assets/images/ewm_warehouse_hero_1796070708808.jpg',
  ewmInboundDock: '/src/assets/images/ewm_inbound_dock_1796070709333.jpg',
  ewmOutboundStaging: '/src/assets/images/ewm_outbound_staging_1796070709713.jpg',
  ewmHighDensityBins: '/src/assets/images/ewm_high_density_bins_1796070710337.jpg',
  sapArchitectureDiagram: '/src/assets/images/sap_architecture_diagram_1796070710253.jpg',
};

export const INITIAL_DAILY_CHECKLIST: ChecklistItem[] = [
  { id: 'dc-1', text: 'Review SAP Fiori Launchpad tiles & personalization', done: true },
  { id: 'dc-2', text: 'Complete Lesson 14: Company Code & Plant mapping', done: false },
  { id: 'dc-3', text: 'Practice 15 T-Code flashcards (MM03, ME21N, VA01)', done: false },
  { id: 'dc-4', text: 'Log 30-minute study summary notes', done: false },
];

export const INITIAL_QUICK_NOTES: ChecklistItem[] = [
  { id: 'qn-1', text: 'Review Client 100 vs 200 setup in sandbox', done: true },
  { id: 'qn-2', text: 'Practice extending Material Master to Plant 1000', done: false },
  { id: 'qn-3', text: 'Compare XK01 legacy vs BP role FLVN00', done: false },
];

export const INITIAL_EWM_LABS: EwmLabItem[] = [
  {
    id: 'ewm-lab-1',
    title: 'Configure Storage Type 0010 & Storage Bins',
    path: 'SPRO → SCM EWM → Master Data → /SCWM/LS01',
    completed: true,
    statusLabel: 'Completed',
  },
  {
    id: 'ewm-lab-2',
    title: 'Execute Putaway Task in /SCWM/PRDI',
    path: 'Post Goods Receipt, create Warehouse Task, and confirm to High Rack',
    completed: true,
    statusLabel: 'Completed',
  },
  {
    id: 'ewm-lab-3',
    title: 'Monitor Warehouse Orders in /SCWM/MON',
    path: 'Inspect Open WOs, Bin Stock, and Resource Queue assignments',
    completed: true,
    statusLabel: 'Completed',
  },
  {
    id: 'ewm-lab-4',
    title: 'Create Wave Template & Release Picking',
    path: 'Group 3 Outbound Delivery Orders in /SCWM/WAVE and release WTs',
    completed: false,
    statusLabel: 'In Progress',
  },
  {
    id: 'ewm-lab-5',
    title: 'Test RFUI Putaway & Picking in /SCWM/RFUI',
    path: 'Log on as Resource SYED-RF1 and execute system-guided queue tasks',
    completed: false,
    statusLabel: 'Pending',
  },
];

export const SAP_LEARNING_CARDS = [
  {
    id: 'sl-1',
    category: 'month-1',
    level: 'Beginner',
    duration: '45 min',
    status: 'Completed',
    progress: 100,
    title: 'SAP S/4HANA Architecture & Client Concept',
    description:
      'Understand the 3-tier client-server architecture, HANA in-memory database, and how clients separate data.',
    image: IMAGES.sapArchitectureDiagram,
    tCodes: 'SM04, SCC4, SPRO',
  },
  {
    id: 'sl-2',
    category: 'month-1',
    level: 'Intermediate',
    duration: '55 min',
    status: 'In Progress • 70%',
    progress: 70,
    title: 'Enterprise Organizational Structures',
    description:
      'Map Company Codes, Plants, Storage Locations, and Purchasing Organizations in S/4HANA.',
    image: IMAGES.ewmWarehouseHero,
    tCodes: 'OX15, OX02, OX10, OX08',
  },
  {
    id: 'sl-3',
    category: 'month-2',
    level: 'Intermediate',
    duration: '60 min',
    status: 'In Progress • 35%',
    progress: 35,
    title: 'Master Data: Material (MM01) & Business Partner (BP)',
    description:
      'Create and maintain material master views (Basic, Purchasing, MRP, Warehouse) and unified Business Partners.',
    iconName: 'inventory_2',
    tCodes: 'MM01, MM03, BP',
  },
  {
    id: 'sl-4',
    category: 'gui-fiori',
    level: 'Beginner',
    duration: '40 min',
    status: 'Completed',
    progress: 100,
    title: 'SAP GUI vs. Fiori Launchpad Navigation',
    description:
      'Master transaction codes (/n, /o), favorites, and role-based SAP Fiori tiles for daily operations.',
    iconName: 'dashboard_customize',
    tCodes: '/n, /o, /UI2/FLP',
  },
  {
    id: 'sl-5',
    category: 'month-2',
    level: 'Intermediate',
    duration: '65 min',
    status: 'Not Started',
    progress: 0,
    title: 'Procure-to-Pay (P2P) & Order-to-Cash (O2C)',
    description:
      'Trace end-to-end logistics flows from Purchase Requisition and Goods Receipt to Sales Order and Delivery.',
    iconName: 'sync_alt',
    tCodes: 'ME51N, ME21N, MIGO, VA01',
  },
  {
    id: 'sl-6',
    category: 'gui-fiori',
    level: 'Beginner',
    duration: '35 min',
    status: 'Not Started',
    progress: 0,
    title: 'Fiori Apps Library & Role Authorizations',
    description:
      'Search technical catalogs, business roles, and OData services in the official SAP Fiori Apps Library.',
    iconName: 'apps',
    tCodes: 'PFCG, SU01, /IWFND/MAINT_SERVICE',
  },
];

export const SAP_LEARNING_SYLLABUS = [
  {
    week: 'W1',
    title: 'Week 1: SAP Architecture & System Landscape',
    meta: 'Completed',
    items: [
      { id: 'syl-1', text: '1.1 ERP Evolution: R/3 to S/4HANA', done: true },
      { id: 'syl-2', text: '1.2 Three-Tier Architecture & Work Processes', done: true },
      { id: 'syl-3', text: '1.3 DEV, QAS, PRD Landscape & Transport Requests', done: true },
      { id: 'syl-4', text: '1.4 HANA Columnar Storage & Universal Journal (ACDOCA)', done: true },
    ],
  },
  {
    week: 'W2',
    title: 'Week 2: Organizational Structures',
    meta: 'Active Week',
    items: [
      { id: 'syl-5', text: '2.1 Client, Company Code & Controlling Area', done: true },
      { id: 'syl-6', text: '2.2 Plant & Storage Location Assignments', done: true },
      { id: 'syl-7', text: '2.3 Purchasing Organization & Sales Area', done: false },
      { id: 'syl-8', text: '2.4 Warehouse Number Mapping to Plant & SLoc', done: false },
    ],
  },
  {
    week: 'W3',
    title: 'Week 3: Master Data (MM01 / BP)',
    meta: 'Current Focus',
    items: [
      { id: 'syl-9', text: '3.1 Material Types (ROH, HALB, FERT) & Industry Sectors', done: true },
      { id: 'syl-10', text: '3.2 Creating Materials with MM01 & Extending Views', done: false },
      { id: 'syl-11', text: '3.3 Business Partner (BP) Roles for Vendor & Customer', done: false },
    ],
  },
  {
    week: 'W4',
    title: 'Week 4: Navigation & T-Codes',
    meta: 'Upcoming',
    items: [
      { id: 'syl-12', text: '4.1 Command Field Shortcuts (/n, /o, /nend)', done: false },
      { id: 'syl-13', text: '4.2 Fiori Launchpad Spaces, Pages & Personalization', done: false },
    ],
  },
];

export const ALL_MODULES: SapModule[] = [
  {
    id: 'FI',
    code: 'FI',
    name: 'Financial Accounting',
    fullName: 'SAP FI — Financial Accounting',
    category: 'Finance',
    description: 'General Ledger, Accounts Payable, Accounts Receivable, and Asset Accounting fundamentals.',
    overview:
      'Build rock-solid SAP S/4HANA Finance fluency covering Universal Journal (ACDOCA), Chart of Accounts, Accounts Payable/Receivable integration with Logistics, and Automatic Account Determination (OBYC).',
    progress: 50,
    lessonsCount: 12,
    completedLessons: 6,
    estimatedHours: 20,
    hoursLogged: 12.0,
    level: 'Intermediate',
    iconName: 'account_balance',
    quickTcodes: [
      { code: 'FB50', label: 'Enter G/L Account Document', detail: 'Post manual journal entries to General Ledger' },
      { code: 'FBL3N', label: 'G/L Account Line Items', detail: 'Display open and cleared G/L line items' },
      { code: 'OBYC', label: 'MM-FI Account Determination', detail: 'Configure BSX, WRX, and PRD posting keys' },
      { code: 'FS00', label: 'G/L Account Master Record', detail: 'Maintain Chart of Accounts & Company Code segments' },
    ],
    notesAndCheatsheets: [
      {
        title: 'Universal Journal Table (ACDOCA)',
        tag: 'S/4HANA Core',
        summary: 'Combines FI, CO, Asset Accounting, and Material Ledger line items into one single source of truth.',
        formulaOrPath: 'SE16N → ACDOCA → RBUKRS / BELNR / GJAHR',
      },
      {
        title: 'GR/IR Clearing Account Logic',
        tag: 'MM-FI Integration',
        summary: 'MIGO posts Dr Inventory (BSX) / Cr GR-IR (WRX). MIRO reverses WRX and credits Vendor.',
        formulaOrPath: 'OBYC → Transaction Keys BSX + WRX + PRD',
      },
    ],
    practiceLabs: [
      { id: 'fi-lab-1', title: 'Post & Reverse a G/L Journal Entry', path: 'FB50 → FB08', duration: '25 mins', objective: 'Create balanced debit/credit entries and inspect ACDOCA.' },
      { id: 'fi-lab-2', title: 'Trace MIGO to FI Accounting Document', path: 'MIGO → MB03 → FB03', duration: '35 mins', objective: 'Verify BSX and WRX automatic postings on Goods Receipt.' },
    ],
    units: [
      {
        id: 'fi-u1',
        title: 'Unit 1: General Ledger & Universal Journal',
        description: 'Company code fiscal year variants, chart of accounts, and ACDOCA structure.',
        iconName: 'account_balance',
        lessons: [
          {
            id: 'fi-1-1',
            title: 'Lesson 1.1: Chart of Accounts & G/L Master (FS00)',
            tCodes: 'OB13 / FS00',
            duration: '45 mins',
            status: 'completed',
            summary: 'Configure Operating Chart of Accounts and assign G/L accounts to Company Codes.',
            keyPoints: ['Operating vs Group Chart of Accounts', 'Balance Sheet vs P&L account types', 'Field status groups'],
            workflowSteps: ['OB13 Define CoA', 'OB62 Assign to Company Code', 'FS00 Create Account'],
          },
          {
            id: 'fi-1-2',
            title: 'Lesson 1.2: FI-MM Automatic Account Determination (OBYC)',
            tCodes: 'OBYC / OMWB',
            duration: '55 mins',
            status: 'in_progress',
            pausedAt: '18:30',
            summary: 'Master valuation classes, transaction keys BSX, WRX, PRD, and GBB.',
            keyPoints: ['BSX posts to Inventory G/L', 'WRX posts to GR/IR clearing', 'PRD captures price differences'],
            workflowSteps: ['Check Material Valuation Class', 'Map OBYC BSX/WRX', 'Simulate via OMWB'],
          },
        ],
      },
    ],
  },
  {
    id: 'CO',
    code: 'CO',
    name: 'Controlling',
    fullName: 'SAP CO — Management Accounting',
    category: 'Finance',
    description: 'Cost center accounting, internal orders, profitability analysis, and product costing.',
    overview: 'Understand internal cost flows, Controlling Areas, Cost Centers, Activity Types, and Margin Analysis in S/4HANA.',
    progress: 30,
    lessonsCount: 10,
    completedLessons: 3,
    estimatedHours: 16,
    hoursLogged: 5.0,
    level: 'Intermediate',
    iconName: 'analytics',
    quickTcodes: [
      { code: 'KS01', label: 'Create Cost Center', detail: 'Define departmental responsibility cost centers' },
      { code: 'KO01', label: 'Create Internal Order', detail: 'Track temporary project or event costs' },
      { code: 'KB11N', label: 'Manual Reposting of Costs', detail: 'Reallocate primary costs across cost centers' },
    ],
    notesAndCheatsheets: [
      {
        title: 'Controlling Area vs Company Code',
        tag: 'Enterprise Structure',
        summary: '1:N cross-company-code cost accounting requires identical fiscal year variant and operating chart of accounts.',
        formulaOrPath: 'OKKP → Maintain Controlling Area',
      },
    ],
    practiceLabs: [
      { id: 'co-lab-1', title: 'Create Cost Center Hierarchy', path: 'OKEON → KS01', duration: '30 mins', objective: 'Set up warehouse overhead cost centers.' },
    ],
    units: [
      {
        id: 'co-u1',
        title: 'Unit 1: Cost Center & Internal Order Basics',
        description: 'Controlling area settings, standard hierarchy, and primary/secondary cost elements.',
        iconName: 'analytics',
        lessons: [
          {
            id: 'co-1-1',
            title: 'Lesson 1.1: Controlling Area & Cost Center Hierarchy',
            tCodes: 'OKKP / KS01',
            duration: '40 mins',
            status: 'completed',
            summary: 'Structure organizational cost tracking for warehouse operations.',
            keyPoints: ['Standard Hierarchy node', 'Profit Center assignment', 'Cost element categories'],
            workflowSteps: ['OKKP Activate Components', 'OKEON Build Hierarchy', 'KS01 Create Center'],
          },
        ],
      },
    ],
  },
  {
    id: 'MM',
    code: 'MM',
    name: 'Materials Management',
    fullName: 'SAP MM — Materials Management',
    category: 'Logistics',
    description: 'Procure-to-pay lifecycle, vendor master data, purchasing, and inventory valuation.',
    overview:
      'Master end-to-end Procure-to-Pay (P2P) lifecycle, vendor master data, purchasing documents (PR, PO, RFQ), inventory valuation, Goods Receipt (MIGO), Invoice Verification (MIRO), and seamless integration with SAP FI, SD, and EWM.',
    progress: 65,
    lessonsCount: 16,
    completedLessons: 10,
    estimatedHours: 28,
    hoursLogged: 18.5,
    level: 'Intermediate',
    isCoreFocus: true,
    iconName: 'inventory_2',
    quickTcodes: [
      { code: 'MM01 / MM03', label: 'Material Master Maintenance', detail: 'Create or display material views across organizational levels' },
      { code: 'BP', label: 'Maintain Business Partner', detail: 'Unified vendor/customer master data with roles FLVN00 & FLVN01' },
      { code: 'ME51N', label: 'Create Purchase Requisition', detail: 'Internal demand request for materials or services' },
      { code: 'ME21N', label: 'Create Purchase Order', detail: 'Formal external procurement order sent to vendor' },
      { code: 'MIGO', label: 'Goods Movement (GR/GI/Transfer)', detail: 'Post Goods Receipt (101), Blocked Stock (103), or Transfers (311)' },
      { code: 'MIRO', label: 'Enter Incoming Invoice', detail: 'Execute 3-way match verification against PO and GR' },
      { code: 'MB5B / MMBE', label: 'Stock Overview by SLoc', detail: 'Inspect Unrestricted, Quality Inspection, and Blocked stock' },
    ],
    notesAndCheatsheets: [
      {
        title: 'Procure-to-Pay (P2P) End-to-End Flow',
        tag: 'Core Process',
        summary: 'Purchase Requisition (ME51N) → RFQ (ME41) → Purchase Order (ME21N) → Goods Receipt (MIGO 101) → Invoice Verification (MIRO).',
        formulaOrPath: 'ME51N → ME21N → MIGO (Mvt 101) → MIRO',
      },
      {
        title: 'Essential Movement Types Cheat Sheet',
        tag: 'Inventory Mgmt',
        summary: '101: GR for PO | 102: GR Reversal | 122: Return Delivery | 201: GI to Cost Center | 301: Plant-to-Plant | 311: SLoc-to-SLoc.',
        formulaOrPath: 'OMJJ → Movement Type Configuration',
      },
      {
        title: 'S/4HANA Business Partner Roles for MM',
        tag: 'Master Data',
        summary: 'FLVN00 stores Company Code FI accounting data; FLVN01 stores Purchasing Organization currency, incoterms, and schema.',
        formulaOrPath: 'BP → Roles FLVN00 + FLVN01',
      },
    ],
    practiceLabs: [
      { id: 'mm-lab-1', title: 'Full P2P Cycle Execution', path: 'ME51N → ME21N → MIGO → MIRO', duration: '45 mins', objective: 'Convert a PR into a PO, receive stock into SLoc 0001, and post a 3-way matched invoice.' },
      { id: 'mm-lab-2', title: 'Inbound Delivery Handshake to EWM', path: 'ME21N → VL31N → /SCWM/PRDI', duration: '35 mins', objective: 'Generate an ERP Inbound Delivery and verify queue replication into SAP EWM.' },
    ],
    units: [
      {
        id: 'mm-u1',
        title: 'Unit 1: Enterprise Structure & Master Data in MM',
        description: 'Core structural setup, Purchasing Orgs, Material Master views, and Business Partner roles.',
        iconName: 'done_all',
        lessons: [
          {
            id: 'mm-1-1',
            title: 'Lesson 1.1: Client, Company Code, Plant, and Storage Location Mapping',
            tCodes: 'OX15 / OX02 / OX10',
            duration: '45 mins',
            status: 'completed',
            summary: 'Define the enterprise hierarchy in SPRO and understand how Plants bridge FI Company Codes and Warehouse Numbers.',
            keyPoints: ['Client is highest commercial unit', 'Plant is valuation and MRP level', 'Storage Locations separate physical inventory'],
            workflowSteps: ['OX15 Define Company', 'OX02 Create Company Code', 'OX10 Create Plant', 'OX09 Define SLoc'],
          },
          {
            id: 'mm-1-2',
            title: 'Lesson 1.2: Purchasing Organization & Purchasing Group Architecture',
            tCodes: 'OX08 / OME4 / OX17',
            duration: '50 mins',
            status: 'completed',
            summary: 'Compare Central, Plant-specific, and Reference Purchasing Organizations.',
            keyPoints: ['Assign Pur. Org to Company Code (OX01)', 'Assign Pur. Org to Plant (OX17)', 'Purchasing Group (OME4) has no org assignment'],
            workflowSteps: ['OX08 Create Pur. Org', 'OX17 Assign to Plant', 'OME4 Define Buyer Group'],
          },
          {
            id: 'mm-1-3',
            title: 'Lesson 1.3: Material Master Record (MM01/MM02/MM03) & Views',
            tCodes: 'Basic Data, Purchasing, MRP, Accounting 1',
            duration: '65 mins',
            status: 'completed',
            summary: 'Master material types (ROH, HALB, FERT), number ranges, and organizational data levels.',
            keyPoints: ['Client-level vs Plant-level vs SLoc-level fields', 'Price Control S (Standard) vs V (Moving Average)', 'Valuation Class links Material to OBYC'],
            workflowSteps: ['MM01 Select Industry & Material Type', 'Choose Org Levels', 'Maintain Accounting 1 Valuation Class'],
          },
          {
            id: 'mm-1-4',
            title: 'Lesson 1.4: Business Partner (BP) & Vendor Master Configuration',
            tCodes: 'BP Roles FLVN00 (FI Vendor) & FLVN01 (Purchasing)',
            duration: '55 mins',
            status: 'completed',
            summary: 'Transition from legacy XK01/FK01 to unified S/4HANA Business Partner CVI synchronization.',
            keyPoints: ['General Role 000000', 'FLVN00 for Reconciliation Account', 'FLVN01 for Order Currency & Payment Terms'],
            workflowSteps: ['BP Create Organization', 'Extend to FLVN00', 'Extend to FLVN01'],
          },
        ],
      },
      {
        id: 'mm-u2',
        title: 'Unit 2: Procurement & Purchasing Processes (P2P)',
        description: 'Operational procurement flows, PR release strategies, PO generation, and agreements.',
        iconName: 'timelapse',
        lessons: [
          {
            id: 'mm-2-1',
            title: 'Lesson 2.1: Purchase Requisition (PR) Creation & Release Strategies',
            tCodes: 'ME51N / ME54N / CL02',
            duration: '40 mins',
            status: 'completed',
            summary: 'Generate internal purchase requisitions and trigger classification-based approval workflows.',
            keyPoints: ['Item categories & Account Assignment (K, A, F)', 'Release codes & Release indicators', 'Converting PR to PO via ME57/ME21N'],
            workflowSteps: ['ME51N Create PR', 'ME54N Individual Release', 'ME21N Adopt PR into PO'],
          },
          {
            id: 'mm-2-2',
            title: 'Lesson 2.2: Request for Quotation (RFQ) & Vendor Evaluation',
            tCodes: 'ME41 / ME47 / ME49 (Price Comparison)',
            duration: '45 mins',
            status: 'completed',
            summary: 'Issue collective RFQs to multiple vendors, maintain quotes, and compare bids in ME49.',
            keyPoints: ['Collective Number links competing RFQs', 'ME49 ranks bids & rejects losing vendors', 'Automatic Purchasing Info Record updates'],
            workflowSteps: ['ME41 Issue RFQ', 'ME47 Enter Quotations', 'ME49 Compare & Reject'],
          },
          {
            id: 'mm-2-3',
            title: 'Lesson 2.3: Purchase Order (PO) Processing & Output Control (ME21N)',
            tCodes: 'ME21N / ME22N / Message Types NEU',
            duration: '60 mins',
            status: 'completed',
            summary: 'Structure PO Header, Item Overview, and Item Detail tabs including Confirmation Control Keys.',
            keyPoints: ['Document Types (NB Standard, UB STO)', 'Delivery tab tolerance & confirmation key 0004', 'Pricing condition determination'],
            workflowSteps: ['ME21N Select Vendor & Pur. Org', 'Enter Material, Qty, Net Price', 'Check & Save PO'],
          },
          {
            id: 'mm-2-4',
            title: 'Lesson 2.4: Outline Agreements: Contracts & Scheduling Agreements',
            tCodes: 'ME31K (Contracts) / ME31L (Sched. Agrmt)',
            duration: '50 mins',
            status: 'in_progress',
            pausedAt: '24:10',
            summary: 'Differentiate Quantity Contracts (MK) vs Value Contracts (WK) and delivery schedule lines (ME38).',
            keyPoints: ['Release orders reference contract number', 'Scheduling agreements replace POs with delivery schedules', 'Source list (ME01) automates MRP sourcing'],
            workflowSteps: ['ME31K Create Contract', 'ME21N Create Release Order', 'ME38 Maintain Schedule Lines'],
          },
        ],
      },
      {
        id: 'mm-u3',
        title: 'Unit 3: Inventory Management & Goods Movements',
        description: 'Goods Receipt, Transfer Postings, Movement Types, and Physical Inventory procedures.',
        iconName: 'warehouse',
        lessons: [
          {
            id: 'mm-3-1',
            title: 'Lesson 3.1: Movement Types (101, 103, 122, 201, 301, 311) Explained',
            tCodes: 'Stock status transitions & posting strings',
            duration: '55 mins',
            status: 'upcoming',
            summary: 'Understand how every goods movement alters stock quantity, stock type, and G/L valuation.',
            keyPoints: ['101 posts directly to valuated stock', '103 posts to GR Blocked Stock (non-valuated)', '311 moves stock between Storage Locations in 1 step'],
            workflowSteps: ['Identify Business Event', 'Select Movement Type in MIGO', 'Verify Material + Accounting Docs'],
          },
          {
            id: 'mm-3-2',
            title: 'Lesson 3.2: Goods Receipt for PO via MIGO & Material Documents',
            tCodes: 'MIGO / MB03 / Inspection Stock Postings',
            duration: '60 mins',
            status: 'locked',
            summary: 'Execute Goods Receipts referencing Purchase Orders and inspect Material Documents in MIGO.',
            keyPoints: ['Stock types: Unrestricted, Quality Inspection, Blocked', 'Item OK flag requirement', 'Delivery Completed indicator'],
            workflowSteps: ['MIGO → A01 Goods Receipt → R01 PO', 'Verify SLoc & Batch', 'Check & Post'],
          },
          {
            id: 'mm-3-3',
            title: 'Lesson 3.3: Stock Transfer & Transfer Postings (Plant to Plant, SLoc to SLoc)',
            tCodes: 'One-step vs. Two-step / Stock Transport Orders',
            duration: '45 mins',
            status: 'locked',
            summary: 'Compare 311/313+315 SLoc transfers against 301/303+305 Plant transfers and STOs.',
            keyPoints: ['Stock in Transit accounting ownership', 'Intercompany vs Intracompany STO', 'Billing integration'],
            workflowSteps: ['ME21N Doc Type UB', 'VL10B Create Delivery', 'MIGO Receive at Receiving Plant'],
          },
          {
            id: 'mm-3-4',
            title: 'Lesson 3.4: Physical Inventory & Cycle Counting Procedures',
            tCodes: 'MI01 / MI04 / MI07 / MI20 Difference List',
            duration: '50 mins',
            status: 'locked',
            summary: 'Run end-to-end physical inventory counts and clear inventory discrepancies.',
            keyPoints: ['Posting Block & Book Inventory Freeze', 'Cycle counting ABC indicators', 'MI07 posts inventory differences to OBYC INV'],
            workflowSteps: ['MI01 Create PI Document', 'MI04 Enter Count', 'MI07 Post Differences'],
          },
        ],
      },
      {
        id: 'mm-u4',
        title: 'Unit 4: Logistics Invoice Verification & Integration',
        description: 'Three-way matching, OBYC account determination, and Inbound Delivery to SAP EWM handshake.',
        iconName: 'receipt_long',
        lessons: [
          {
            id: 'mm-4-1',
            title: 'Lesson 4.1: Invoice Verification via MIRO & Three-Way Matching',
            tCodes: 'PO vs. GR vs. Invoice comparison',
            duration: '55 mins',
            status: 'locked',
            summary: 'Post incoming vendor invoices in MIRO and validate quantities, prices, and tax codes.',
            keyPoints: ['Three-way match: PO = GR = Invoice', 'Zero balance requirement before posting', 'GR/IR clearing offset'],
            workflowSteps: ['MIRO Enter Invoice Date & Ref', 'Reference PO Number', 'Simulate & Post'],
          },
          {
            id: 'mm-4-2',
            title: 'Lesson 4.2: Price Variances, Credit Memos, and Subsequent Debits',
            tCodes: 'MR8M / MRBR (Release Blocked Invoices)',
            duration: '40 mins',
            status: 'locked',
            summary: 'Handle tolerance key blocks (PP, DQ) and release blocked invoices using MRBR.',
            keyPoints: ['Automatic payment block on variance', 'Credit Memo vs Subsequent Credit', 'MR8M Invoice Cancellation'],
            workflowSteps: ['Inspect Blocked Invoice', 'MRBR Release Block', 'Verify Payment Run'],
          },
          {
            id: 'mm-4-3',
            title: 'Lesson 4.3: Automatic Account Determination (OBYC & FI Integration)',
            tCodes: 'Valuation Class, WRX (GR/IR Clearing), BSX, PRD',
            duration: '70 mins',
            status: 'locked',
            summary: 'Deep-dive into Valuation Grouping Code, Account Category Reference, and OBYC rules.',
            keyPoints: ['Chart of Accounts + Val. Grouping + Val. Class → G/L', 'Standard Price variance hits PRD', 'Moving Average Price updates material value'],
            workflowSteps: ['OMSK Check Valuation Class', 'OBYC Configure BSX/WRX', 'Test via MIGO/MIRO'],
          },
          {
            id: 'mm-4-4',
            title: 'Lesson 4.4: MM to EWM Integration: Inbound Delivery Handshake',
            tCodes: 'VL31N Inbound Delivery -> /SCWM/PRDI Handshake',
            duration: '65 mins',
            status: 'locked',
            summary: 'Bridge ERP Procurement to Embedded EWM using Confirmation Control Key 0004 and VL31N.',
            keyPoints: ['SLoc assigned to EWM Warehouse Number', 'qRFC replication from ERP to EWM', 'EWM Goods Receipt updates ERP stock via PPF'],
            workflowSteps: ['ME21N with Conf. Ctrl 0004', 'VL31N Create Inbound Delivery', '/SCWM/PRDI Execute Putaway'],
          },
        ],
      },
    ],
  },
  {
    id: 'SD',
    code: 'SD',
    name: 'Sales & Distribution',
    fullName: 'SAP SD — Sales & Distribution',
    category: 'Logistics',
    description: 'Order-to-cash processes, pricing procedures, delivery scheduling, and billing.',
    overview: 'Master the Order-to-Cash (O2C) cycle from Inquiry and Sales Order (VA01) to Outbound Delivery (VL01N), EWM /SCWM/PRDO fulfillment, and Customer Billing (VF01).',
    progress: 45,
    lessonsCount: 13,
    completedLessons: 6,
    estimatedHours: 22,
    hoursLogged: 9.5,
    level: 'Intermediate',
    isCoreFocus: true,
    iconName: 'local_shipping',
    quickTcodes: [
      { code: 'VA01 / VA03', label: 'Create / Display Sales Order', detail: 'Start Order-to-Cash with Sales Area & Sold-to Party' },
      { code: 'VL01N', label: 'Create Outbound Delivery', detail: 'Trigger shipping & EWM Outbound Delivery Order replication' },
      { code: 'VF01', label: 'Create Billing Document', detail: 'Generate customer invoice & FI revenue posting' },
    ],
    notesAndCheatsheets: [
      {
        title: 'Order-to-Cash (O2C) Flow',
        tag: 'Core Process',
        summary: 'Sales Order (VA01) → Outbound Delivery (VL01N) → EWM Picking/GI (/SCWM/PRDO) → Billing (VF01).',
        formulaOrPath: 'VA01 → VL01N → /SCWM/PRDO → VF01',
      },
    ],
    practiceLabs: [
      { id: 'sd-lab-1', title: 'Standard O2C with Outbound Delivery', path: 'VA01 → VL01N → VF01', duration: '35 mins', objective: 'Process a complete customer order through shipping and billing.' },
    ],
    units: [
      {
        id: 'sd-u1',
        title: 'Unit 1: Sales Area & Order-to-Cash Execution',
        description: 'Sales Organization, Distribution Channel, Division, and Delivery scheduling.',
        iconName: 'local_shipping',
        lessons: [
          {
            id: 'sd-1-1',
            title: 'Lesson 1.1: Sales Area & Shipping Point Determination',
            tCodes: 'OVXD / OVL2',
            duration: '45 mins',
            status: 'completed',
            summary: 'Understand how Shipping Condition + Loading Group + Plant determines Shipping Point.',
            keyPoints: ['Sales Area = Sales Org + Dist. Channel + Division', 'Shipping Point is required for EWM Warehouse link'],
            workflowSteps: ['Check Customer Shipping Condition', 'Check Material Loading Group', 'Verify OVL2 Matrix'],
          },
          {
            id: 'sd-1-2',
            title: 'Lesson 1.2: Outbound Delivery Handshake to SAP EWM',
            tCodes: 'VL01N → /SCWM/PRDO',
            duration: '50 mins',
            status: 'in_progress',
            pausedAt: '12:00',
            summary: 'Replicate ERP Outbound Delivery to EWM Outbound Delivery Order (ODO).',
            keyPoints: ['Document type mapping', 'Wave assignment in EWM', 'PGI updates billing due list'],
            workflowSteps: ['VA01 Save Order', 'VL01N Distribute to EWM', '/SCWM/PRDO Monitor Picking'],
          },
        ],
      },
    ],
  },
  {
    id: 'PP',
    code: 'PP',
    name: 'Production Planning',
    fullName: 'SAP PP — Production Planning',
    category: 'Logistics',
    description: 'Bills of Material, work centers, MRP runs, and shop floor production orders.',
    overview: 'Learn BOMs (CS01), Work Centers (CR01), Routings (CA01), MRP Live (MD01N), and Production Supply Areas integrated with EWM.',
    progress: 20,
    lessonsCount: 11,
    completedLessons: 2,
    estimatedHours: 18,
    hoursLogged: 5.0,
    level: 'Intermediate',
    iconName: 'precision_manufacturing',
    quickTcodes: [
      { code: 'CS01', label: 'Create Bill of Material', detail: 'Define component hierarchy for finished goods' },
      { code: 'MD04', label: 'Stock/Requirements List', detail: 'Live MRP supply-demand balance view' },
      { code: 'CO01', label: 'Create Production Order', detail: 'Release shop floor manufacturing order' },
    ],
    notesAndCheatsheets: [
      {
        title: 'MRP Live in S/4HANA',
        tag: 'Planning',
        summary: 'MD01N replaces classic MD01 with in-memory HANA parallel planning across all BOM levels.',
        formulaOrPath: 'MD01N → MD04 Stock/Requirements',
      },
    ],
    practiceLabs: [
      { id: 'pp-lab-1', title: 'BOM Explosion & MRP Run', path: 'CS03 → MD01N → MD04', duration: '30 mins', objective: 'Generate planned orders from independent requirements.' },
    ],
    units: [
      {
        id: 'pp-u1',
        title: 'Unit 1: Master Data & MRP Execution',
        description: 'BOMs, Routings, Work Centers, and MRP Live.',
        iconName: 'precision_manufacturing',
        lessons: [
          {
            id: 'pp-1-1',
            title: 'Lesson 1.1: Bills of Material (CS01) & Stock/Req List (MD04)',
            tCodes: 'CS01 / MD04',
            duration: '50 mins',
            status: 'completed',
            summary: 'Maintain multi-level BOMs and analyze MRP shortages.',
            keyPoints: ['BOM Usage 1 (Production)', 'Phantom assemblies', 'Dependent requirements'],
            workflowSteps: ['CS01 Define Components', 'MD01N Run MRP', 'MD04 Convert Planned Order'],
          },
        ],
      },
    ],
  },
  {
    id: 'EWM',
    code: 'EWM',
    name: 'Extended Warehouse Mgmt',
    fullName: 'SAP EWM — Extended Warehouse Management',
    category: 'Warehouse',
    description: 'Storage types, inbound putaway, outbound picking, wave management, and RF framework.',
    overview:
      'Your primary Level 1 specialization track. Master EWM Warehouse Topology (/SCWM/LS01), Inbound Processing (/SCWM/PRDI), Outbound Wave Picking (/SCWM/WAVE & /SCWM/PRDO), Warehouse Monitor (/SCWM/MON), and RFUI execution (/SCWM/RFUI).',
    progress: 75,
    lessonsCount: 18,
    completedLessons: 14,
    estimatedHours: 40,
    hoursLogged: 30.0,
    level: 'Intermediate',
    isCoreFocus: true,
    iconName: 'warehouse',
    quickTcodes: [
      { code: '/SCWM/MON', label: 'Warehouse Management Monitor', detail: 'Central cockpit for stock, bins, WOs, WTs, and alerts' },
      { code: '/SCWM/PRDI', label: 'Maintain Inbound Delivery', detail: 'Post GR, create putaway WTs, and unpack HUs' },
      { code: '/SCWM/PRDO', label: 'Maintain Outbound Delivery Order', detail: 'Manage picking, packing, staging, and Goods Issue' },
      { code: '/SCWM/RFUI', label: 'RF Terminal Execution', detail: 'Paperless barcode scanning for putaway and picking' },
      { code: '/SCWM/LS01', label: 'Create Storage Bin', detail: 'Define physical bin coordinates and bin types' },
    ],
    notesAndCheatsheets: [
      {
        title: 'Inbound Putaway Golden Flow',
        tag: 'EWM Core',
        summary: 'ERP VL31N → EWM /SCWM/PRDI → GR Zone (9010) → Putaway WT → Confirm via /SCWM/RFUI → High Rack (0010).',
        formulaOrPath: 'VL31N → /SCWM/PRDI → /SCWM/TO_CONF',
      },
      {
        title: 'Outbound Wave Picking Flow',
        tag: 'Outbound',
        summary: 'ERP VL01N → EWM /SCWM/PRDO → /SCWM/WAVE Release → Pick-HU → /SCWM/PACK → Staging (9020) → Post GI.',
        formulaOrPath: '/SCWM/WAVE → /SCWM/RFUI → /SCWM/PACK → GI',
      },
    ],
    practiceLabs: [
      { id: 'ewm-l1', title: 'Storage Bin Topology & Verification Profiles', path: '/SCWM/LS01 → /SCWM/LS10', duration: '30 mins', objective: 'Mass-generate rack storage bins using bin structure templates.' },
      { id: 'ewm-l2', title: 'End-to-End Inbound & RFUI Putaway', path: '/SCWM/PRDI → /SCWM/RFUI', duration: '40 mins', objective: 'Confirm pallet putaway into High Rack 0010 using RF queues.' },
    ],
    units: [
      {
        id: 'ewm-u1',
        title: 'Unit 1: EWM Warehouse Structure & Topology',
        description: 'Warehouse Number, Storage Types (0010, 9010, 9020), Sections, and Storage Bins.',
        iconName: 'warehouse',
        lessons: [
          {
            id: 'ewm-1-1',
            title: 'Lesson 1.1: EWM Org Structure & ERP Integration Mapping',
            tCodes: 'SPRO / /SCWM/LGNU',
            duration: '50 mins',
            status: 'completed',
            summary: 'Connect ERP Plant + SLoc + ERP Whse No to EWM 4-character Warehouse Number.',
            keyPoints: ['Supply Chain Unit (SCU)', 'Availability Groups 001 (ROD) & 002 (AFS)', 'Stock Types F1 vs F2'],
            workflowSteps: ['Define SCU /SCMB/SCUMAIN', 'Map ERP Whse to EWM Whse', 'Configure Availability Groups'],
          },
          {
            id: 'ewm-1-2',
            title: 'Lesson 1.2: Inbound Putaway Strategies & POSC',
            tCodes: '/SCWM/PRDI / PACI',
            duration: '60 mins',
            status: 'in_progress',
            pausedAt: '19:45',
            summary: 'Configure Storage Type Search Sequences, Fixed Bin, Addition to Stock, and Deconsolidation.',
            keyPoints: ['Putaway Control Indicator (PACI)', 'Process-Oriented Storage Control steps (IB01/IB02/IB03)', 'Capacity check methods'],
            workflowSteps: ['Assign PACI in /SCWM/MAT1', 'Maintain Search Sequence', 'Execute Putaway WT'],
          },
        ],
      },
    ],
  },
  {
    id: 'WM',
    code: 'WM',
    name: 'Warehouse Management',
    fullName: 'SAP WM — Classic Warehouse Management',
    category: 'Warehouse',
    description: 'Classic SAP WM structure, storage bins, transfer requirements, and transfer orders.',
    overview: 'Understand legacy ECC WM concepts (TR, TO, LT01, LS01N) and how S/4HANA Stock Room Management compares to SAP EWM.',
    progress: 40,
    lessonsCount: 9,
    completedLessons: 4,
    estimatedHours: 14,
    hoursLogged: 7.0,
    level: 'Beginner',
    iconName: 'shelves',
    quickTcodes: [
      { code: 'LS01N', label: 'Create Storage Bin (WM)', detail: 'Classic WM bin master maintenance' },
      { code: 'LT01', label: 'Create Transfer Order', detail: 'Move stock between storage bins in classic WM' },
      { code: 'LX03', label: 'Bin Status Report', detail: 'Overview of occupied and empty WM bins' },
    ],
    notesAndCheatsheets: [
      {
        title: 'Classic WM vs SAP EWM Terminology',
        tag: 'Migration Bridge',
        summary: 'Transfer Requirement (TR) → Delivery Request | Transfer Order (TO) → Warehouse Order + Warehouse Task.',
        formulaOrPath: 'WM (LT01/LT12) vs EWM (/SCWM/ADPROD)',
      },
    ],
    practiceLabs: [
      { id: 'wm-lab-1', title: 'Transfer Order Lifecycle', path: 'LB01 → LT04 → LT12', duration: '25 mins', objective: 'Convert a Transfer Requirement into a confirmed Transfer Order.' },
    ],
    units: [
      {
        id: 'wm-u1',
        title: 'Unit 1: Classic WM vs S/4HANA EWM Comparison',
        description: 'Structural differences, interim storage types (901, 902), and TO confirmation.',
        iconName: 'shelves',
        lessons: [
          {
            id: 'wm-1-1',
            title: 'Lesson 1.1: Interim Storage Types & Transfer Orders',
            tCodes: 'LT01 / LT12 / LX03',
            duration: '45 mins',
            status: 'completed',
            summary: 'Bridge IM movement types to WM interim storage areas.',
            keyPoints: ['Interim Storage Type 902 for GR', 'Quants uniquely identify stock in a bin'],
            workflowSteps: ['MIGO 101 creates TR', 'LT04 creates TO', 'LT12 confirms TO'],
          },
        ],
      },
    ],
  },
  {
    id: 'QM',
    code: 'QM',
    name: 'Quality Management',
    fullName: 'SAP QM — Quality Management',
    category: 'Logistics',
    description: 'Quality planning, inspection lots, usage decisions, and integration with MM & EWM.',
    overview: 'Configure QM Inspection Types (01, 04), record inspection results (QE51N), and trigger EWM Quality Inspection Engine (QIE) putaway.',
    progress: 15,
    lessonsCount: 8,
    completedLessons: 1,
    estimatedHours: 12,
    hoursLogged: 2.0,
    level: 'Intermediate',
    iconName: 'verified',
    quickTcodes: [
      { code: 'QA32', label: 'Inspection Lot Worklist', detail: 'Inspect quality stock and enter Usage Decisions' },
      { code: 'QE51N', label: 'Results Recording', detail: 'Record sample measurements for characteristics' },
    ],
    notesAndCheatsheets: [
      {
        title: 'EWM Q4 Stock Type Posting',
        tag: 'QM-EWM',
        summary: 'Usage Decision in QA32 triggers follow-up action in EWM to post stock from Q4 (Quality) to F2 (Unrestricted).',
        formulaOrPath: 'QA32 → Follow-up Action → /SCWM/POST',
      },
    ],
    practiceLabs: [
      { id: 'qm-lab-1', title: 'Goods Receipt Inspection & Usage Decision', path: 'MIGO → QA32', duration: '25 mins', objective: 'Move stock from Quality Inspection to Unrestricted.' },
    ],
    units: [
      {
        id: 'qm-u1',
        title: 'Unit 1: Inspection Lots & Usage Decisions',
        description: 'Material Master QM view, inspection plans, and stock posting.',
        iconName: 'verified',
        lessons: [
          {
            id: 'qm-1-1',
            title: 'Lesson 1.1: QM Integration at Goods Receipt (Insp. Type 01)',
            tCodes: 'MM02 / QA32',
            duration: '40 mins',
            status: 'completed',
            summary: 'Automatically route vendor receipts into Quality Inspection stock.',
            keyPoints: ['Inspection Type 01', 'Usage Decision Code A/R', 'Automatic stock posting'],
            workflowSteps: ['Activate 01 in MM02', 'Post GR in MIGO', 'Clear lot in QA32'],
          },
        ],
      },
    ],
  },
  {
    id: 'PM',
    code: 'PM',
    name: 'Plant Maintenance',
    fullName: 'SAP PM — Plant Maintenance',
    category: 'Logistics',
    description: 'Functional locations, equipment master, preventive maintenance, and work orders.',
    overview: 'Manage warehouse forklifts, AS/RS cranes, and facility equipment maintenance linked to MM spare-part reservations.',
    progress: 10,
    lessonsCount: 9,
    completedLessons: 1,
    estimatedHours: 14,
    hoursLogged: 1.5,
    level: 'Beginner',
    iconName: 'build',
    quickTcodes: [
      { code: 'IW31', label: 'Create Maintenance Order', detail: 'Plan labor and spare parts for equipment repair' },
      { code: 'IE01', label: 'Create Equipment Master', detail: 'Register serialized warehouse assets' },
    ],
    notesAndCheatsheets: [
      {
        title: 'PM-MM Spare Parts Reservation',
        tag: 'Integration',
        summary: 'Releasing a PM Work Order (IW32) automatically creates an MM Reservation for MIGO 261 goods issue.',
        formulaOrPath: 'IW31 → Release → MIGO (Mvt 261)',
      },
    ],
    practiceLabs: [
      { id: 'pm-lab-1', title: 'Forklift Preventive Maintenance Order', path: 'IW21 → IW31 → IW41', duration: '30 mins', objective: 'Create notification, convert to order, and confirm hours.' },
    ],
    units: [
      {
        id: 'pm-u1',
        title: 'Unit 1: Technical Objects & Work Orders',
        description: 'Functional Locations, Equipment, Notifications, and Order Settlement.',
        iconName: 'build',
        lessons: [
          {
            id: 'pm-1-1',
            title: 'Lesson 1.1: Functional Locations & Equipment Hierarchy',
            tCodes: 'IL01 / IE01',
            duration: '40 mins',
            status: 'completed',
            summary: 'Model warehouse zones and material handling equipment.',
            keyPoints: ['Structure indicators', 'Serial number integration'],
            workflowSteps: ['IL01 Create Location', 'IE01 Install Equipment'],
          },
        ],
      },
    ],
  },
  {
    id: 'PS',
    code: 'PS',
    name: 'Project System',
    fullName: 'SAP PS — Project System',
    category: 'Cross-Functional',
    description: 'Work Breakdown Structures (WBS), network scheduling, budgeting, and project settlement.',
    overview: 'Plan warehouse automation rollouts and capital projects using WBS elements, networks, and MM project stock.',
    progress: 0,
    lessonsCount: 8,
    completedLessons: 0,
    estimatedHours: 12,
    hoursLogged: 0,
    level: 'Intermediate',
    iconName: 'account_tree',
    quickTcodes: [
      { code: 'CJ20N', label: 'Project Builder', detail: 'Create and manage WBS elements and networks' },
      { code: 'CJ88', label: 'Project Settlement', detail: 'Settle project costs to Fixed Assets or Cost Centers' },
    ],
    notesAndCheatsheets: [
      {
        title: 'Account Assignment Q (Project Stock)',
        tag: 'PS-MM-EWM',
        summary: 'Project-dedicated materials use special stock indicator Q across MM procurement and EWM bins.',
        formulaOrPath: 'CJ20N → ME21N (Acct Cat Q) → MIGO',
      },
    ],
    practiceLabs: [],
    units: [
      {
        id: 'ps-u1',
        title: 'Unit 1: WBS Elements & Project Budgeting',
        description: 'Project coding masks, WBS hierarchy, and procurement integration.',
        iconName: 'account_tree',
        lessons: [
          {
            id: 'ps-1-1',
            title: 'Lesson 1.1: Project Builder (CJ20N) Foundations',
            tCodes: 'CJ20N / CJ30',
            duration: '45 mins',
            status: 'upcoming',
            summary: 'Construct a Work Breakdown Structure and assign budgets.',
            keyPoints: ['Billing vs Planning WBS elements', 'Availability control'],
            workflowSteps: ['CJ20N Create Project', 'Add WBS Levels', 'CJ30 Allocate Budget'],
          },
        ],
      },
    ],
  },
  {
    id: 'HR',
    code: 'HR/HCM',
    name: 'Human Capital Mgmt',
    fullName: 'SAP HR/HCM — Human Capital Management',
    category: 'Cross-Functional',
    description: 'Organizational management, personnel administration, time tracking, and payroll basics.',
    overview: 'Understand Personnel Numbers (PERNR), Organizational Units, and EWM Warehouse Resource / Processor assignments.',
    progress: 5,
    lessonsCount: 10,
    completedLessons: 1,
    estimatedHours: 14,
    hoursLogged: 1.0,
    level: 'Beginner',
    iconName: 'groups',
    quickTcodes: [
      { code: 'PA30', label: 'Maintain HR Master Data', detail: 'Update employee infotypes (0001, 0002, 0006)' },
      { code: 'PPOME', label: 'Organization & Staffing', detail: 'Maintain Org Units, Positions, and Holders' },
    ],
    notesAndCheatsheets: [
      {
        title: 'Processor Master in SAP EWM',
        tag: 'HCM-EWM',
        summary: 'Warehouse operators in EWM (/SCWM/PRR1) link to Business Partners and HR employee records for Labor Management.',
        formulaOrPath: 'PA30 → BP Employee → /SCWM/PRR1',
      },
    ],
    practiceLabs: [],
    units: [
      {
        id: 'hr-u1',
        title: 'Unit 1: Infotypes & Organizational Management',
        description: 'Enterprise structure, personnel areas, and infotype concept.',
        iconName: 'groups',
        lessons: [
          {
            id: 'hr-1-1',
            title: 'Lesson 1.1: Infotypes & Personnel Administration (PA20/PA30)',
            tCodes: 'PA20 / PA30',
            duration: '35 mins',
            status: 'completed',
            summary: 'Navigate time-constrained employee data infotypes.',
            keyPoints: ['Time constraints 1, 2, 3', 'Infotype 0001 Org Assignment'],
            workflowSteps: ['PA30 Enter PERNR', 'Select Infotype 0001', 'Maintain Validity Dates'],
          },
        ],
      },
    ],
  },
  {
    id: 'BASIS',
    code: 'Basis/Fiori',
    name: 'Basis & SAP Fiori',
    fullName: 'SAP Basis & Fiori Launchpad Architecture',
    category: 'Cross-Functional',
    description: 'System administration, user roles, transport management, and Fiori Launchpad UX.',
    overview: 'Master SAP S/4HANA 3-tier architecture, Transport Management System (STMS), Role Authorizations (PFCG), and Fiori Catalogs/Spaces.',
    progress: 35,
    lessonsCount: 10,
    completedLessons: 4,
    estimatedHours: 16,
    hoursLogged: 7.0,
    level: 'Beginner',
    iconName: 'dns',
    quickTcodes: [
      { code: 'SU01', label: 'User Maintenance', detail: 'Create users and assign authorization roles' },
      { code: 'PFCG', label: 'Role Maintenance', detail: 'Build business roles, Fiori catalogs, and T-code menus' },
      { code: 'STMS', label: 'Transport Management', detail: 'Move configuration requests from DEV → QAS → PRD' },
      { code: 'SM12', label: 'Display/Delete Locks', detail: 'Inspect table lock entries in SAP' },
    ],
    notesAndCheatsheets: [
      {
        title: 'DEV → QAS → PRD Transport Flow',
        tag: 'Landscape',
        summary: 'Customizing requests (client-dependent) and Workbench requests (cross-client) are released in SE09/SE10 and imported via STMS.',
        formulaOrPath: 'SE09 Release → STMS Import QAS → PRD',
      },
    ],
    practiceLabs: [
      { id: 'basis-lab-1', title: 'Role & Authorization Check', path: 'PFCG → SU53', duration: '25 mins', objective: 'Diagnose missing authorization objects with SU53.' },
    ],
    units: [
      {
        id: 'basis-u1',
        title: 'Unit 1: System Landscape & Fiori UX',
        description: '3-tier architecture, transports, user roles, and Fiori launchpad setup.',
        iconName: 'dns',
        lessons: [
          {
            id: 'basis-1-1',
            title: 'Lesson 1.1: Work Processes & Transport Management (STMS)',
            tCodes: 'SM50 / SE09 / STMS',
            duration: '45 mins',
            status: 'completed',
            summary: 'Understand Dialog, Background, Update, Enqueue, and Spool work processes.',
            keyPoints: ['DEV/QAS/PRD system tiers', 'Workbench vs Customizing TR'],
            workflowSteps: ['SE09 Create/Release TR', 'STMS Verify Import Queue'],
          },
        ],
      },
    ],
  },
];

export const ROADMAP_WEEKS: RoadmapWeek[] = [
  {
    weekNumber: 1,
    month: 1,
    title: 'SAP S/4HANA & Fiori Landscape Foundations',
    subtitle: 'Architecture overview, 3-tier system logic, and launchpad navigation.',
    dateRange: 'May 5 – May 11, 2025',
    moduleFocus: 'SAP Foundations & Fiori',
    status: 'completed',
    hoursLogged: 8.5,
    hoursTarget: 8.5,
    badgeText: '100% Completed',
    tasks: [
      { id: 'w1-d1', day: 'Day 1', title: 'ERP Evolution & In-Memory Tech', subtitle: 'R/3 vs S/4HANA columnar engine', hours: '1.5 hrs', status: 'completed' },
      { id: 'w1-d2', day: 'Day 2', title: '3-Tier Architecture & Database Layer', subtitle: 'Presentation, Application & HANA DB', hours: '1.5 hrs', status: 'completed' },
      { id: 'w1-d3', day: 'Day 3', title: 'DEV / QAS / PRD Transports Flow', subtitle: 'SE09 & STMS overview', hours: '2.0 hrs', status: 'completed' },
      { id: 'w1-d4', day: 'Day 4', title: 'Fiori Launchpad Tiles, Catalogs & Roles', subtitle: 'Role-based spaces & pages', hours: '1.5 hrs', status: 'completed' },
      { id: 'w1-d5', day: 'Day 5', title: 'Week 1 Assessment Quiz (Score: 92%)', subtitle: '25-question checkpoint', hours: '2.0 hrs', status: 'completed' },
    ],
  },
  {
    weekNumber: 2,
    month: 1,
    title: 'Enterprise Org Structure & Master Data Setup',
    subtitle: 'Client hierarchy, plants, storage locations, and Business Partner (BP) architecture.',
    dateRange: 'May 12 – May 18, 2025',
    moduleFocus: 'Org Units & Master Data',
    status: 'completed',
    hoursLogged: 9.0,
    hoursTarget: 8.5,
    badgeText: '100% Completed',
    tasks: [
      { id: 'w2-d1', day: 'Day 1', title: 'Client & Company Code Definitions', subtitle: 'OX15 & OX02 configuration', hours: '1.5 hrs', status: 'completed' },
      { id: 'w2-d2', day: 'Day 2', title: 'Plants, Storage Locations & Pur. Orgs', subtitle: 'OX10, OX09 & OX08 assignments', hours: '2.0 hrs', status: 'completed' },
      { id: 'w2-d3', day: 'Day 3', title: 'Business Partner (BP) Data Model', subtitle: 'FLVN00 & FLVN01 roles', hours: '2.0 hrs', status: 'completed' },
      { id: 'w2-d4', day: 'Day 4', title: 'Material Master (MM01) Views Configuration', subtitle: 'Basic, Purchasing, Accounting 1', hours: '2.0 hrs', status: 'completed' },
      { id: 'w2-d5', day: 'Day 5', title: 'Week 2 Master Data Configuration Drill', subtitle: 'End-to-end master creation lab', hours: '1.5 hrs', status: 'completed' },
    ],
  },
  {
    weekNumber: 3,
    month: 1,
    title: 'Core Logistics & FI/CO Touchpoints',
    subtitle: 'General ledger linkage, cost center accounting, and MM-FI automatic postings.',
    dateRange: 'May 19 – May 25, 2025',
    moduleFocus: 'S/4HANA FI-MM Integration',
    status: 'active',
    hoursLogged: 5.0,
    hoursTarget: 8.5,
    badgeText: 'In Progress (59%)',
    tCodeBadge: 'T-Code: OBYC',
    tasks: [
      { id: 'w3-d1', day: 'Day 1', title: 'Chart of Accounts & GL Assignment', subtitle: 'Financial statement versions & account groups', hours: '1.5 hrs', status: 'completed' },
      { id: 'w3-d2', day: 'Day 2', title: 'Cost Centers & Internal Orders Basics', subtitle: 'Controlling area setup and secondary cost elements', hours: '1.5 hrs', status: 'completed' },
      { id: 'w3-d3', day: 'Day 3', title: 'Lesson 14: Company Code & Plant Mapping', subtitle: 'Cross-company code transactions & valuation areas', hours: '1.0 hr', status: 'completed' },
      { id: 'w3-d4', day: 'Day 4', title: 'FI-MM Automatic Account Determination (OBYC)', subtitle: 'Valuation classes, transaction keys (BSX, WRX, PRD)', hours: '2.0 hrs', status: 'active', tCode: 'OBYC' },
      { id: 'w3-d5', day: 'Day 5', title: 'Week 3 Synthesis Drill & T-Code Practice', subtitle: 'End-to-end postings review, test postings simulation', hours: '2.5 hrs', status: 'pending' },
    ],
  },
  {
    weekNumber: 4,
    month: 1,
    title: 'Logistics Document Flows & Month 1 Checkpoint',
    subtitle: 'PR to PO flow, GR to IR, followed by the Month 1 scenario and process review.',
    dateRange: 'May 26 – Jun 1, 2025',
    moduleFocus: 'Reporting & Month 1 Quiz',
    status: 'upcoming',
    hoursLogged: 0,
    hoursTarget: 8.0,
    badgeText: 'Upcoming',
    tasks: [
      { id: 'w4-d1', day: 'Day 1', title: 'Standard SAP List Reports & ALV Variants', subtitle: 'ME2N, MB51, FBL3N layouts', hours: '2.0 hrs', status: 'pending' },
      { id: 'w4-d2', day: 'Day 2', title: 'PR to PO to GR Document Flow Review', subtitle: 'Purchase order history tab & MIGO', hours: '2.0 hrs', status: 'pending' },
      { id: 'w4-d3', day: 'Day 3', title: 'Month 1 Comprehensive Review Lab', subtitle: 'Org setup + Master Data + OBYC', hours: '2.0 hrs', status: 'pending' },
      { id: 'w4-d4', day: 'Day 4', title: 'Month 1 50-Question Assessment', subtitle: 'Target passing score: 85%+', hours: '2.0 hrs', status: 'pending' },
    ],
  },
  {
    weekNumber: 5,
    month: 2,
    title: 'Materials Management (MM) Deep Dive & Goods Receipt',
    subtitle: 'Purchasing orders, inventory valuation methods, movement types 101, 103, and MIGO simulations.',
    dateRange: 'Jun 2 – Jun 8, 2025',
    moduleFocus: 'Procure-to-Pay (MM)',
    status: 'upcoming',
    hoursLogged: 0,
    hoursTarget: 7.5,
    badgeText: 'Lab Access',
    tasks: [
      { id: 'w5-d1', day: 'Day 1', title: 'Purchase Requisition & RFQ Comparison', subtitle: 'ME51N, ME41, ME49', hours: '2.0 hrs', status: 'pending' },
      { id: 'w5-d2', day: 'Day 2', title: 'MIGO Goods Receipt & Movement Types', subtitle: '101, 103, 122 scenarios', hours: '2.5 hrs', status: 'pending' },
      { id: 'w5-d3', day: 'Day 3', title: 'MIRO 3-Way Match & Variances', subtitle: 'Blocked invoices & MRBR', hours: '3.0 hrs', status: 'pending' },
    ],
  },
  {
    weekNumber: 6,
    month: 2,
    title: 'Warehouse Hierarchy (Storage Types, Sections & Bins)',
    subtitle: 'Transition from IM to WM/EWM warehouse structure, coordinate bin structures, bin access types.',
    dateRange: 'Jun 9 – Jun 15, 2025',
    moduleFocus: 'Inventory & Warehouse Structure',
    status: 'upcoming',
    hoursLogged: 0,
    hoursTarget: 8.0,
    badgeText: 'Planned',
    tasks: [
      { id: 'w6-d1', day: 'Day 1', title: 'ERP Plant/SLoc to EWM Warehouse Mapping', subtitle: 'Supply Chain Unit & Availability Groups', hours: '2.5 hrs', status: 'pending' },
      { id: 'w6-d2', day: 'Day 2', title: 'Storage Types, Sections & Staging Areas', subtitle: '0010 High Rack, 9010 GR, 9020 GI', hours: '2.5 hrs', status: 'pending' },
      { id: 'w6-d3', day: 'Day 3', title: 'Storage Bin Templates & /SCWM/LS10', subtitle: 'Mass generation of aisle-stack-level bins', hours: '3.0 hrs', status: 'pending' },
    ],
  },
  {
    weekNumber: 7,
    month: 2,
    title: 'Warehouse Process Types & Putaway Control Strategies',
    subtitle: 'Process type determination, storage type search sequences, capacity checks, putaway rules.',
    dateRange: 'Jun 16 – Jun 22, 2025',
    moduleFocus: 'Order-to-Cash & Putaway Control',
    status: 'upcoming',
    hoursLogged: 0,
    hoursTarget: 8.5,
    badgeText: 'Planned',
    tasks: [
      { id: 'w7-d1', day: 'Day 1', title: 'Warehouse Process Type (WPT) Determination', subtitle: '1010 Putaway, 2010 Stock Removal', hours: '3.0 hrs', status: 'pending' },
      { id: 'w7-d2', day: 'Day 2', title: 'Putaway Control Indicators (PACI)', subtitle: 'Storage Type Search Sequence & rules', hours: '3.0 hrs', status: 'pending' },
      { id: 'w7-d3', day: 'Day 3', title: 'Capacity Checks & Mixed Storage Rules', subtitle: 'Weight, volume, and HU limits', hours: '2.5 hrs', status: 'pending' },
    ],
  },
  {
    weekNumber: 8,
    month: 2,
    title: 'Internal Movements, Physical Inventory & Cycle Count',
    subtitle: 'Ad-hoc warehouse movements, replenishment triggers, cycle counting setups, difference clearing.',
    dateRange: 'Jun 23 – Jun 29, 2025',
    moduleFocus: 'Production & Internal Movements',
    status: 'upcoming',
    hoursLogged: 0,
    hoursTarget: 8.0,
    badgeText: 'Planned',
    tasks: [
      { id: 'w8-d1', day: 'Day 1', title: 'Planned & Order-Related Replenishment', subtitle: '/SCWM/REPL execution', hours: '2.5 hrs', status: 'pending' },
      { id: 'w8-d2', day: 'Day 2', title: 'Ad-Hoc Product & HU Warehouse Tasks', subtitle: '/SCWM/ADPROD & /SCWM/ADHU', hours: '2.5 hrs', status: 'pending' },
      { id: 'w8-d3', day: 'Day 3', title: 'EWM Physical Inventory & /SCWM/DIFF_ANALYZER', subtitle: 'Periodic & cycle counting procedures', hours: '3.0 hrs', status: 'pending' },
    ],
  },
  {
    weekNumber: 9,
    month: 3,
    title: 'Inbound Processing & /SCWM/PRDI Execution',
    subtitle: 'Inbound delivery notifications (IDN), Inbound Deliveries, handling unit (HU) creation and putaway WT execution.',
    dateRange: 'Jun 30 – Jul 6, 2025',
    moduleFocus: 'EWM Core Inbound',
    status: 'upcoming',
    hoursLogged: 0,
    hoursTarget: 9.0,
    badgeText: 'EWM Core',
    tasks: [
      { id: 'w9-d1', day: 'Day 1', title: 'VL31N to /SCWM/PRDI Replication', subtitle: 'qRFC queues & delivery status profiles', hours: '3.0 hrs', status: 'pending' },
      { id: 'w9-d2', day: 'Day 2', title: 'Packaging Specifications & HU Creation', subtitle: '/SCWM/PACKSPEC automatic palletization', hours: '3.0 hrs', status: 'pending' },
      { id: 'w9-d3', day: 'Day 3', title: 'POSC Deconsolidation & Final Putaway', subtitle: 'IB01 Unload → IB02 Deconsolidate → IB03 Putaway', hours: '3.0 hrs', status: 'pending' },
    ],
  },
  {
    weekNumber: 10,
    month: 3,
    title: 'Outbound Processing, Waves & Packing (/SCWM/ODO)',
    subtitle: 'Outbound delivery orders, wave management rules, pick-pack-stage execution, and goods issue posting.',
    dateRange: 'Jul 7 – Jul 13, 2025',
    moduleFocus: 'EWM Core Outbound',
    status: 'upcoming',
    hoursLogged: 0,
    hoursTarget: 9.0,
    badgeText: 'EWM Core',
    tasks: [
      { id: 'w10-d1', day: 'Day 1', title: 'Wave Templates & Release (/SCWM/WAVE)', subtitle: 'Automatic vs manual wave release', hours: '3.0 hrs', status: 'pending' },
      { id: 'w10-d2', day: 'Day 2', title: 'FIFO Stock Removal & Pick-HU Creation', subtitle: 'LOSC & Pick-point workflows', hours: '3.0 hrs', status: 'pending' },
      { id: 'w10-d3', day: 'Day 3', title: 'Packing Work Center (/SCWM/PACK) & GI', subtitle: 'Cartonization, staging & /SCWM/PRDO GI', hours: '3.0 hrs', status: 'pending' },
    ],
  },
  {
    weekNumber: 11,
    month: 3,
    title: 'RF Framework (/SCWM/RFUI) & Warehouse Monitor (/SCWM/MON)',
    subtitle: 'Radio frequency gun simulation, menu path configuration, queue management, and deep monitor reporting.',
    dateRange: 'Jul 14 – Jul 20, 2025',
    moduleFocus: 'Tools & RF',
    status: 'upcoming',
    hoursLogged: 0,
    hoursTarget: 9.5,
    badgeText: 'Tools & RF',
    tasks: [
      { id: 'w11-d1', day: 'Day 1', title: 'Warehouse Management Monitor (/SCWM/MON)', subtitle: 'Custom variants, alerts & node navigation', hours: '3.0 hrs', status: 'pending' },
      { id: 'w11-d2', day: 'Day 2', title: 'Resource Management & RF Queues', subtitle: '/SCWM/QSEQ & Resource Group setup', hours: '3.0 hrs', status: 'pending' },
      { id: 'w11-d3', day: 'Day 3', title: 'RFUI Exception Codes (BIDP, DIFW)', subtitle: 'Short picks & bin denials on RF gun', hours: '3.5 hrs', status: 'pending' },
    ],
  },
  {
    weekNumber: 12,
    month: 3,
    title: 'Level 1 Practice Simulation & Final Review',
    subtitle: 'Comprehensive timed practice set covering SAP architecture, master data, and EWM workflows.',
    dateRange: 'Jul 21 – Jul 27, 2025',
    moduleFocus: 'Final Level 1 Practice Review',
    status: 'upcoming',
    hoursLogged: 0,
    hoursTarget: 10.0,
    badgeText: 'Final Level 1 Practice',
    tasks: [
      { id: 'w12-d1', day: 'Day 1', title: 'Full Architecture & Integration Revision', subtitle: 'MM-FI-SD-EWM end-to-end recap', hours: '3.0 hrs', status: 'pending' },
      { id: 'w12-d2', day: 'Day 2', title: 'Level 1 Practice Scenario Set #1', subtitle: 'Timed warehouse scenario simulation', hours: '3.5 hrs', status: 'pending' },
      { id: 'w12-d3', day: 'Day 3', title: 'Interview Practice & Final Scenario Review', subtitle: 'Review explanations and source links', hours: '3.5 hrs', status: 'pending' },
    ],
  },
];

export const WEEK3_CALENDAR_DAYS = [
  { key: 'mon', label: 'MON', date: '19', hours: '1.5h', status: 'done' as const, focus: 'Day 1: Chart of Accounts & GL Assignment (FB50/FS00)' },
  { key: 'tue', label: 'TUE', date: '20', hours: '1.5h', status: 'done' as const, focus: 'Day 2: Cost Centers & Internal Orders Basics (KS01/KO01)' },
  { key: 'wed', label: 'WED', date: '21', hours: '2.0h Plan', status: 'today' as const, focus: 'Day 3 & 4: Company Code Mapping & OBYC Account Determination' },
  { key: 'thu', label: 'THU', date: '22', hours: '1.5h', status: 'planned' as const, focus: 'Day 4 Lab: FI-MM OBYC Simulation (BSX, WRX, PRD)' },
  { key: 'fri', label: 'FRI', date: '23', hours: '2.0h', status: 'planned' as const, focus: 'Day 5: Week 3 Synthesis Drill & T-Code Flashcards' },
  { key: 'sat', label: 'SAT', date: '24', hours: 'Review', status: 'rest' as const, focus: 'Weekend Review: Weak-topic quiz recap' },
  { key: 'sun', label: 'SUN', date: '25', hours: 'Rest', status: 'rest' as const, focus: 'Rest & Recovery before Week 4 Checkpoint' },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q-1',
    topic: 'Warehouse Monitoring',
    question: 'Which transaction code is used to monitor warehouse orders, tasks, and stock in SAP EWM?',
    options: [
      { value: '/SCWM/MON', label: '/SCWM/MON', subtitle: 'Warehouse Management Monitor' },
      { value: '/SCWM/PRDO', label: '/SCWM/PRDO', subtitle: 'Maintain Outbound Delivery Order' },
      { value: '/SCWM/PACK', label: '/SCWM/PACK', subtitle: 'Packing & Work Center' },
      { value: '/SCWM/LS01', label: '/SCWM/LS01', subtitle: 'Create Storage Bin' },
    ],
    correctValue: '/SCWM/MON',
    explanation:
      '/SCWM/MON is the central Warehouse Management Monitor in SAP EWM. It provides real-time visibility into warehouse orders, warehouse tasks, stock levels, physical inventory, and resource management from a single hierarchical tree.',
  },
  {
    id: 'q-2',
    topic: 'Inbound Processing',
    question: 'In SAP S/4HANA Embedded EWM, which transaction processes the replicated Inbound Delivery, posts Goods Receipt, and generates Putaway Warehouse Tasks?',
    options: [
      { value: '/SCWM/PRDI', label: '/SCWM/PRDI', subtitle: 'Maintain Inbound Delivery' },
      { value: 'VL31N', label: 'VL31N', subtitle: 'Create ERP Inbound Delivery' },
      { value: '/SCWM/WAVE', label: '/SCWM/WAVE', subtitle: 'Maintain Waves' },
      { value: '/SCWM/REPL', label: '/SCWM/REPL', subtitle: 'Schedule Replenishment' },
    ],
    correctValue: '/SCWM/PRDI',
    explanation:
      '/SCWM/PRDI is the EWM Inbound Delivery maintenance screen where warehouse operators unload, pack Handling Units, post Goods Receipt, and trigger Putaway Warehouse Tasks.',
  },
  {
    id: 'q-3',
    topic: 'FI-MM Integration',
    question: 'During a standard Goods Receipt (Movement Type 101) for a stock Purchase Order, which OBYC transaction key posts to the GR/IR Clearing Account?',
    options: [
      { value: 'WRX', label: 'WRX', subtitle: 'GR/IR Clearing Account' },
      { value: 'BSX', label: 'BSX', subtitle: 'Inventory Posting' },
      { value: 'PRD', label: 'PRD', subtitle: 'Cost / Price Differences' },
      { value: 'GBB', label: 'GBB', subtitle: 'Offsetting Entry for Inventory Posting' },
    ],
    correctValue: 'WRX',
    explanation:
      'In MIGO 101 Goods Receipt, BSX debits the Inventory Stock G/L Account while WRX credits the GR/IR Clearing Account, which is later cleared during MIRO Invoice Verification.',
  },
  {
    id: 'q-4',
    topic: 'RF & Queue Execution',
    question: 'Which SAP EWM transaction launches the mobile Radio Frequency (RF) gun user interface for paperless putaway and picking?',
    options: [
      { value: '/SCWM/RFUI', label: '/SCWM/RFUI', subtitle: 'Log On to RF Environment' },
      { value: '/SCWM/ADPROD', label: '/SCWM/ADPROD', subtitle: 'Create Ad-Hoc Product Warehouse Task' },
      { value: '/SCWM/PI_CREATE', label: '/SCWM/PI_CREATE', subtitle: 'Create Physical Inventory Document' },
      { value: 'MIGO', label: 'MIGO', subtitle: 'Goods Movement in ERP' },
    ],
    correctValue: '/SCWM/RFUI',
    explanation:
      '/SCWM/RFUI opens the SAP EWM RF Framework terminal screen where warehouse resources log on to a queue, scan Handling Units and Storage Bins, and confirm Warehouse Tasks in real time.',
  },
  {
    id: 'q-5',
    topic: 'Outbound & Waves',
    question: 'What is the primary purpose of Wave Management (/SCWM/WAVE) in SAP EWM outbound processing?',
    options: [
      { value: 'GROUP_PICK', label: 'Group ODO items & release picking', subtitle: 'Consolidate deliveries by route, carrier, or cutoff time' },
      { value: 'CREATE_BIN', label: 'Generate storage bin coordinates', subtitle: 'Mass-create rack locations in /SCWM/LS10' },
      { value: 'POST_INVOICE', label: 'Verify vendor invoices', subtitle: 'Three-way matching in MIRO' },
      { value: 'COUNT_STOCK', label: 'Schedule annual cycle counting', subtitle: 'Physical inventory clearing' },
    ],
    correctValue: 'GROUP_PICK',
    explanation:
      'Waves group Outbound Delivery Order (ODO) items based on attributes like route, carrier, or departure time and release Warehouse Tasks together to optimize floor picking efficiency.',
  },
];

export const FLASHCARDS: FlashcardItem[] = [
  {
    id: 'fc-1',
    module: 'EWM',
    tCode: '/SCWM/MON',
    title: 'Warehouse Management Monitor',
    description: 'Central monitoring tool for warehouse orders, open tasks, bin stock, physical inventory, and resource queues.',
    exampleFlow: 'Open /SCWM/MON → Outbound → Documents → Warehouse Order',
  },
  {
    id: 'fc-2',
    module: 'EWM',
    tCode: '/SCWM/PRDI',
    title: 'Maintain Inbound Delivery',
    description: 'Execute unloading, HU creation, Goods Receipt posting, and Putaway Warehouse Task creation.',
    exampleFlow: 'VL31N (ERP) → Replicates to /SCWM/PRDI → Post GR → Create WT',
  },
  {
    id: 'fc-3',
    module: 'EWM',
    tCode: '/SCWM/RFUI',
    title: 'RF Terminal Interface',
    description: 'Mobile barcode scanning environment for system-guided or manual putaway, picking, and loading.',
    exampleFlow: 'Enter Warehouse WH01 → Resource SYED-RF1 → Inbound → Putaway by HU',
  },
  {
    id: 'fc-4',
    module: 'EWM',
    tCode: '/SCWM/PRDO',
    title: 'Maintain Outbound Delivery Order',
    description: 'Monitor ODO picking status, wave assignment, staging bay, and Goods Issue posting.',
    exampleFlow: 'VL01N (ERP) → /SCWM/PRDO → Pick & Pack → Goods Issue',
  },
  {
    id: 'fc-5',
    module: 'MM',
    tCode: 'ME21N',
    title: 'Create Purchase Order',
    description: 'Single-screen enjoy transaction to issue formal procurement orders referencing vendors or PRs.',
    exampleFlow: 'ME51N (PR) → ME21N (PO) → MIGO (101 GR) → MIRO (Invoice)',
  },
  {
    id: 'fc-6',
    module: 'MM',
    tCode: 'MIGO',
    title: 'Goods Movement',
    description: 'Unified logistics execution transaction for Goods Receipts, Goods Issues, and Transfer Postings.',
    exampleFlow: 'A01 Goods Receipt → R01 Purchase Order → Movement Type 101',
  },
  {
    id: 'fc-7',
    module: 'FI',
    tCode: 'OBYC',
    title: 'MM-FI Automatic Account Determination',
    description: 'Maps valuation class and transaction event keys (BSX, WRX, PRD) to General Ledger accounts.',
    exampleFlow: 'MIGO 101 → Checks Material Valuation Class → Posts BSX & WRX',
  },
  {
    id: 'fc-8',
    module: 'SD',
    tCode: 'VL01N',
    title: 'Create Outbound Delivery',
    description: 'Creates shipping delivery from Sales Order and distributes the delivery to Embedded EWM.',
    exampleFlow: 'VA01 (Sales Order) → VL01N (Delivery) → /SCWM/PRDO (EWM)',
  },
];

export const SANDBOX_INBOUND_STEPS: SandboxStep[] = [
  {
    id: 'sb-1',
    stepNumber: 1,
    tCode: 'ME21N',
    title: 'Verify Purchase Order & Confirmation Key',
    screenZone: 'ERP Purchasing',
    instruction: 'Confirm PO 4500018920 for Plant 1000 / EWM Storage Location AFS1 has Confirmation Control Key 0004 (Inbound Delivery).',
    expectedResult: 'PO is ready for inbound shipping notification.',
    commandPrompt: '/nME23N → PO 4500018920 → Item Detail → Confirmations tab = 0004',
  },
  {
    id: 'sb-2',
    stepNumber: 2,
    tCode: 'VL31N',
    title: 'Create ERP Inbound Delivery',
    screenZone: 'ERP Logistics',
    instruction: 'Generate Inbound Delivery 180004512 referencing PO 4500018920 so S/4HANA triggers qRFC distribution to EWM.',
    expectedResult: 'Inbound Delivery saved & distributed to Warehouse WH01.',
    commandPrompt: '/nVL31N → Vendor 100042 → PO 4500018920 → Save (180004512)',
  },
  {
    id: 'sb-3',
    stepNumber: 3,
    tCode: '/SCWM/PRDI',
    title: 'Open EWM Inbound Delivery & Pack HU',
    screenZone: 'EWM Inbound',
    instruction: 'Inspect replicated delivery in /SCWM/PRDI, assign Door D01, pack 20 EA onto Euro Pallet HU 80000124, and post Goods Receipt.',
    expectedResult: 'Stock status updates to F1 (Unrestricted in Putaway) at GR Zone 9010.',
    commandPrompt: '/n/SCWM/PRDI → Doc 180004512 → Pack HU 80000124 → Click Goods Receipt',
  },
  {
    id: 'sb-4',
    stepNumber: 4,
    tCode: '/SCWM/PRDI',
    title: 'Create Putaway Warehouse Task',
    screenZone: 'EWM Putaway Engine',
    instruction: 'Use Follow-On Functions → Warehouse Task to run Storage Type Search Sequence (PACI = HIGH_RACK → 0010).',
    expectedResult: 'Warehouse Task WT 10009421 created: Source 9010-GR-ZONE → Dest 0010-04-02-B.',
    commandPrompt: 'Follow-On Functions → Warehouse Task → Create + Save',
  },
  {
    id: 'sb-5',
    stepNumber: 5,
    tCode: '/SCWM/RFUI',
    title: 'Confirm Putaway via RF Gun Simulator',
    screenZone: 'RF Mobile Terminal',
    instruction: 'Log on as Resource SYED-RF1, select Queue INB-0010, scan HU 80000124 and verify destination bin 0010-04-02-B.',
    expectedResult: 'Putaway confirmed! Stock type transitions F1 → F2 (Available for Sale) & ERP syncs.',
    commandPrompt: '/n/SCWM/RFUI → Whse WH01 → Res SYED-RF1 → Scan 0010-04-02-B → F1 Confirm',
  },
];

export const INTERVIEW_QAS: InterviewQA[] = [
  {
    id: 'iq-1',
    category: 'SAP EWM',
    question: 'What is the difference between Availability Group 001 (ROD) and 002 (AFS) in SAP EWM?',
    answer:
      'Availability Group 001 (Received on Dock / ROD) maps to stock type F1 while goods are still in Goods Receipt staging (9010) and not yet available for MRP/sales. Once putaway into the final storage bin (0010) completes, Availability Group 002 (Available for Sale / AFS) triggers a posting change from F1 to F2.',
    keyTerms: ['ROD (F1)', 'AFS (F2)', 'Storage Type Role', 'Posting Change'],
  },
  {
    id: 'iq-2',
    category: 'SAP EWM',
    question: 'How does Process-Oriented Storage Control (POSC) differ from Layout-Oriented Storage Control (LOSC)?',
    answer:
      'POSC controls multi-step business process routing such as Unloading (IB01) → Counting/Deconsolidation (IB02) → Final Putaway (IB03). LOSC handles physical layout constraints—like moving a pallet through an Intermediate Pick-Up/Drop-Off (ID-Point) bin before entering a narrow-aisle high rack.',
    keyTerms: ['POSC', 'LOSC', 'External Process Steps', 'ID-Point'],
  },
  {
    id: 'iq-3',
    category: 'FI-MM Integration',
    question: 'Explain the accounting entries posted during MIGO (101) and MIRO for a valuated stock Purchase Order.',
    answer:
      'At Goods Receipt (MIGO 101): Debit Inventory Stock (BSX) and Credit GR/IR Clearing (WRX). At Invoice Verification (MIRO): Debit GR/IR Clearing (WRX) and Credit Vendor Reconciliation Account. Any price difference on a Standard Price (S) material posts to PRD.',
    keyTerms: ['OBYC', 'BSX', 'WRX', 'PRD', 'Three-Way Match'],
  },
  {
    id: 'iq-4',
    category: 'SAP MM',
    question: 'Why did SAP S/4HANA replace XK01/XD01 with Business Partner (BP)?',
    answer:
      'S/4HANA consolidates Customer and Vendor master data into a single Business Partner object via Customer-Vendor Integration (CVI), eliminating duplicate company address data and allowing one partner to hold multiple roles (e.g., FLVN00/FLVN01 for Vendor and FLCU00/FLCU01 for Customer).',
    keyTerms: ['CVI', 'FLVN00', 'FLVN01', 'BUT000'],
  },
];

export const INITIAL_PRACTICE_SCORES: PracticeScoreRow[] = [
  { id: 'ps-1', title: 'SAP EWM Level 1 Practice Scenario Set', mode: 'Scenario Quizzes', date: 'Today, 09:40 AM', score: '88% (44/50)', status: 'Success' },
  { id: 'ps-2', title: 'Warehouse Order & Task T-Codes', mode: 'T-Code Flashcards', date: 'Yesterday', score: '74% (22/30)', status: 'Warning' },
  { id: 'ps-3', title: 'RF Packing & Pick-by-Voice Lab', mode: 'Sandbox Labs', date: '3 days ago', score: '56% (14/25)', status: 'Needs Review' },
  { id: 'ps-4', title: 'Inbound Delivery & Goods Receipt', mode: 'Interview Prep', date: '5 days ago', score: '95% (19/20)', status: 'Success' },
];

export const PROGRESS_WEEKLY_CADENCE = [
  { week: 'W1', hours: 8.5, pctLabel: '100%', heightPct: 70, status: 'done' as const },
  { week: 'W2', hours: 9.0, pctLabel: '105%', heightPct: 75, status: 'teal' as const },
  { week: 'W3', hours: 5.0, pctLabel: '59% (Thu)', heightPct: 42, status: 'current' as const },
  { week: 'W4', hours: 8.0, pctLabel: 'Plan', heightPct: 65, status: 'planned' as const },
  { week: 'W5', hours: 7.5, pctLabel: 'Plan', heightPct: 60, status: 'planned' as const },
  { week: 'W6', hours: 8.0, pctLabel: 'Plan', heightPct: 65, status: 'planned' as const },
];

export const EARNED_BADGES = [
  { id: 'b-1', icon: 'trophy', title: 'ERP Architecture Pioneer', date: 'May 12', subtitle: 'Completed Month 1 Foundations', unlocked: true, accent: 'bg-secondary-fixed text-on-secondary-fixed' },
  { id: 'b-2', icon: 'flame', title: '14-Day Consistency Master', date: 'Today', subtitle: 'Logged 14 consecutive study days', unlocked: true, accent: 'bg-error-container text-on-error-container' },
  { id: 'b-3', icon: 'package', title: 'Storage Bin Navigator', date: 'May 18', subtitle: 'Mastered LS01N & /SCWM/MON', unlocked: true, accent: 'bg-tertiary-fixed text-on-tertiary-fixed' },
  { id: 'b-4', icon: 'zap', title: 'OBYC Master Apprentice', date: 'May 19', subtitle: 'Passed FI-MM integration quiz 95%', unlocked: true, accent: 'bg-secondary-container text-on-secondary-fixed' },
  { id: 'b-5', icon: 'lock', title: 'RF Terminal Pro', date: 'Target: W6', subtitle: 'Complete /SCWM/RFUI simulation', unlocked: false, accent: 'bg-surface-dim text-on-surface-variant' },
  { id: 'b-6', icon: 'lock', title: 'EWM Level 1 Foundations Completed', date: 'Target: W12', subtitle: 'Complete the final source-grounded practice set', unlocked: false, accent: 'bg-surface-dim text-on-surface-variant' },
];

export const STUDY_HEATMAP_WEEKS = [
  [
    { day: 'Mon May 5', hours: 0.5, level: 1 },
    { day: 'Tue May 6', hours: 0.8, level: 1 },
    { day: 'Wed May 7', hours: 1.5, level: 2 },
    { day: 'Thu May 8', hours: 1.5, level: 2 },
    { day: 'Fri May 9', hours: 2.5, level: 3 },
    { day: 'Sat May 10', hours: 2.2, level: 3 },
    { day: 'Sun May 11', hours: 1.0, level: 1 },
  ],
  [
    { day: 'Mon May 12', hours: 1.5, level: 2 },
    { day: 'Tue May 13', hours: 2.4, level: 3 },
    { day: 'Wed May 14', hours: 2.0, level: 3 },
    { day: 'Thu May 15', hours: 1.8, level: 2 },
    { day: 'Fri May 16', hours: 3.0, level: 4 },
    { day: 'Sat May 17', hours: 2.0, level: 3 },
    { day: 'Sun May 18', hours: 1.2, level: 2 },
  ],
  [
    { day: 'Mon May 19', hours: 2.1, level: 3 },
    { day: 'Tue May 20', hours: 2.0, level: 3 },
    { day: 'Wed May 21', hours: 2.8, level: 4 },
    { day: 'Thu May 22 (Today)', hours: 1.5, level: 3, isToday: true },
    { day: 'Fri May 23', hours: 0, level: 0 },
    { day: 'Sat May 24', hours: 0, level: 0 },
    { day: 'Sun May 25', hours: 0, level: 0 },
  ],
  [
    { day: 'Mon May 26', hours: 0, level: 0 },
    { day: 'Tue May 27', hours: 0, level: 0 },
    { day: 'Wed May 28', hours: 0, level: 0 },
    { day: 'Thu May 29', hours: 0, level: 0 },
    { day: 'Fri May 30', hours: 0, level: 0 },
    { day: 'Sat May 31', hours: 0, level: 0 },
    { day: 'Sun Jun 1', hours: 0, level: 0 },
  ],
];

export const DIAGNOSTIC_DOMAINS = [
  { id: 'd1', label: '1. Warehouse Structure & Master Data', score: 92, color: 'bg-tertiary' },
  { id: 'd2', label: '2. Inbound Process & /SCWM/PRDI', score: 80, color: 'bg-primary' },
  { id: 'd3', label: '3. Putaway Rules & Storage Bin Search', score: 70, color: 'bg-primary-container' },
  { id: 'd4', label: '4. Outbound Waves & Picking Waves', score: 40, color: 'bg-secondary' },
  { id: 'd5', label: '5. Physical Inventory & Cycle Counting', score: 30, color: 'bg-secondary' },
];

export interface CustomFlashcard {
  id: string;
  module: 'EWM' | 'MM' | 'FI' | 'SD' | 'Basis';
  tCode: string;
  title: string;
  description: string;
  exampleFlow: string;
  createdAt: string;
  isCustom: true;
}

export type NoteCategory =
  | 'SAP EWM'
  | 'SAP MM'
  | 'Arabic'
  | 'German'
  | 'AI / ML'
  | 'Web Dev'
  | 'General';

export interface NoteChecklistItem {
  id: string;
  text: string;
  subtitle?: string;
  done: boolean;
}

export interface StudyNote {
  id: string;
  title: string;
  module: 'EWM' | 'MM' | 'FI' | 'SD' | 'Basis' | 'General';
  category?: NoteCategory;
  tCodes: string;
  content: string;
  updatedAt: string;
  pinned?: boolean;
  bookmarked?: boolean;
  proTip?: string;
  codeSnippet?: string;
  checklist?: NoteChecklistItem[];
  showStorageComparisonTable?: boolean;
  tags?: string[];
  revisions?: number;
}

export interface FocusSessionLog {
  id: string;
  mode: 'Pomodoro' | 'Deep Work' | 'Custom';
  durationMinutes: number;
  moduleTag: string;
  completedAt: string;
}

export interface EwmFlowStage {
  id: string;
  code: string;
  zone: string;
  locationCode: string;
  huId: string;
  detail: string;
  stockType: string;
  taskStatus: string;
}

export const EWM_INBOUND_FLOW_STAGES: EwmFlowStage[] = [
  {
    id: 'inb-1',
    code: 'VL31N',
    zone: 'ERP Inbound Delivery',
    locationCode: 'ERP → qRFC',
    huId: 'ASN-180004512',
    detail: 'PO 4500018920 with Conf. Control 0004 generates Inbound Delivery & replicates to EWM WH01.',
    stockType: 'In Transit',
    taskStatus: 'IDN Distributed',
  },
  {
    id: 'inb-2',
    code: '/SCWM/PRDI',
    zone: 'GR Zone (9010)',
    locationCode: 'DOOR-01 → 9010',
    huId: 'HU 80000124',
    detail: 'Truck arrives at Door 01. Pallet packed into HU 80000124 and Goods Receipt posted.',
    stockType: 'F1 (ROD)',
    taskStatus: 'GR Posted',
  },
  {
    id: 'inb-3',
    code: 'POSC / Decon',
    zone: 'Deconsolidation (8010)',
    locationCode: 'IB01 → IB02',
    huId: 'HU 80000124-A',
    detail: 'Mixed pallet split at Deconsolidation work center based on PACI & Consolidation Group.',
    stockType: 'F1 (ROD)',
    taskStatus: 'WT Open (IB03)',
  },
  {
    id: 'inb-4',
    code: '/SCWM/RFUI',
    zone: 'RF Queue INB-0010',
    locationCode: 'Aisle 04 → Stack 02',
    huId: 'HU 80000124-A',
    detail: 'Resource SYED-RF1 scans HU barcode & verification field on RF gun during physical travel.',
    stockType: 'In Putaway',
    taskStatus: 'RF Active',
  },
  {
    id: 'inb-5',
    code: '/SCWM/MON',
    zone: 'High Rack (0010-04-02-B)',
    locationCode: 'Bin 0010-04-02-B',
    huId: 'HU 80000124-A',
    detail: 'Putaway confirmed! Availability Group 002 triggers posting change F1 (ROD) → F2 (AFS).',
    stockType: 'F2 (AFS)',
    taskStatus: 'Confirmed & Synced',
  },
];

export const EWM_OUTBOUND_FLOW_STAGES: EwmFlowStage[] = [
  {
    id: 'out-1',
    code: 'VA01 → VL01N',
    zone: 'ERP Sales & Delivery',
    locationCode: 'ERP → ODO',
    huId: 'SO 100492 → 80009120',
    detail: 'Customer order scheduled and Outbound Delivery distributed via qRFC to EWM as an ODO.',
    stockType: 'F2 (Reserved)',
    taskStatus: 'ODO Created',
  },
  {
    id: 'out-2',
    code: '/SCWM/WAVE',
    zone: 'Wave Management',
    locationCode: 'Wave #4092',
    huId: 'Pick-HU 900018',
    detail: 'ODO items grouped by carrier & departure time; Wave released to generate Picking WTs.',
    stockType: 'F2 (Allocated)',
    taskStatus: 'Wave Released',
  },
  {
    id: 'out-3',
    code: '/SCWM/RFUI',
    zone: 'FIFO Picking (0010/0050)',
    locationCode: 'Bin → Pick-HU',
    huId: 'Pick-HU 900018',
    detail: 'Picker scans source bin & confirms FIFO quantity into shipping Pick-HU via RF queue.',
    stockType: 'Picked',
    taskStatus: 'Pick Confirmed',
  },
  {
    id: 'out-4',
    code: '/SCWM/PACK',
    zone: 'Packing Work Center (8030)',
    locationCode: 'PACK-01',
    huId: 'Ship-HU 900018-C',
    detail: 'Items weighed, packed into carton Ship-HU, and shipping label printed.',
    stockType: 'Packed',
    taskStatus: 'HU Closed',
  },
  {
    id: 'out-5',
    code: '/SCWM/PRDO',
    zone: 'GI Staging (9020) → Door',
    locationCode: '9020-BAY03 → Truck',
    huId: 'Ship-HU 900018-C',
    detail: 'HU loaded at Door, Goods Issue posted in /SCWM/PRDO, triggering ERP PGI & VF01 billing.',
    stockType: 'Issued (GI)',
    taskStatus: 'GI Completed',
  },
];

export const SANDBOX_OUTBOUND_STEPS: SandboxStep[] = [
  {
    id: 'sbo-1',
    stepNumber: 1,
    tCode: 'VA01',
    title: 'Create Customer Sales Order',
    screenZone: 'ERP Sales',
    instruction: 'Verify Sales Order 100492 for Customer C-1040, Plant 1000, Shipping Point 1000 (EWM Managed).',
    expectedResult: 'Sales Order confirmed with availability check pass.',
    commandPrompt: '/nVA03 → Order 100492 → Schedule Lines confirmed',
  },
  {
    id: 'sbo-2',
    stepNumber: 2,
    tCode: 'VL01N',
    title: 'Create & Distribute Outbound Delivery',
    screenZone: 'ERP Shipping',
    instruction: 'Create Outbound Delivery 80009120 from Sales Order 100492 to replicate an ODO into EWM WH01.',
    expectedResult: 'Delivery 80009120 distributed to EWM /SCWM/PRDO.',
    commandPrompt: '/nVL01N → Shipping Point 1000 → Order 100492 → Save',
  },
  {
    id: 'sbo-3',
    stepNumber: 3,
    tCode: '/SCWM/WAVE',
    title: 'Release Wave & Generate Pick Tasks',
    screenZone: 'EWM Wave Engine',
    instruction: 'Assign ODO 80009120 to Wave 4092 and click Release to create FIFO picking Warehouse Tasks.',
    expectedResult: 'Warehouse Order WO 2000412 and Pick WT created.',
    commandPrompt: '/n/SCWM/WAVE → Wave 4092 → Release',
  },
  {
    id: 'sbo-4',
    stepNumber: 4,
    tCode: '/SCWM/PACK',
    title: 'Pack Picked Stock into Shipping Carton',
    screenZone: 'Packing Work Center',
    instruction: 'Confirm RF pick into Pick-HU 900018, weigh at Work Center PACK-01, and close Shipping HU.',
    expectedResult: 'Shipping HU packed and routed to GI Staging Bay 9020-BAY03.',
    commandPrompt: '/n/SCWM/PACK → Work Center PACK-01 → Close HU',
  },
  {
    id: 'sbo-5',
    stepNumber: 5,
    tCode: '/SCWM/PRDO',
    title: 'Post Goods Issue & Sync Billing',
    screenZone: 'EWM Outbound',
    instruction: 'Verify loading completion at Staging Area 9020 and click Goods Issue in /SCWM/PRDO.',
    expectedResult: 'PGI posted! Stock decremented in ERP & ready for VF01 billing.',
    commandPrompt: '/n/SCWM/PRDO → ODO 80009120 → Click Goods Issue',
  },
];

export interface EwmExplainerScene {
  id: string;
  sceneNumber: number;
  label: string;
  pretitle: string;
  title: string;
  subtitle: string;
  caption: string;
  narration: string;
  durationSec: number;
  keyTcodes: string[];
}

export const EWM_EXPLAINER_SCENES: EwmExplainerScene[] = [
  {
    id: 'scene-1',
    sceneNumber: 1,
    label: '01 / 07 · INTRODUCTION & DEPLOYMENT',
    pretitle: 'SAP S/4HANA Logistics',
    title: 'What is SAP EWM & Deployment Options',
    subtitle: 'High-volume automation, granular bin tracking & HU optimization',
    caption: 'SAP EWM supports both S/4HANA Embedded (zero latency) and Decentralized 24/7 hub deployments.',
    narration:
      'Welcome to the SAP Extended Warehouse Management Masterclass. Unlike basic Inventory Management in MM, SAP EWM delivers high-volume automation, granular bin tracking, and handling unit optimization. In SAP S/4HANA, you can run Embedded EWM with zero latency, or deploy Decentralized EWM for mission-critical twenty-four-seven logistics hubs.',
    durationSec: 12,
    keyTcodes: ['S/4HANA Embedded', 'Decentralized EWM'],
  },
  {
    id: 'scene-2',
    sceneNumber: 2,
    label: '02 / 07 · WAREHOUSE STRUCTURE',
    pretitle: 'Physical Hierarchy',
    title: '5-Tier EWM Warehouse Topology',
    subtitle: 'Warehouse Number → Storage Type → Section → Storage Bin → Quant',
    caption: 'Hierarchical Architecture: Warehouse Number (WH01) → Storage Type (0010) → Section → Storage Bin → Quant.',
    narration:
      'Let us explore the organizational structure of SAP EWM. At the top is the physical Warehouse Number. Underneath, we define Storage Types such as high-racks or bulk areas, subdivided into Storage Sections. Storage Bins represent the exact physical coordinates on the floor, while Quants track specific batches of material sitting in each bin.',
    durationSec: 13,
    keyTcodes: ['/SCWM/LS01', '/SCWM/LS10', '/SCWM/LGNU'],
  },
  {
    id: 'scene-3',
    sceneNumber: 3,
    label: '03 / 07 · MASTER DATA & INTEGRATION',
    pretitle: 'Integration Mechanics',
    title: 'Master Data & Core Integration',
    subtitle: 'Connecting ERP Foundations synchronously to EWM Logic',
    caption: 'Master Data Foundation: Business Partners (BP), Warehouse Product Master (/SCWM/MAT1), and Packaging Specs.',
    narration:
      'Seamless master data integration bridges ERP to warehouse operations. Business partners define suppliers and carriers. The Warehouse Product Master in SCWM MAT1 controls putaway and removal indicators. Finally, Packaging Specifications dictate handling unit limits and automatic palletization.',
    durationSec: 12,
    keyTcodes: ['BP', '/SCWM/MAT1', '/SCWM/PACKSPEC'],
  },
  {
    id: 'scene-4',
    sceneNumber: 4,
    label: '04 / 07 · INBOUND PROCESS FLOW',
    pretitle: 'Warehouse Execution',
    title: 'Inbound Process Flow (PO to Putaway)',
    subtitle: 'End-to-End Receiving, Deconsolidation & Directed Putaway',
    caption: 'Inbound Pipeline: PO (ME21N) → Inbound Delivery (VL31N) → /SCWM/PRDI GR → Decon/POSC → Putaway WT.',
    narration:
      'In the inbound cycle, a Purchase Order creates an Inbound Delivery via VL31N. When trucks arrive at the dock, Goods Receipt is posted in SCWM PRDI. Mixed pallets route through deconsolidation, and directed warehouse tasks guide the forklift into the destination storage bin.',
    durationSec: 13,
    keyTcodes: ['ME21N', 'VL31N', '/SCWM/PRDI'],
  },
  {
    id: 'scene-5',
    sceneNumber: 5,
    label: '05 / 07 · OUTBOUND PROCESS FLOW',
    pretitle: 'Fulfillment & Shipping',
    title: 'Outbound Process Flow (SO to Goods Issue)',
    subtitle: 'From Customer Demand & Waves to Packing & PGI',
    caption: 'Outbound Fulfillment: Sales Order → Outbound Delivery (/SCWM/PRDO) → /SCWM/WAVE → RF Picking → /SCWM/PACK → GI.',
    narration:
      'Outbound logistics starts when a Sales Order generates an Outbound Delivery Order in SCWM PRDO. Demand is grouped into Waves for optimized picking. Pickers use RF guns to retrieve goods via FIFO, followed by packing, staging, and posting Goods Issue.',
    durationSec: 13,
    keyTcodes: ['VL01N', '/SCWM/WAVE', '/SCWM/PACK', '/SCWM/PRDO'],
  },
  {
    id: 'scene-6',
    sceneNumber: 6,
    label: '06 / 07 · INTERNAL MOVES & RF FRAMEWORK',
    pretitle: 'Shopfloor Mobility',
    title: 'Internal Logistics & RF Gun Execution',
    subtitle: 'POSC/LOSC Routing, Replenishment & /SCWM/RFUI',
    caption: 'Shopfloor Operations: Storage Control (POSC & LOSC), Replenishment (/SCWM/REPL), and Mobile RF (/SCWM/RFUI).',
    narration:
      'Internal operations keep the warehouse flowing. Process-Oriented and Layout-Oriented Storage Control automate multi-step routing. Automatic replenishment refills forward picking bins, while the mobile RF framework in SCWM RFUI drives paperless barcode confirmation.',
    durationSec: 12,
    keyTcodes: ['/SCWM/REPL', '/SCWM/ADPROD', '/SCWM/RFUI'],
  },
  {
    id: 'scene-7',
    sceneNumber: 7,
    label: '07 / 07 · ESSENTIAL T-CODES CHEAT SHEET',
    pretitle: 'SAP Help Reference',
    title: 'Essential EWM T-Codes',
    subtitle: "Syed's Daily Operational Command Center",
    caption: 'Critical Commands: /SCWM/MON (Cockpit), /SCWM/PRDI (Inbound), /SCWM/PRDO (Outbound), /SCWM/RFUI (Mobile).',
    narration:
      'Use SAP Help to verify the transactions available in the selected S/4HANA release and system role. SCWM MON provides warehouse monitoring, PRDI supports inbound delivery processing, PRDO supports outbound delivery processing, and RFUI supports RF execution.',
    durationSec: 11,
    keyTcodes: ['/SCWM/MON', '/SCWM/PRDI', '/SCWM/PRDO', '/SCWM/RFUI', '/SCWM/LS01', '/SCWM/MAT1'],
  },
];

export type ResourceCategory =
  | 'sap-ewm'
  | 'arabic'
  | 'german'
  | 'ai-ml'
  | 'web-dev'
  | 'coding-practice';

export interface CuratedResource {
  id: string;
  domain: string;
  provider: string;
  title: string;
  description: string;
  category: ResourceCategory;
  difficulty: string;
  accessLabel: string;
  formatLabel: string;
  footerTag: string;
  ctaLabel: string;
  url: string;
  bookmarked: boolean;
  isOfficialDoc?: boolean;
  isCustom?: boolean;
}

export const INITIAL_RESOURCES: CuratedResource[] = [
  {
    id: 'res-1',
    domain: 'help.sap.com',
    provider: 'SAP Help Portal',
    title: 'Extended Warehouse Management: SAP Help Portal',
    description:
      'Official SAP documentation for the selected S/4HANA release: deployment options, warehouse structures, stock and warehouse master data, goods movements, RF, monitoring, and ERP integration.',
    category: 'sap-ewm',
    difficulty: 'Beginner',
    accessLabel: 'Free Docs',
    formatLabel: 'Official Documentation',
    footerTag: 'SAP Help • Current release',
    ctaLabel: 'Open Resource',
    url: 'https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/9832125c23154a179bfa1784cdc9577a',
    bookmarked: true,
    isOfficialDoc: true,
  },
  {
    id: 'res-2',
    domain: 'community.sap.com',
    provider: 'SAP Community Wiki',
    title: 'SAP Community: EWM Monitor and Storage Bin Discussion',
    description:
      'Community discussions may explain implementation patterns and troubleshooting. Verify configuration names, nodes, and behavior against SAP Help for the exact release.',
    category: 'sap-ewm',
    difficulty: 'Intermediate',
    accessLabel: 'Free Wiki',
    formatLabel: 'Cheatsheet',
    footerTag: 'Community reference',
    ctaLabel: 'Open Resource',
    url: 'https://community.sap.com/t5/supply-chain-management-blogs-by-sap/bg-p/scm-blogs',
    bookmarked: true,
    isOfficialDoc: false,
  },
  {
    id: 'res-3',
    domain: 'sap-press.com',
    provider: 'Rheinwerk SAP Press',
    title: 'SAP Press: Inbound Processing and Putaway Learning Reference',
    description:
      'Third-party reference material that can supplement official documentation. Match its edition and examples to the learner’s EWM release and configuration.',
    category: 'sap-ewm',
    difficulty: 'Intermediate',
    accessLabel: 'Free Chapter',
    formatLabel: 'Guide & Diagrams',
    footerTag: 'Third-party reference',
    ctaLabel: 'Read Guide',
    url: 'https://www.sap-press.com/warehouse-management-with-sap-ewm_5265/',
    bookmarked: false,
    isOfficialDoc: false,
  },
  {
    id: 'res-4',
    domain: 'madinaharabic.com',
    provider: 'Al-Madinah Online',
    title: 'Madinah Arabic Course Audio Companion & Verb Conjugator',
    description:
      'Interactive drill portal pairing Dr. V. Abdur Rahim’s classical grammar units with native audio pronunciations, nominal sentence breakdown, and noun-case identifiers.',
    category: 'arabic',
    difficulty: 'Beginner',
    accessLabel: '100% Free',
    formatLabel: 'Interactive Audio',
    footerTag: 'Audio Included',
    ctaLabel: 'Start Drill',
    url: 'https://www.madinaharabic.com/arabic-language-course/lessons/',
    bookmarked: true,
  },
  {
    id: 'res-5',
    domain: 'learning.aljazeera.net',
    provider: 'Al Jazeera Learning',
    title: 'Modern Standard Arabic (MSA) Media Vocabulary & Listening Lab',
    description:
      'Curated graded news stories with synchronized transcripts, interactive glossaries, and comprehension quizzes tailored for Syed’s level 1 transition to fluency.',
    category: 'arabic',
    difficulty: 'Intermediate',
    accessLabel: 'Free Portal',
    formatLabel: 'Video Series',
    footerTag: 'Bilingual Script',
    ctaLabel: 'Watch Episodes',
    url: 'https://learning.aljazeera.net/en',
    bookmarked: false,
  },
  {
    id: 'res-6',
    domain: 'learngerman.dw.com',
    provider: 'Deutsche Welle',
    title: 'Nicos Weg: Interactive A1 Telenovela & Grammar Engine',
    description:
      'The gold standard German A1 course following Nico through real-world scenarios in Germany, complete with pronunciation drills, grammar tables, and CEFR progress tests.',
    category: 'german',
    difficulty: 'Beginner A1',
    accessLabel: 'Free Full Course',
    formatLabel: 'Interactive Video',
    footerTag: 'Goethe Aligned',
    ctaLabel: 'Resume A1.3',
    url: 'https://learngerman.dw.com/en/nicos-weg/c-36519789',
    bookmarked: true,
  },
  {
    id: 'res-7',
    domain: 'ankiweb.net',
    provider: 'AnkiWeb Shared',
    title: 'Top 1,000 High-Frequency German Words & Logistics Terms',
    description:
      'Spaced repetition deck optimized with native German audio, sample sentences, and special tags for supply chain vocabulary (Lager, Einlagerung, Wareneingang).',
    category: 'german',
    difficulty: 'Beginner',
    accessLabel: 'Open Deck',
    formatLabel: 'Spaced Repetition',
    footerTag: 'SRS Compatible',
    ctaLabel: 'Browse Deck',
    url: 'https://ankiweb.net/shared/decks',
    bookmarked: false,
  },
  {
    id: 'res-8',
    domain: 'deeplearning.ai',
    provider: 'DeepLearning.AI',
    title: 'LangChain & Retrieval Augmented Generation (RAG) for Systems',
    description:
      'Taught by Harrison Chase & Andrew Ng. Construct production enterprise assistants capable of answering complex queries over PDF manuals and SAP architecture sheets.',
    category: 'ai-ml',
    difficulty: 'Advanced',
    accessLabel: 'Free Lab',
    formatLabel: 'Hands-on Sandbox',
    footerTag: 'Includes Jupyter',
    ctaLabel: 'Launch Lab',
    url: 'https://www.deeplearning.ai/short-courses/',
    bookmarked: true,
  },
  {
    id: 'res-9',
    domain: 'developer.mozilla.org',
    provider: 'MDN Web Docs',
    title: 'CSS Grid, Flexbox & Enterprise Responsive Layout Deep Dive',
    description:
      'In-depth guide with interactive visual editors to understand fluid grid systems, subgrid alignments, container queries, and responsive web patterns for dashboard UIs.',
    category: 'web-dev',
    difficulty: 'Beginner',
    accessLabel: 'Open Web Docs',
    formatLabel: 'Interactive Spec',
    footerTag: 'W3C Canonical',
    ctaLabel: 'Explore Docs',
    url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout',
    bookmarked: false,
    isOfficialDoc: true,
  },
  {
    id: 'res-10',
    domain: 'exercism.org',
    provider: 'Exercism Track',
    title: 'Exercism: JavaScript, Python & Data Structures Practice Track',
    description:
      'Test-driven algorithmic challenges with human mentor code reviews. Essential for strengthening logic foundations before tackling enterprise ABAP/JavaScript extensions.',
    category: 'coding-practice',
    difficulty: 'Intermediate',
    accessLabel: 'Free & Open Source',
    formatLabel: 'Mentored Exercises',
    footerTag: 'Mentor Feedback',
    ctaLabel: 'Solve Exercises',
    url: 'https://exercism.org',
    bookmarked: false,
  },
];

export interface ModuleExplainerScene {
  id: string;
  sceneNumber: number;
  label: string;
  pillText: string;
  title: string;
  subtitle: string;
  caption: string;
  narration: string;
  durationSec: number;
  keyTcodes: string[];
}

export const MM_EXPLAINER_SCENES: ModuleExplainerScene[] = [
  {
    id: 'mm-scene-1',
    sceneNumber: 1,
    label: '01 / 08 · WHAT IS SAP MM',
    pillText: 'ENTERPRISE LOGISTICS CORE',
    title: 'What is SAP MM?',
    subtitle: 'Materials Management: Procurement, Stock Accuracy & Supplier Payments',
    caption: 'SAP MM automates purchasing, inventory control, and 3-way invoice verification across the enterprise.',
    narration:
      'Welcome back to Learning Hub for Syed! What is SAP MM? SAP Materials Management is the core logistics engine that automates procurement, inventory control, and invoice verification across the global enterprise.',
    durationSec: 11,
    keyTcodes: ['MM01', 'ME21N', 'MIGO'],
  },
  {
    id: 'mm-scene-2',
    sceneNumber: 2,
    label: '02 / 08 · BUSINESS PROBLEM',
    pillText: 'THE REAL-WORLD PROBLEM',
    title: 'Disconnected Logistics vs. SAP MM Precision',
    subtitle: 'Eliminating phantom inventory, rogue spend & double-paid vendor bills',
    caption: 'SAP MM enforces Purchase Orders, MRP reorder triggers, and real-time FI General Ledger valuation.',
    narration:
      'Imagine a factory stalling because critical bolts never arrived, while warehouses overflow with obsolete stock! SAP MM ends rogue purchasing and phantom inventory by synchronizing purchasing, stock levels, and vendor payables in real time.',
    durationSec: 12,
    keyTcodes: ['OBYC', 'MD04', 'MIRO'],
  },
  {
    id: 'mm-scene-3',
    sceneNumber: 3,
    label: '03 / 08 · KEY SUB-COMPONENTS',
    pillText: 'ARCHITECTURE PILLARS',
    title: '4 Core MM Sub-Components',
    subtitle: 'MM-PUR · MM-IM · MM-IV · MM-CBP',
    caption: 'Purchasing (MM-PUR), Inventory Mgmt (MM-IM), Invoice Verification (MM-IV), and Consumption Planning (MM-CBP).',
    narration:
      'SAP MM is powered by four specialized pillars: Purchasing handles vendor RFQs and POs; Inventory Management tracks stock movements; Invoice Verification validates billing; and Consumption-Based Planning automates reorder points.',
    durationSec: 12,
    keyTcodes: ['ME41', 'MIGO', 'MIRO', 'MD01N'],
  },
  {
    id: 'mm-scene-4',
    sceneNumber: 4,
    label: '04 / 08 · PROCURE-TO-PAY FLOW',
    pillText: 'CORE LOGISTICS CYCLE',
    title: 'Procure-to-Pay (P2P) 5-Step Flow',
    subtitle: 'Standard end-to-end operational chain in every SAP ERP system',
    caption: 'PR (ME51N) → PO (ME21N) → Goods Receipt (MIGO 101) → 3-Way Match (MIRO) → Payment (F110).',
    narration:
      'Here is the legendary Procure-to-Pay cycle: A Purchase Requisition creates demand, converted into a Purchase Order. When goods arrive, post Goods Receipt with MIGO 101. Then, MIRO matches the three-way invoice before Finance releases payment.',
    durationSec: 13,
    keyTcodes: ['ME51N', 'ME21N', 'MIGO', 'MIRO'],
  },
  {
    id: 'mm-scene-5',
    sceneNumber: 5,
    label: '05 / 08 · ORG STRUCTURE & MASTER DATA',
    pillText: 'FOUNDATIONS',
    title: 'Org Structure & Master Data Pillars',
    subtitle: 'Client → Company Code → Plant → Storage Location & Purchasing Org',
    caption: 'Built on Material Master (MM01), unified Business Partner (BP), Info Records (ME11), and Source List (ME01).',
    narration:
      'The MM organizational structure cascades from Client and Company Code to Plant, Storage Location, and Purchasing Organization. Its foundation is built on the Material Master, Business Partner vendor records, and purchasing info records.',
    durationSec: 13,
    keyTcodes: ['OX10', 'MM01', 'BP', 'ME11'],
  },
  {
    id: 'mm-scene-6',
    sceneNumber: 6,
    label: '06 / 08 · MODULE INTEGRATIONS',
    pillText: 'ENTERPRISE ECOSYSTEM',
    title: 'MM Cross-Module Integrations',
    subtitle: 'Connecting Finance (FI), Sales (SD), Production (PP), and SAP EWM',
    caption: 'OBYC automatic postings link MM to FI, STOs to SD, BOM/MRP to PP, and Inbound Deliveries to EWM.',
    narration:
      'MM connects seamlessly across SAP: In FI, automatic account determination via OBYC records inventory value. In SD, stock transport orders supply customer demand. In PP, MRP consumes raw parts, while SAP EWM takes over advanced warehouse execution.',
    durationSec: 13,
    keyTcodes: ['OBYC', 'VL31N', '/SCWM/PRDI'],
  },
  {
    id: 'mm-scene-7',
    sceneNumber: 7,
    label: '07 / 08 · ESSENTIAL T-CODES',
    pillText: 'CHEAT SHEET',
    title: 'Top SAP MM T-Codes',
    subtitle: 'Essential transaction codes for Level 1 operational readiness',
    caption: 'Daily command set: MM01/MM03, ME21N/ME23N, MIGO (101/311), MIRO, and MD04.',
    narration:
      'Memorize these daily operational T-codes: MM01 to create materials, ME21N for purchase orders, MIGO for all goods movements, MIRO for invoice matching, and MD04 to view real-time stock requirements.',
    durationSec: 11,
    keyTcodes: ['MM01', 'ME21N', 'MIGO', 'MIRO', 'MD04'],
  },
  {
    id: 'mm-scene-8',
    sceneNumber: 8,
    label: '08 / 08 · RECAP & NEXT STEPS',
    pillText: 'MODULE COMPLETE',
    title: 'Master SAP MM with Syed!',
    subtitle: 'Ready to bridge SAP MM into Sales (SD) & Warehouse Execution (EWM)',
    caption: 'Continue from MM foundations to Inbound Delivery handshakes (VL31N → /SCWM/PRDI) in SAP EWM.',
    narration:
      'Congratulations Syed! You have mastered the fundamentals of SAP Materials Management. Save your study notes and get ready for our next deep-dive into SAP Sales, Distribution, and EWM!',
    durationSec: 10,
    keyTcodes: ['VL31N', '/SCWM/PRDI'],
  },
];

export const HR_EXPLAINER_SCENES: ModuleExplainerScene[] = [
  {
    id: 'hr-scene-1',
    sceneNumber: 1,
    label: '01 / 06 · HIRE-TO-RETIRE OVERVIEW',
    pillText: 'SAP HR (HCM) MASTERCLASS',
    title: 'SAP HR (HCM): Hire-to-Retire Masterclass',
    subtitle: 'Organizational Management, Personnel Administration, Time & Payroll',
    caption: 'SAP HCM unifies workforce structure, time-bound Infotypes, payroll accounting, and warehouse labor links.',
    narration:
      'Welcome to SAP Human Capital Management, the Hire-to-Retire Masterclass in Learning Hub for Syed. Discover how SAP structures employees, tracks time, runs compliant payroll, and feeds warehouse processor records into SAP EWM.',
    durationSec: 11,
    keyTcodes: ['PA30', 'PPOME', 'PT60'],
  },
  {
    id: 'hr-scene-2',
    sceneNumber: 2,
    label: '02 / 06 · ENTERPRISE & PERSONNEL STRUCTURE',
    pillText: 'ORG FOUNDATION',
    title: 'Enterprise & Personnel Structure',
    subtitle: 'Company Code · Personnel Area · Subarea · Employee Group & Subgroup',
    caption: 'Maps legal entities (FI Company Code) to operational facilities (Personnel Area) and shift groups.',
    narration:
      'The Enterprise Structure anchors employees to legal Company Codes and physical Personnel Areas, while the Personnel Structure segments active staff, trainees, salaried managers, and hourly warehouse shifts.',
    durationSec: 12,
    keyTcodes: ['PA20', 'PA30', 'SPRO'],
  },
  {
    id: 'hr-scene-3',
    sceneNumber: 3,
    label: '03 / 06 · ORGANIZATIONAL MANAGEMENT',
    pillText: 'ORG CHART ENGINE',
    title: 'Organizational Management (PPOME)',
    subtitle: 'Org Units (O) · Jobs (C) · Positions (S) · Persons (P)',
    caption: 'Object-based Org Charts separate lasting Positions from the individual Holders occupying them.',
    narration:
      'In Organizational Management transaction PPOME, Organizational Units house Positions linked to Jobs and Cost Centers, allowing reporting lines to survive employee transfers cleanly.',
    durationSec: 12,
    keyTcodes: ['PPOME', 'PO13', 'KS01'],
  },
  {
    id: 'hr-scene-4',
    sceneNumber: 4,
    label: '04 / 06 · INFOTYPES & PA30',
    pillText: 'PERSONNEL ADMINISTRATION',
    title: 'Time-Bound Infotypes (PA30 / PA40)',
    subtitle: 'IT0000 Actions · IT0001 Org Assignment · IT0002 Personal · IT0008 Basic Pay',
    caption: 'Every employee record carries Begda and Endda validity dates preserving full historical audit trails.',
    narration:
      'Personnel Administration stores every employee attribute inside four-digit Infotypes in PA30, from Organizational Assignment 0001 to Basic Pay 0008, each stamped with exact effective start and end dates.',
    durationSec: 12,
    keyTcodes: ['PA30', 'PA40', 'PA20'],
  },
  {
    id: 'hr-scene-5',
    sceneNumber: 5,
    label: '05 / 06 · TIME & PAYROLL ENGINE',
    pillText: 'EXECUTION & FI SYNC',
    title: 'Time Evaluation (PT60) & Payroll (PC00)',
    subtitle: 'Shift attendance, overtime quotas, gross-to-net pay & FI G/L posting',
    caption: 'Approved time pairs feed Payroll schemas, posting salary expenses and liabilities automatically to FI.',
    narration:
      'Time Management captures attendance and leave quotas in Infotype 2001 and evaluates them via PT60, feeding gross-to-net calculations in Payroll before posting wage G/L totals directly into SAP FI.',
    durationSec: 12,
    keyTcodes: ['PT60', 'CAT2', 'PC00'],
  },
  {
    id: 'hr-scene-6',
    sceneNumber: 6,
    label: '06 / 06 · HCM TO EWM LABOR LINK',
    pillText: 'WAREHOUSE SYNERGY',
    title: 'EWM Labor Management & Processors',
    subtitle: 'PA30 PERNR → S/4HANA Business Partner → /SCWM/PRR1 Processor',
    caption: 'Employee master records synchronize to Business Partners so EWM tracks engineered labor productivity.',
    narration:
      'For warehouse operations, HCM connects directly to SAP EWM: employee personnel numbers map to Business Partners and EWM Processors in SCWM PRR1, enabling real-time Labor Management and RF queue productivity tracking.',
    durationSec: 11,
    keyTcodes: ['PA30', 'BP', '/SCWM/PRR1'],
  },
];

export type ScheduleTrack = 'sap-ewm' | 'arabic' | 'german' | 'ai-web' | 'prayer';

export interface ScheduleBlock {
  id: string;
  timeRange: string;
  durationMins: number;
  title: string;
  description: string;
  track: ScheduleTrack;
  tagLabel: string;
  done: boolean;
  isActiveNow?: boolean;
  elapsedMins?: number;
  isDualSplit?: boolean;
  subSlotA?: {
    timeRange: string;
    title: string;
    description: string;
    tagLabel: string;
    done: boolean;
  };
  subSlotB?: {
    timeRange: string;
    title: string;
    description: string;
    tagLabel: string;
    done: boolean;
  };
  isCustom?: boolean;
}

export interface PrayerTimingItem {
  id: string;
  name: string;
  time: string;
  status: 'done' | 'info' | 'next' | 'upcoming';
}

export const PRAYER_TIMINGS_DATA: PrayerTimingItem[] = [
  { id: 'pt-fajr', name: 'Fajr', time: '05:13 AM', status: 'done' },
  { id: 'pt-sunrise', name: 'Sunrise', time: '06:30 AM', status: 'info' },
  { id: 'pt-dhuhr', name: 'Dhuhr (Next)', time: '12:05 PM', status: 'next' },
  { id: 'pt-asr', name: 'Asr', time: '03:17 PM', status: 'upcoming' },
  { id: 'pt-maghrib', name: 'Maghrib', time: '05:40 PM', status: 'upcoming' },
  { id: 'pt-isha', name: 'Isha', time: '06:57 PM', status: 'upcoming' },
];

export const INITIAL_SCHEDULE_BLOCKS: ScheduleBlock[] = [
  {
    id: 'sb-1',
    timeRange: '04:00 - 05:00 AM',
    durationMins: 60,
    title: 'SAP EWM: Architecture & Deployment Foundation',
    description: 'Decentralized vs. Embedded S/4HANA EWM, qRFC & Core Interface (CIF) review.',
    track: 'sap-ewm',
    tagLabel: 'Theory / Reading',
    done: true,
  },
  {
    id: 'sb-2',
    timeRange: '07:00 - 09:00 AM',
    durationMins: 120,
    title: 'SAP EWM: Warehouse Org Structure & Master Data',
    description: 'Storage Types, Sections, Bins (/SCWM/LS01), and Product Master (/SCWM/MAT1).',
    track: 'sap-ewm',
    tagLabel: 'Hands-on Lab',
    done: true,
  },
  {
    id: 'sb-3',
    timeRange: '10:00 AM - 12:00 PM',
    durationMins: 120,
    title: 'SAP EWM: Inbound Process & Directed Putaway',
    description:
      'Purchase Order (ME21N) → Inbound Delivery (VL31N) → /SCWM/PRDI Goods Receipt → Deconsolidation & Warehouse Orders (WO).',
    track: 'sap-ewm',
    tagLabel: 'High Priority',
    done: false,
    isActiveNow: true,
    elapsedMins: 42,
  },
  {
    id: 'sb-4',
    timeRange: '12:00 - 12:30 PM',
    durationMins: 30,
    title: 'Dhuhr Prayer Break & Rest',
    description: 'Congregational prayer at 12:05 PM, mindful break, nutrition & recharge.',
    track: 'prayer',
    tagLabel: 'Prayer Block',
    done: false,
  },
  {
    id: 'sb-5',
    timeRange: '12:30 - 01:00 PM',
    durationMins: 30,
    title: 'SAP EWM: Putaway Strategy Flashcards & T-Codes',
    description: 'Review /SCWM/MON warehouse monitor queries and handling unit (HU) creation.',
    track: 'sap-ewm',
    tagLabel: 'Flashcards',
    done: false,
  },
  {
    id: 'sb-6',
    timeRange: '02:00 - 03:00 PM',
    durationMins: 60,
    title: 'Arabic: Madinah Book 2 (Lessons 4-5) & Vocabulary',
    description: 'Verb conjugations (Past & Present tense), dual noun forms, conversational drills.',
    track: 'arabic',
    tagLabel: 'Arabic Grammar',
    done: false,
  },
  {
    id: 'sb-7',
    timeRange: '04:00 - 04:30 PM',
    durationMins: 30,
    title: 'German: Modalverben & Daily Logistics Phrases',
    description: 'können, müssen, wollen practice + 20 Anki vocabulary cards review.',
    track: 'german',
    tagLabel: 'Speaking & Anki',
    done: false,
  },
  {
    id: 'sb-8',
    timeRange: '07:00 - 10:00 PM',
    durationMins: 180,
    title: 'Dual Tech Track: AI/ML & Full-Stack Web Dev',
    description: 'Evening split project sprint across AI engineering and web architecture.',
    track: 'ai-web',
    tagLabel: 'Dual Tech Track',
    done: false,
    isDualSplit: true,
    subSlotA: {
      timeRange: '07:00 - 08:30 PM (90m)',
      title: 'Sub-Slot A: AI & Machine Learning',
      description: 'LLM Prompt Engineering, RAG Architectures, Vector Embeddings with Python & LangChain.',
      tagLabel: 'Hands-on Code',
      done: false,
    },
    subSlotB: {
      timeRange: '08:30 - 10:00 PM (90m)',
      title: 'Sub-Slot B: Full-Stack Web Development',
      description: 'Building Learning Hub for Syed project components, API integration & responsive UI styling.',
      tagLabel: 'Project Build',
      done: false,
    },
  },
];

export const WEEKLY_MATRIX_ROWS = [
  {
    window: '04:00 - 05:00 AM',
    type: 'track' as const,
    cells: ['SAP EWM', 'SAP EWM', 'SAP EWM', 'SAP EWM', 'SAP EWM', 'SAP EWM', 'Review'],
    track: 'sap-ewm' as const,
  },
  {
    window: '05:13 AM Fajr',
    type: 'prayer' as const,
    bannerText: 'Fajr Prayer & Morning Quran Recitation',
  },
  {
    window: '07:00 - 09:00 AM',
    type: 'track' as const,
    cells: ['SAP EWM', 'SAP EWM', 'SAP EWM', 'SAP EWM', 'SAP EWM', 'Practice Set', 'Weekly Review'],
    track: 'sap-ewm' as const,
  },
  {
    window: '10:00 - 12:00 PM',
    type: 'track' as const,
    cells: ['SAP EWM Lab', 'SAP EWM Lab', 'SAP EWM Lab', 'Active Now', 'SAP EWM Lab', 'Config Drills', 'Buffer Time'],
    track: 'sap-ewm' as const,
  },
  {
    window: '12:00 - 12:30 PM',
    type: 'prayer' as const,
    bannerText: 'Dhuhr Prayer & Lunch',
  },
  {
    window: '02:00 - 03:00 PM',
    type: 'track' as const,
    cells: ['Arabic', 'Arabic', 'Arabic', 'Arabic', 'Arabic', 'Arabic', 'Speaking Club'],
    track: 'arabic' as const,
  },
  {
    window: '04:00 - 04:30 PM',
    type: 'track' as const,
    cells: ['German', 'German', 'German', 'German', 'German', 'German', 'Podcast'],
    track: 'german' as const,
  },
  {
    window: '07:00 - 10:00 PM',
    type: 'track' as const,
    cells: ['AI + Web', 'AI + Web', 'AI + Web', 'AI + Web', 'AI + Web', 'Project Sprint', 'Planning'],
    track: 'ai-web' as const,
  },
];
