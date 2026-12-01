import { useState } from 'react';
import {
  Warehouse,
  Terminal,
  Clock,
  GitBranch,
  Inbox,
  Truck,
  QrCode,
  ArrowDownToLine,
  ArrowUpFromLine,
  ArrowLeftRight,
  ScanBarcode,
  CheckCircle2,
  Check,
  Play,
  ChevronLeft,
  RotateCcw,
  Copy,
  Package,
  MapPin,
  ExternalLink,
} from 'lucide-react';
import { useLearning } from '../context/LearningContext';
import {
  IMAGES,
  EWM_INBOUND_FLOW_STAGES,
  EWM_OUTBOUND_FLOW_STAGES,
} from '../data/curriculumData';
import { ProgressRing } from '../components/ProgressRing';
import { ResilientImage } from '../components/ResilientImage';
import { EwmExplainerPlayer } from '../components/EwmExplainerPlayer';

type EwmTabKey = 'inbound' | 'outbound' | 'internal' | 'rf';

const EWM_TAB_CONTENT: Record<
  EwmTabKey,
  {
    kicker: string;
    lessonsCount: string;
    title: string;
    description: string;
    keyFlow: string;
    image: string;
    imageAlt: string;
    items: { title: string; desc: string }[];
  }
> = {
  inbound: {
    kicker: 'Module 3.1 · Inbound Logistics',
    lessonsCount: '4 Lessons',
    title: 'Inbound Delivery & Putaway Strategies',
    description:
      'Learn how S/4HANA ERP Inbound Deliveries replicate to EWM, trigger Warehouse Tasks (WT), and route pallets using Storage Type Search Sequences.',
    keyFlow: 'Door → GR Zone (9010) → High Rack (0010)',
    image: IMAGES.ewmInboundDock,
    imageAlt: 'Warehouse receiving dock with wrapped pallets and handheld RF scanner',
    items: [
      {
        title: '1. /SCWM/PRDI',
        desc: 'Maintain Inbound Delivery, Post Goods Receipt, and create Putaway WTs.',
      },
      {
        title: '2. Putaway Control',
        desc: 'Configure PACI, Storage Section Indicators, and Capacity Checks.',
      },
      {
        title: '3. Deconsolidation',
        desc: 'Process-Oriented Storage Control (POSC) for mixed pallet unloading.',
      },
      {
        title: '4. Handling Units',
        desc: 'Packaging Specifications and automatic HU creation on receipt.',
      },
    ],
  },
  outbound: {
    kicker: 'Module 3.2 · Outbound Fulfillment',
    lessonsCount: '4 Lessons',
    title: 'Wave Picking, Packing & Goods Issue',
    description:
      'Orchestrate high-volume outbound orders using Wave Templates, FIFO stock removal, Pick-HU consolidation, and /SCWM/PACK work centers.',
    keyFlow: 'Wave Release → Pick → Pack → GI',
    image: IMAGES.ewmOutboundStaging,
    imageAlt: 'Organized outbound shipping staging area with blue floor markings',
    items: [
      {
        title: '1. /SCWM/WAVE',
        desc: 'Group Outbound Delivery Orders into waves and release picking tasks.',
      },
      {
        title: '2. Stock Removal',
        desc: 'FIFO, Stringent FIFO, and Partial Quantity First removal rules.',
      },
      {
        title: '3. /SCWM/PACK',
        desc: 'Pack picked items into shipping cartons and print HU labels.',
      },
      {
        title: '4. Staging & GI',
        desc: 'Move HUs to Staging Area (9020) and post Goods Issue in /SCWM/PRDO.',
      },
    ],
  },
  internal: {
    kicker: 'Module 3.3 · Inventory Control',
    lessonsCount: '3 Lessons',
    title: 'Replenishment, Ad-Hoc Moves & Physical Inventory',
    description:
      'Keep forward picking bins stocked with replenishment and use physical inventory processes to reconcile stock and bin records.',
    keyFlow: 'Reserve (0010) → Fixed Bin (0050)',
    image: IMAGES.ewmHighDensityBins,
    imageAlt: 'High-density warehouse shelving with labeled storage bins and reach truck',
    items: [
      {
        title: '1. /SCWM/REPL',
        desc: 'Planned and Order-Related Replenishment from reserve to fixed bins.',
      },
      {
        title: '2. /SCWM/ADPROD',
        desc: 'Create ad-hoc product Warehouse Tasks for bin-to-bin transfers.',
      },
      {
        title: '3. /SCWM/PI_CREATE',
        desc: 'Annual, Ad-Hoc, and Cycle Counting Physical Inventory documents.',
      },
      {
        title: '4. /SCWM/POST',
        desc: 'Posting Changes for stock type (F2 Unrestricted to Q4 Quality).',
      },
    ],
  },
  rf: {
    kicker: 'Module 3.4 · Live Operations',
    lessonsCount: '3 Lessons',
    title: '/SCWM/MON & RFUI Execution',
    description:
      'Control warehouse floor bottlenecks using the Warehouse Management Monitor and execute paperless tasks via RF Queues.',
    keyFlow: 'Queue → Resource → RF Scan → Confirm',
    image: IMAGES.ewmWarehouseHero,
    imageAlt: 'Automated high-bay warehouse interior with sapphire and teal lighting',
    items: [
      {
        title: '1. /SCWM/MON',
        desc: 'Monitor Open Warehouse Orders, Stock & Bin, and Alert Exceptions.',
      },
      {
        title: '2. /SCWM/RFUI',
        desc: 'Log on to Resource, scan HU/Bin barcodes, and confirm Putaway/Picking.',
      },
      {
        title: '3. Resource & Queues',
        desc: 'Assign Warehouse Orders to INB/OUT queues and Resource Groups.',
      },
      {
        title: '4. Exception Codes',
        desc: 'Handle short picks (BIDP) and damaged bins directly on the RF screen.',
      },
    ],
  },
};

export function SapEwmPage() {
  const { ewmLabs, toggleEwmLab, navigate, showToast, copyToClipboard } = useLearning();
  const [activeTab, setActiveTab] = useState<EwmTabKey>('inbound');
  const [simMode, setSimMode] = useState<'inbound' | 'outbound'>('inbound');
  const [flowStep, setFlowStep] = useState<number>(0);

  const flowStages = simMode === 'inbound' ? EWM_INBOUND_FLOW_STAGES : EWM_OUTBOUND_FLOW_STAGES;
  const activeStage = flowStages[Math.min(flowStep, flowStages.length - 1)];

  const completedLabs = ewmLabs.filter((l) => l.completed).length;
  const labPct = Math.round((completedLabs / ewmLabs.length) * 100);
  const currentTab = EWM_TAB_CONTENT[activeTab];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 flex flex-col w-full">
      {/* 1. Hero / Header Card */}
      <section className="relative overflow-hidden rounded-xl bg-inverse-surface text-inverse-on-surface shadow-xl">
        <div className="absolute inset-0 bg-gradient-to-br from-tertiary/40 via-inverse-surface to-primary/30 pointer-events-none" />
        <div className="absolute -right-24 -top-24 w-96 h-96 rounded-full bg-tertiary-container/20 blur-3xl pointer-events-none" />
        <div className="absolute -left-16 -bottom-24 w-80 h-80 rounded-full bg-primary-container/20 blur-3xl pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 md:p-8 items-center">
          <div className="lg:col-span-7 flex flex-col gap-4 min-w-0">
            <div className="flex flex-wrap items-center gap-3 text-[12px] font-semibold tracking-wider uppercase text-tertiary-fixed">
              <span>Month 3 · Deep Dive</span>
              <span aria-hidden="true">/</span>
              <span className="text-primary-fixed">S/4HANA Embedded EWM</span>
            </div>

            <h1 className="text-[28px] md:text-[36px] leading-[1.2] font-bold text-on-primary text-balance">
              SAP EWM Level 1 Specialization (Month 3)
            </h1>

            <p className="text-[16px] leading-[24px] text-inverse-on-surface/90 max-w-2xl">
              Master Extended Warehouse Management from organizational structure and storage bin
              topology to automated putaway strategies, wave picking, and real-time RF gun
              execution.
            </p>

            <div className="flex flex-wrap items-center gap-6 pt-2">
              <div className="flex items-center gap-2.5">
                <Warehouse className="w-5 h-5 text-tertiary-fixed" />
                <div className="flex flex-col">
                  <span className="text-[11px] font-semibold text-inverse-primary">Warehouse</span>
                  <span className="text-[15px] font-semibold text-on-primary">WH01 · Syed Hub</span>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <Terminal className="w-5 h-5 text-primary-fixed" />
                <div className="flex flex-col">
                  <span className="text-[11px] font-semibold text-inverse-primary">Core T-Codes</span>
                  <span className="text-[15px] font-mono font-semibold text-on-primary">
                    /SCWM/MON · PRDI · RFUI
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <Clock className="w-5 h-5 text-tertiary-fixed" />
                <div className="flex flex-col">
                  <span className="text-[11px] font-semibold text-inverse-primary">Est. Effort</span>
                  <span className="text-[15px] font-semibold text-on-primary tabular-nums">
                    40 Hours · 12 Labs
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="rounded-xl bg-surface-container-lowest/10 backdrop-blur-md p-5 flex items-center justify-between gap-4">
              <div className="flex flex-col gap-1 min-w-0">
                <span className="text-[11px] font-semibold text-tertiary-fixed uppercase tracking-wider">
                  Month 3 Readiness
                </span>
                <span className="text-[26px] font-bold text-on-primary tabular-nums">
                  {labPct}% Complete
                </span>
                <span className="text-[13px] text-inverse-on-surface/80 tabular-nums">
                  {completedLabs} of {ewmLabs.length} Hands-on Labs verified
                </span>
              </div>
              <ProgressRing
                percent={labPct}
                size={92}
                strokeWidth={9}
                label="L1"
                trackClassName="text-tertiary-fixed/20"
                indicatorClassName="text-tertiary-fixed"
                textClassName="text-[16px] font-bold text-on-primary"
              />
            </div>

            <div className="relative h-40 rounded-xl overflow-hidden shadow-md">
              <ResilientImage
                src={IMAGES.ewmWarehouseHero}
                alt="Modern automated high-bay warehouse interior with sapphire blue and teal lighting"
                className="w-full h-full object-cover"
                fallbackTitle="S/4HANA EWM Learning Environment"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface/90 via-inverse-surface/20 to-transparent flex items-end p-4">
                <span className="text-[12px] font-semibold text-on-primary">
                  Concept Simulation: verify release-specific behavior in SAP Help
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-6 rounded-xl border border-primary/20 bg-surface-container-lowest p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-wider text-primary">Source policy</span>
          <h2 className="text-[18px] font-bold text-on-surface mt-1">Verify product facts in SAP Help</h2>
          <p className="text-[13px] text-on-surface-variant mt-1 max-w-3xl">
            Current S/4HANA release behavior, deployment scope, and available functions should be checked in SAP Help.
            Community roadmaps and third-party references are learning aids, not official SAP product documentation.
          </p>
        </div>
        <div className="flex flex-wrap gap-2 shrink-0">
          <a
            href="https://help.sap.com/s4_op_ewm"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-primary-container text-on-primary-container text-[12px] font-semibold"
          >
            SAP Help <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <a
            href="https://learning.sap.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-outline-variant text-on-surface text-[12px] font-semibold"
          >
            SAP Learning <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </section>

      {/* 2. Core EWM Pillars Grid */}
      <section className="mt-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div className="flex flex-col gap-1">
            <span className="text-[11px] font-semibold text-tertiary uppercase tracking-widest">
              01. Architecture &amp; Execution
            </span>
            <h2 className="text-[28px] font-bold text-on-surface tracking-tight">
              Core EWM Pillars
            </h2>
          </div>
          <p className="text-[14px] text-on-surface-variant max-w-md">
            Four foundational domains required for SAP EWM Level 1 functional &amp; operational
            proficiency.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          <article className="group bg-surface-container-lowest rounded-xl p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between gap-4">
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-xl bg-primary-fixed flex items-center justify-center text-on-primary-fixed">
                  <GitBranch className="w-5 h-5" />
                </div>
                <span className="text-[11px] font-semibold text-primary">Pillar 01</span>
              </div>
              <h3 className="text-[18px] font-bold text-on-surface">Warehouse Structure</h3>
              <p className="text-[14px] text-on-surface-variant">
                Define Warehouse Number, Storage Types (0010, 0020), Storage Sections, and Storage
                Bin coordinates.
              </p>
            </div>
            <div className="pt-2 flex flex-wrap gap-1.5 font-mono text-[11px] text-on-surface-variant">
              <span className="px-2 py-1 rounded bg-surface-container-low">/SCWM/LS01</span>
              <span className="px-2 py-1 rounded bg-surface-container-low">Bins &amp; Aisles</span>
            </div>
          </article>

          <article className="group bg-surface-container-lowest rounded-xl p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between gap-4">
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-xl bg-tertiary-fixed flex items-center justify-center text-on-tertiary-fixed">
                  <Inbox className="w-5 h-5" />
                </div>
                <span className="text-[11px] font-semibold text-tertiary">Pillar 02</span>
              </div>
              <h3 className="text-[18px] font-bold text-on-surface">Inbound Processing</h3>
              <p className="text-[14px] text-on-surface-variant">
                Goods Receipt, Putaway Strategies (Fixed Bin, Addition to Stock, Next Empty Bin),
                and POSC.
              </p>
            </div>
            <div className="pt-2 flex flex-wrap gap-1.5 font-mono text-[11px] text-on-surface-variant">
              <span className="px-2 py-1 rounded bg-surface-container-low">/SCWM/PRDI</span>
              <span className="px-2 py-1 rounded bg-surface-container-low">Putaway Rules</span>
            </div>
          </article>

          <article className="group bg-surface-container-lowest rounded-xl p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between gap-4">
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-xl bg-primary-fixed flex items-center justify-center text-on-primary-fixed">
                  <Truck className="w-5 h-5" />
                </div>
                <span className="text-[11px] font-semibold text-primary">Pillar 03</span>
              </div>
              <h3 className="text-[18px] font-bold text-on-surface">Outbound Processing</h3>
              <p className="text-[14px] text-on-surface-variant">
                Wave Management, Stock Removal Strategies (FIFO, LIFO), Pick-HU creation, Packing,
                and Staging.
              </p>
            </div>
            <div className="pt-2 flex flex-wrap gap-1.5 font-mono text-[11px] text-on-surface-variant">
              <span className="px-2 py-1 rounded bg-surface-container-low">/SCWM/PRDO</span>
              <span className="px-2 py-1 rounded bg-surface-container-low">Waves &amp; Pack</span>
            </div>
          </article>

          <article className="group bg-surface-container-lowest rounded-xl p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between gap-4">
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-xl bg-tertiary-fixed flex items-center justify-center text-on-tertiary-fixed">
                  <QrCode className="w-5 h-5" />
                </div>
                <span className="text-[11px] font-semibold text-tertiary">Pillar 04</span>
              </div>
              <h3 className="text-[18px] font-bold text-on-surface">/SCWM/MON &amp; RF Gun</h3>
              <p className="text-[14px] text-on-surface-variant">
                Real-time Warehouse Management Monitor, Queue assignment, and Mobile RFUI scanning
                workflows.
              </p>
            </div>
            <div className="pt-2 flex flex-wrap gap-1.5 font-mono text-[11px] text-on-surface-variant">
              <span className="px-2 py-1 rounded bg-surface-container-low">/SCWM/MON</span>
              <span className="px-2 py-1 rounded bg-surface-container-low">/SCWM/RFUI</span>
            </div>
          </article>
        </div>
      </section>

      {/* 2.5 Embedded Interactive Motion Explainer Player */}
      <EwmExplainerPlayer />

      {/* 3. Interactive EWM Curriculum Tabs */}
      <section className="mt-10">
        <div className="flex flex-col gap-1 mb-6">
          <span className="text-[11px] font-semibold text-primary uppercase tracking-widest">
            03. Structured Syllabus
          </span>
          <h2 className="text-[28px] font-bold text-on-surface tracking-tight">
            Interactive EWM Curriculum
          </h2>
        </div>

        <div className="bg-surface-container-low rounded-xl p-5 md:p-6 shadow-sm">
          {/* Tab Buttons */}
          <div className="flex flex-wrap gap-2 pb-6" role="tablist" aria-label="EWM Curriculum Tabs">
            {(
              [
                { key: 'inbound', label: 'Inbound', icon: ArrowDownToLine },
                { key: 'outbound', label: 'Outbound', icon: ArrowUpFromLine },
                { key: 'internal', label: 'Internal Movements', icon: ArrowLeftRight },
                { key: 'rf', label: 'RF & Monitoring', icon: ScanBarcode },
              ] as const
            ).map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.key)}
                  className={`px-4 py-2.5 rounded-lg text-[14px] font-semibold transition-all flex items-center gap-2 whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-primary text-on-primary shadow-sm'
                      : 'bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container-high'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Active Tab Content */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            <div className="lg:col-span-7 bg-surface-container-lowest rounded-xl p-6 flex flex-col justify-between gap-4 shadow-sm">
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold text-tertiary uppercase tracking-wider">
                    {currentTab.kicker}
                  </span>
                  <span className="text-[12px] font-semibold text-on-tertiary-fixed tabular-nums">
                    {currentTab.lessonsCount}
                  </span>
                </div>
                <h3 className="text-[22px] font-bold text-on-surface">{currentTab.title}</h3>
                <p className="text-[14px] text-on-surface-variant">{currentTab.description}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {currentTab.items.map((item) => (
                  <div
                    key={item.title}
                    className="bg-surface-container-low rounded-lg p-4 flex flex-col gap-1"
                  >
                    <span className="text-[15px] font-bold text-on-surface font-mono">
                      {item.title}
                    </span>
                    <span className="text-[13px] text-on-surface-variant">{item.desc}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 relative rounded-xl overflow-hidden shadow-sm min-h-[260px]">
              <ResilientImage
                src={currentTab.image}
                alt={currentTab.imageAlt}
                className="w-full h-full lg:h-full object-cover"
                fallbackTitle={currentTab.keyFlow}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface/90 via-inverse-surface/30 to-transparent flex flex-col justify-end p-5">
                <span className="text-[11px] font-semibold text-tertiary-fixed uppercase tracking-wider">
                  Key Flow
                </span>
                <span className="text-[16px] font-bold text-on-primary">{currentTab.keyFlow}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive EWM Physical-to-System Flow Simulator */}
      <section className="mt-10 bg-surface-container-lowest rounded-xl p-6 shadow-sm flex flex-col gap-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <span className="text-[11px] font-semibold text-primary uppercase tracking-widest">
              04. Interactive Process Flow Simulator
            </span>
            <h2 className="text-[22px] font-bold text-on-surface mt-0.5">
              {simMode === 'inbound'
                ? 'EWM Inbound & Availability Group Handshake (ROD → AFS)'
                : 'EWM Outbound Wave, Packing & Goods Issue Pipeline'}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Inbound / Outbound Mode Switch */}
            <div className="flex items-center gap-1 bg-surface-container-low p-1 rounded-lg">
              <button
                type="button"
                onClick={() => {
                  setSimMode('inbound');
                  setFlowStep(0);
                }}
                className={`px-3 py-1.5 rounded-md text-[12px] font-semibold transition-colors whitespace-nowrap ${
                  simMode === 'inbound'
                    ? 'bg-primary text-on-primary shadow-xs'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                Inbound Flow
              </button>
              <button
                type="button"
                onClick={() => {
                  setSimMode('outbound');
                  setFlowStep(0);
                }}
                className={`px-3 py-1.5 rounded-md text-[12px] font-semibold transition-colors whitespace-nowrap ${
                  simMode === 'outbound'
                    ? 'bg-tertiary text-on-tertiary shadow-xs'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                Outbound Flow
              </button>
            </div>

            <button
              type="button"
              onClick={() =>
                setFlowStep((s) => (s - 1 + flowStages.length) % flowStages.length)
              }
              aria-label="Previous flow step"
              className="p-2 rounded-lg bg-surface-container-low text-on-surface hover:bg-surface-container transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => setFlowStep((s) => (s + 1) % flowStages.length)}
              className="px-3.5 py-2 rounded-lg bg-primary-container text-on-primary-container text-[13px] font-semibold hover:bg-primary transition-colors inline-flex items-center gap-1.5"
            >
              <Play className="w-3.5 h-3.5" />
              <span>Step Forward</span>
            </button>

            <button
              type="button"
              onClick={() => setFlowStep(0)}
              className="p-2 rounded-lg bg-surface-container-low text-on-surface-variant hover:text-on-surface transition-colors"
              title="Reset sequence"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 5-Stage Pipeline Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {flowStages.map((stage, idx) => {
            const isCurrent = idx === flowStep;
            const isPast = idx < flowStep;
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => setFlowStep(idx)}
                className={`text-left p-4 rounded-xl transition-all flex flex-col justify-between gap-3 ${
                  isCurrent
                    ? simMode === 'inbound'
                      ? 'bg-primary text-on-primary shadow-md'
                      : 'bg-tertiary text-on-tertiary shadow-md'
                    : isPast
                      ? 'bg-tertiary-fixed/40 text-on-surface'
                      : 'bg-surface-container-low text-on-surface hover:bg-surface-container'
                }`}
              >
                <div className="flex items-center justify-between w-full gap-1">
                  <span
                    className={`font-mono text-[12px] font-bold truncate ${
                      isCurrent ? 'text-tertiary-fixed' : 'text-primary'
                    }`}
                  >
                    {stage.code}
                  </span>
                  <span
                    className={`text-[11px] font-semibold tabular-nums shrink-0 ${
                      isCurrent ? 'text-primary-fixed' : 'text-on-surface-variant'
                    }`}
                  >
                    0{idx + 1}
                  </span>
                </div>
                <div>
                  <div className="text-[14px] font-bold leading-snug">{stage.zone}</div>
                  <p
                    className={`text-[12px] mt-1 leading-relaxed ${
                      isCurrent ? 'text-primary-fixed' : 'text-on-surface-variant'
                    }`}
                  >
                    {stage.detail}
                  </p>
                </div>
                <div
                  className={`text-[11px] font-mono font-semibold ${
                    isCurrent ? 'text-tertiary-fixed' : 'text-tertiary'
                  }`}
                >
                  Stock: {stage.stockType}
                </div>
              </button>
            );
          })}
        </div>

        {/* Live System Telemetry Strip for Active Step */}
        <div className="rounded-xl bg-inverse-surface text-inverse-on-surface p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-center">
          <div className="flex items-center gap-2.5">
            <MapPin className="w-4 h-4 text-tertiary-fixed shrink-0" />
            <div>
              <span className="block text-[10px] uppercase tracking-wider text-inverse-primary">
                Physical Location
              </span>
              <span className="font-mono text-[13px] font-bold text-on-primary">
                {activeStage.locationCode}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <Package className="w-4 h-4 text-primary-fixed shrink-0" />
            <div>
              <span className="block text-[10px] uppercase tracking-wider text-inverse-primary">
                Handling Unit / Doc
              </span>
              <span className="font-mono text-[13px] font-bold text-on-primary">
                {activeStage.huId}
              </span>
            </div>
          </div>

          <div>
            <span className="block text-[10px] uppercase tracking-wider text-inverse-primary">
              EWM Task State
            </span>
            <span className="text-[13px] font-semibold text-tertiary-fixed">
              {activeStage.taskStatus} ({activeStage.stockType})
            </span>
          </div>

          <div className="flex sm:justify-end">
            <button
              type="button"
              onClick={() => copyToClipboard(activeStage.code, activeStage.code)}
              className="px-3 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-on-primary text-[12px] font-mono font-semibold inline-flex items-center gap-1.5 transition-colors"
            >
              <Copy className="w-3.5 h-3.5" />
              <span>Copy {activeStage.code}</span>
            </button>
          </div>
        </div>
      </section>

      {/* 5. Hands-on Lab Checklist for Syed */}
      <section className="mt-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-5">
          <div className="flex flex-col gap-1">
            <span className="text-[11px] font-semibold text-tertiary uppercase tracking-widest">
              05. Practical Verification
            </span>
            <h2 className="text-[28px] font-bold text-on-surface tracking-tight">
              Hands-on Lab Checklist for Syed
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 bg-surface-container-low px-4 py-2 rounded-lg">
              <CheckCircle2 className="w-5 h-5 text-primary" />
              <span className="text-[14px] font-semibold text-on-surface tabular-nums">
                {completedLabs} of {ewmLabs.length} Labs Completed
              </span>
            </div>
            <button
              type="button"
              onClick={() => navigate('practice')}
              className="px-4 py-2 rounded-lg bg-primary-container text-on-primary-container text-[13px] font-semibold hover:bg-primary transition-colors whitespace-nowrap"
            >
              Launch RF Sandbox
            </button>
          </div>
        </div>

        <div className="bg-surface-container-lowest rounded-xl shadow-sm p-4 md:p-6 flex flex-col gap-2.5">
          {ewmLabs.map((lab) => (
            <button
              key={lab.id}
              type="button"
              onClick={() => {
                toggleEwmLab(lab.id);
                showToast(
                  lab.completed ? `Marked "${lab.title}" in progress` : `Verified "${lab.title}"`,
                  'success'
                );
              }}
              className="w-full text-left flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl bg-surface-container-low hover:bg-surface-container transition-colors"
            >
              <div className="flex items-start sm:items-center gap-3.5 min-w-0">
                <div
                  className={`w-6 h-6 rounded-md flex items-center justify-center shrink-0 transition-colors ${
                    lab.completed
                      ? 'bg-tertiary text-on-tertiary'
                      : 'bg-surface-container-high text-on-surface-variant'
                  }`}
                >
                  {lab.completed && <Check className="w-4 h-4" />}
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="text-[15px] font-semibold text-on-surface truncate">
                    {lab.title}
                  </span>
                  <span className="text-[13px] text-on-surface-variant font-mono truncate">
                    {lab.path}
                  </span>
                </div>
              </div>

              <span
                className={`text-[12px] font-semibold shrink-0 self-start sm:self-center ${
                  lab.completed ? 'text-tertiary' : 'text-primary'
                }`}
              >
                {lab.completed ? 'Completed' : lab.statusLabel}
              </span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
