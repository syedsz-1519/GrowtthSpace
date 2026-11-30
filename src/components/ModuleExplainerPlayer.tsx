import { useState, useEffect, useRef } from 'react';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  RotateCcw,
  Volume2,
  VolumeX,
  Copy,
  Layers,
  CheckCircle2,
  ArrowRight,
  Users,
  Clock,
  ShieldCheck,
  Briefcase,
  Package,
} from 'lucide-react';
import {
  MM_EXPLAINER_SCENES,
  HR_EXPLAINER_SCENES,
  ModuleExplainerScene,
} from '../data/curriculumData';
import { useLearning } from '../context/LearningContext';

interface ModuleExplainerPlayerProps {
  variant: 'MM' | 'HR';
}

export function ModuleExplainerPlayer({ variant }: ModuleExplainerPlayerProps) {
  const { copyToClipboard } = useLearning();
  const scenes: ModuleExplainerScene[] =
    variant === 'MM' ? MM_EXPLAINER_SCENES : HR_EXPLAINER_SCENES;

  const [hasStarted, setHasStarted] = useState(variant === 'MM');
  const [sceneIdx, setSceneIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(false);
  const [speed, setSpeed] = useState<1 | 1.25>(1);
  const [tickProgress, setTickProgress] = useState(0);
  const timerRef = useRef<number | null>(null);

  const currentScene = scenes[sceneIdx] || scenes[0];

  const stopSpeech = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  };

  useEffect(() => {
    setSceneIdx(0);
    setIsPlaying(false);
    setTickProgress(0);
    setHasStarted(variant === 'MM');
    stopSpeech();
  }, [variant]);

  useEffect(() => {
    return () => {
      stopSpeech();
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!isPlaying) {
      stopSpeech();
      if (timerRef.current) window.clearInterval(timerRef.current);
      return;
    }

    setTickProgress(0);
    const hasSpeech = typeof window !== 'undefined' && 'speechSynthesis' in window;
    if (voiceEnabled && hasSpeech) {
      stopSpeech();
      const utterance = new SpeechSynthesisUtterance(currentScene.narration);
      utterance.rate = speed === 1.25 ? 1.15 : 0.96;
      utterance.onend = () => {
        setSceneIdx((prev) => (prev + 1) % scenes.length);
      };
      utterance.onerror = () => {};
      window.speechSynthesis.speak(utterance);
    }

    const durationMs = (currentScene.durationSec * 1000) / speed;
    const stepMs = 100;
    let elapsed = 0;

    timerRef.current = window.setInterval(() => {
      elapsed += stepMs;
      setTickProgress(Math.min(100, Math.round((elapsed / durationMs) * 100)));
      if (elapsed >= durationMs && (!voiceEnabled || !hasSpeech)) {
        setSceneIdx((prev) => (prev + 1) % scenes.length);
      }
    }, stepMs);

    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, [isPlaying, sceneIdx, voiceEnabled, speed, currentScene, scenes.length]);

  const handleSelectScene = (idx: number) => {
    setHasStarted(true);
    stopSpeech();
    setTickProgress(0);
    setSceneIdx(idx);
  };

  const handleStartMasterclass = () => {
    setHasStarted(true);
    setIsPlaying(true);
  };

  const renderMmVisual = (sceneId: string) => {
    switch (sceneId) {
      case 'mm-scene-1':
        return (
          <div className="flex flex-col gap-4 w-full">
            <div className="rounded-xl bg-surface-container-lowest p-5 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary text-on-primary flex items-center justify-center shrink-0">
                  <Package className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-[16px] font-bold text-on-surface">
                    Enterprise Logistics Core
                  </h4>
                  <p className="text-[13px] text-on-surface-variant">
                    Connects vendor purchasing, real-time stock accuracy, and supplier invoice clearing.
                  </p>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-xl bg-surface-container-lowest p-4 text-center shadow-xs">
                <div className="text-[24px] font-bold text-primary tabular-nums">100%</div>
                <div className="text-[12px] font-semibold text-on-surface-variant">
                  Stock Visibility
                </div>
              </div>
              <div className="rounded-xl bg-surface-container-lowest p-4 text-center shadow-xs">
                <div className="text-[24px] font-bold text-tertiary tabular-nums">3-Way</div>
                <div className="text-[12px] font-semibold text-on-surface-variant">
                  Invoice Match
                </div>
              </div>
              <div className="rounded-xl bg-surface-container-lowest p-4 text-center shadow-xs">
                <div className="text-[24px] font-bold text-on-surface tabular-nums">P2P</div>
                <div className="text-[12px] font-semibold text-on-surface-variant">
                  Automated Cycle
                </div>
              </div>
            </div>
          </div>
        );

      case 'mm-scene-2':
        return (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 w-full">
            <div className="rounded-xl bg-surface-container-lowest p-4 shadow-xs border border-error/25">
              <div className="text-[14px] font-bold text-error mb-2">Manual Silos &amp; Chaos</div>
              <ul className="space-y-1.5 text-[12px] text-on-surface-variant">
                <li>· Phantom inventory &amp; assembly line halts</li>
                <li>· Rogue purchasing with unapproved vendors</li>
                <li>· Double-paying unverified supplier invoices</li>
                <li>· Blind plant-to-plant stock transfer disputes</li>
              </ul>
            </div>
            <div className="rounded-xl bg-surface-container-lowest p-4 shadow-xs border border-tertiary/25">
              <div className="text-[14px] font-bold text-tertiary mb-2">SAP MM Precision</div>
              <ul className="space-y-1.5 text-[12px] text-on-surface-variant">
                <li>· Automatic MRP reorder trigger points (MD04)</li>
                <li>· Enforced Purchase Orders &amp; release tiers</li>
                <li>· Automated 3-way match (PO = GR = MIRO)</li>
                <li>· Real-time stock valuation with FI OBYC sync</li>
              </ul>
            </div>
          </div>
        );

      case 'mm-scene-3':
        return (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">
            {[
              { code: 'MM-PUR', title: 'Purchasing & Procurement', desc: 'Vendor evaluation, RFQs (ME41), Purchase Orders (ME21N), and scheduling agreements.' },
              { code: 'MM-IM', title: 'Inventory Management', desc: 'Goods Receipt (101), Goods Issue (201), Stock Transfers (311), and Physical Inventory.' },
              { code: 'MM-IV', title: 'Invoice Verification', desc: 'Validates incoming vendor invoices against PO price and posted Goods Receipt (MIRO).' },
              { code: 'MM-CBP', title: 'Consumption Planning', desc: 'Reorder point planning, forecast calculations, and MRP Live requirements runs.' },
            ].map((item) => (
              <div key={item.code} className="rounded-xl bg-surface-container-lowest p-3.5 shadow-xs">
                <span className="font-mono text-[11px] font-bold text-primary">{item.code}</span>
                <div className="text-[14px] font-bold text-on-surface mt-0.5">{item.title}</div>
                <p className="text-[12px] text-on-surface-variant mt-1 leading-snug">{item.desc}</p>
              </div>
            ))}
          </div>
        );

      case 'mm-scene-4':
        return (
          <div className="flex flex-col gap-2 w-full">
            {[
              { step: '1', name: 'Purchase Requisition', code: 'ME51N', desc: 'Internal demand created by Plant or triggered via MRP.' },
              { step: '2', name: 'Purchase Order', code: 'ME21N', desc: 'Legally binding commercial order dispatched to Business Partner.' },
              { step: '3', name: 'Goods Receipt', code: 'MIGO (101)', desc: 'Stock increases in plant & BSX inventory ledger updates.' },
              { step: '4', name: 'Invoice Verification', code: 'MIRO', desc: '3-Way Match clears WRX GR/IR account against vendor bill.' },
              { step: '5', name: 'Payment Execution', code: 'F-53 / F110', desc: 'Finance clears vendor liability account and issues payment.' },
            ].map((row) => (
              <div
                key={row.step}
                className="flex items-center justify-between gap-3 rounded-lg bg-surface-container-lowest px-3.5 py-2 shadow-xs"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-6 h-6 rounded-md bg-primary text-on-primary text-[11px] font-bold flex items-center justify-center shrink-0 tabular-nums">
                    {row.step}
                  </span>
                  <div className="min-w-0">
                    <div className="text-[13px] font-bold text-on-surface truncate">{row.name}</div>
                    <div className="text-[11px] text-on-surface-variant truncate">{row.desc}</div>
                  </div>
                </div>
                <span className="font-mono text-[11px] font-bold text-primary shrink-0">
                  {row.code}
                </span>
              </div>
            ))}
          </div>
        );

      case 'mm-scene-5':
        return (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 w-full">
            <div className="rounded-xl bg-surface-container-lowest p-4 shadow-xs">
              <div className="text-[13px] font-bold text-on-surface mb-2">Org Hierarchy Cascade</div>
              <div className="flex flex-col gap-1.5 text-[12px]">
                {['Client (Highest Org Level)', 'Company Code (Legal Balance Sheet)', 'Plant (Manufacturing & Valuation)', 'Storage Location (Physical Bins)', 'Purchasing Org (Vendor Negotiator)'].map((node, i) => (
                  <div key={node} className="px-3 py-1.5 rounded bg-surface-container-low font-semibold text-on-surface flex items-center justify-between">
                    <span>{node}</span>
                    <span className="font-mono text-[10px] text-primary">L{i + 1}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-xl bg-surface-container-lowest p-4 shadow-xs flex flex-col gap-2">
              <div className="text-[13px] font-bold text-on-surface">Master Data Pillars</div>
              {[
                { label: 'Material Master (MM01)', desc: 'Basic, Purchasing, MRP & Accounting views' },
                { label: 'Business Partner (BP)', desc: 'Unified supplier roles FLVN00 & FLVN01' },
                { label: 'Info Record (ME11)', desc: 'Vendor-material pricing & lead times' },
                { label: 'Source List (ME01)', desc: 'Approved suppliers across date intervals' },
              ].map((m) => (
                <div key={m.label} className="p-2 rounded bg-surface-container-low">
                  <div className="text-[12px] font-bold text-primary">{m.label}</div>
                  <div className="text-[11px] text-on-surface-variant">{m.desc}</div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'mm-scene-6':
        return (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">
            {[
              { tag: 'FI / CO', title: 'Automatic Account Determination', desc: 'OBYC posting keys (BSX stock, WRX GR/IR, PRD price diff) update ACDOCA on GR.' },
              { tag: 'SD', title: 'Order-to-Cash Fulfillment', desc: 'Stock Transport Orders (STO) and third-party procurement sync customer deliveries.' },
              { tag: 'PP', title: 'MRP & BOMs', desc: 'MRP Live explodes multi-level BOMs to raise Purchase Requisitions for shortages.' },
              { tag: 'EWM', title: 'Warehouse Execution', desc: 'ERP Inbound Deliveries (VL31N) hand off to /SCWM/PRDI for directed putaway.' },
            ].map((item) => (
              <div key={item.tag} className="rounded-xl bg-surface-container-lowest p-4 shadow-xs">
                <span className="text-[11px] font-mono font-bold text-tertiary">{item.tag} Touchpoint</span>
                <div className="text-[14px] font-bold text-on-surface mt-0.5">{item.title}</div>
                <p className="text-[12px] text-on-surface-variant mt-1">{item.desc}</p>
              </div>
            ))}
          </div>
        );

      case 'mm-scene-7':
        return (
          <div className="flex flex-col gap-2 w-full">
            {[
              { code: 'MM01 / MM03', desc: 'Create & Display Material Master Records' },
              { code: 'ME21N / ME23N', desc: 'Create & Display Purchase Orders (PO)' },
              { code: 'MIGO', desc: 'Movement Posting Cockpit (GR 101, Transfer 311)' },
              { code: 'MIRO', desc: 'Logistics Invoice Verification (3-Way Match)' },
              { code: 'MD04', desc: 'Stock / Requirements List (Dynamic MRP Cockpit)' },
            ].map((row) => (
              <button
                key={row.code}
                type="button"
                onClick={() => copyToClipboard(row.code.split('/')[0].trim(), row.code)}
                className="flex items-center justify-between gap-3 rounded-lg bg-surface-container-lowest px-4 py-2.5 shadow-xs hover:bg-primary-fixed/30 transition-colors text-left group"
              >
                <span className="font-mono text-[13px] font-bold text-primary">{row.code}</span>
                <span className="text-[12px] text-on-surface-variant flex-1">{row.desc}</span>
                <Copy className="w-3.5 h-3.5 text-on-surface-variant opacity-50 group-hover:opacity-100" />
              </button>
            ))}
          </div>
        );

      case 'mm-scene-8':
      default:
        return (
          <div className="rounded-xl bg-inverse-surface text-inverse-on-surface p-6 flex flex-col items-center text-center gap-3 w-full">
            <CheckCircle2 className="w-9 h-9 text-tertiary-fixed" />
            <h4 className="text-[20px] font-bold text-on-primary">Master SAP MM with Syed!</h4>
            <p className="text-[13px] text-inverse-on-surface/85 max-w-md">
              You now hold the core Procure-to-Pay and OBYC foundations required to connect SAP MM
              with Sales (SD) and Extended Warehouse Management (EWM).
            </p>
          </div>
        );
    }
  };

  const renderHrVisual = (sceneId: string) => {
    switch (sceneId) {
      case 'hr-scene-1':
        return (
          <div className="rounded-xl bg-inverse-surface text-inverse-on-surface p-6 flex flex-col items-center text-center gap-3 w-full">
            <div className="w-12 h-12 rounded-full bg-primary-container flex items-center justify-center text-on-primary">
              <Users className="w-6 h-6" />
            </div>
            <h4 className="text-[20px] font-bold text-on-primary">
              SAP HR (HCM): Hire-to-Retire Masterclass
            </h4>
            <p className="text-[13px] text-inverse-on-surface/80 max-w-md">
              End-to-end workforce lifecycle: Organizational Charts (PPOME), Time-Bound Infotypes
              (PA30), Payroll (PC00), and EWM Labor Processors (/SCWM/PRR1).
            </p>
          </div>
        );
      case 'hr-scene-2':
        return (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 w-full">
            <div className="rounded-xl bg-surface-container-lowest p-4 shadow-xs">
              <div className="text-[13px] font-bold text-primary mb-2">Enterprise Structure</div>
              <div className="space-y-1.5 text-[12px] text-on-surface-variant">
                <div>1. Client (100)</div>
                <div>2. Company Code (FI Legal Entity)</div>
                <div>3. Personnel Area (Facility / Plant Site)</div>
                <div>4. Personnel Subarea (Shift / Tax Grouping)</div>
              </div>
            </div>
            <div className="rounded-xl bg-surface-container-lowest p-4 shadow-xs">
              <div className="text-[13px] font-bold text-tertiary mb-2">Personnel Structure</div>
              <div className="space-y-1.5 text-[12px] text-on-surface-variant">
                <div>1. Employee Group (Active, External, Retiree)</div>
                <div>2. Employee Subgroup (Hourly Warehouse vs Salaried)</div>
                <div>3. Payroll Area (Monthly vs Biweekly Pay Run)</div>
              </div>
            </div>
          </div>
        );
      case 'hr-scene-3':
        return (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full">
            {[
              { obj: 'O', title: 'Org Unit', desc: 'Department or Warehouse Division' },
              { obj: 'C', title: 'Job', desc: 'General role template (EWM Operator)' },
              { obj: 'S', title: 'Position', desc: 'Specific headcount slot inside Org Unit' },
              { obj: 'P', title: 'Person', desc: 'Individual employee assigned (Holder)' },
            ].map((item) => (
              <div key={item.obj} className="rounded-xl bg-surface-container-lowest p-4 shadow-xs">
                <span className="font-mono text-[14px] font-bold text-primary">
                  Type {item.obj}
                </span>
                <div className="text-[14px] font-bold text-on-surface mt-1">{item.title}</div>
                <p className="text-[11px] text-on-surface-variant mt-1">{item.desc}</p>
              </div>
            ))}
          </div>
        );
      case 'hr-scene-4':
        return (
          <div className="flex flex-col gap-2 w-full">
            {[
              { code: 'IT 0000', name: 'Actions', desc: 'Hiring, Org Reassignment, Promotion, Leaving' },
              { code: 'IT 0001', name: 'Organizational Assignment', desc: 'Links Company Code, Cost Center & Position' },
              { code: 'IT 0002', name: 'Personal Data', desc: 'Legal name, birth date, nationality & language' },
              { code: 'IT 0008', name: 'Basic Pay', desc: 'Pay scale group, wage types & salary amount' },
            ].map((it) => (
              <div
                key={it.code}
                className="flex items-center justify-between gap-3 rounded-lg bg-surface-container-lowest px-4 py-2.5 shadow-xs"
              >
                <span className="font-mono text-[12px] font-bold text-primary shrink-0">
                  {it.code}
                </span>
                <span className="text-[13px] font-bold text-on-surface">{it.name}</span>
                <span className="text-[12px] text-on-surface-variant truncate">{it.desc}</span>
              </div>
            ))}
          </div>
        );
      case 'hr-scene-5':
        return (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full">
            <div className="rounded-xl bg-surface-container-lowest p-4 shadow-xs">
              <Clock className="w-5 h-5 text-primary mb-2" />
              <div className="text-[14px] font-bold text-on-surface">Time Eval (PT60)</div>
              <p className="text-[12px] text-on-surface-variant mt-1">
                Calculates regular hours, overtime premiums, and IT2006 absence quotas.
              </p>
            </div>
            <div className="rounded-xl bg-surface-container-lowest p-4 shadow-xs">
              <Briefcase className="w-5 h-5 text-tertiary mb-2" />
              <div className="text-[14px] font-bold text-on-surface">Payroll Run (PC00)</div>
              <p className="text-[12px] text-on-surface-variant mt-1">
                Processes gross earnings, statutory deductions, and net bank disbursement.
              </p>
            </div>
            <div className="rounded-xl bg-surface-container-lowest p-4 shadow-xs">
              <ShieldCheck className="w-5 h-5 text-primary mb-2" />
              <div className="text-[14px] font-bold text-on-surface">FI Posting</div>
              <p className="text-[12px] text-on-surface-variant mt-1">
                Posts wage expense to CO Cost Centers and payroll clearing to FI General Ledger.
              </p>
            </div>
          </div>
        );
      case 'hr-scene-6':
      default:
        return (
          <div className="rounded-xl bg-surface-container-lowest p-5 shadow-xs flex flex-col gap-3 w-full">
            <div className="text-[14px] font-bold text-on-surface">
              HCM Employee → Business Partner → SAP EWM Processor Flow
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-[12px]">
              <div className="p-3 rounded-lg bg-surface-container-low">
                <div className="font-mono font-bold text-primary">1. PA30</div>
                <div className="font-semibold text-on-surface mt-0.5">HR Master (PERNR)</div>
                <div className="text-on-surface-variant">Warehouse worker hired in Plant 1000</div>
              </div>
              <div className="p-3 rounded-lg bg-surface-container-low">
                <div className="font-mono font-bold text-tertiary">2. BP</div>
                <div className="font-semibold text-on-surface mt-0.5">S/4HANA Employee BP</div>
                <div className="text-on-surface-variant">Auto-synced Business Partner role BUP003</div>
              </div>
              <div className="p-3 rounded-lg bg-surface-container-low">
                <div className="font-mono font-bold text-primary">3. /SCWM/PRR1</div>
                <div className="font-semibold text-on-surface mt-0.5">EWM Processor</div>
                <div className="text-on-surface-variant">Tracks Labor Mgmt &amp; RF queue metrics</div>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <section className="bg-surface-container-lowest rounded-xl shadow-[0_2px_8px_rgba(29,45,62,0.06)] p-5 md:p-6 mb-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-4">
        <div>
          <span className="text-[11px] font-semibold text-tertiary uppercase tracking-widest">
            Interactive Motion Explainer
          </span>
          <h2 className="text-[20px] md:text-[22px] font-bold text-on-surface tracking-tight">
            {variant === 'MM'
              ? 'SAP Materials Management (MM) Masterclass'
              : 'SAP HR (HCM) Hire-to-Retire Masterclass'}
          </h2>
        </div>
        <span className="text-[12px] font-semibold text-on-surface-variant">
          {scenes.length} Animated Chapters · SpeechSynthesis Narration Ready
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Stage Column */}
        <div className="lg:col-span-8 rounded-xl bg-surface-container-low p-5 flex flex-col justify-between gap-4 relative overflow-hidden">
          {!hasStarted ? (
            /* Atmospheric Play Curtain matching SAP HR (HCM) screenshot */
            <div className="min-h-[300px] rounded-xl bg-gradient-to-br from-[#0f172a] via-[#132238] to-[#0c1d2d] text-inverse-on-surface flex flex-col items-center justify-center p-6 text-center gap-3">
              <button
                type="button"
                onClick={handleStartMasterclass}
                aria-label="Start Masterclass Explainer"
                className="w-16 h-16 rounded-full bg-gradient-to-br from-primary-container to-tertiary-container flex items-center justify-center text-on-primary shadow-lg hover:scale-105 transition-transform cursor-pointer"
              >
                <Play className="w-7 h-7 fill-current ml-0.5" />
              </button>
              <h3 className="text-[24px] font-bold text-on-primary tracking-tight">
                {variant === 'HR' ? 'SAP HR (HCM)' : 'SAP Materials Management (MM)'}
              </h3>
              <p className="text-[13px] text-inverse-on-surface/80">
                {variant === 'HR'
                  ? 'Human Capital Management · Hire-to-Retire Masterclass · Learning Hub for Syed'
                  : 'Procure-to-Pay & Inventory Masterclass · Learning Hub for Syed'}
              </p>
              <span className="text-[11px] font-semibold text-tertiary-fixed px-3 py-1 rounded-lg bg-white/10">
                AI Narrator Ready (SpeechSynthesis)
              </span>
            </div>
          ) : (
            <>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <span className="font-mono text-[11px] font-bold text-primary uppercase tracking-wider">
                    {currentScene.label}
                  </span>
                  <h3 className="text-[19px] font-bold text-on-surface mt-0.5">
                    {currentScene.title}
                  </h3>
                  <p className="text-[12px] text-on-surface-variant">{currentScene.subtitle}</p>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {currentScene.keyTcodes.map((tc) => (
                    <button
                      key={tc}
                      type="button"
                      onClick={() => copyToClipboard(tc, tc)}
                      className="px-2 py-1 rounded bg-surface-container-lowest font-mono text-[11px] font-semibold text-primary hover:bg-primary-fixed/40 transition-colors"
                    >
                      {tc}
                    </button>
                  ))}
                </div>
              </div>

              <div className="min-h-[220px] flex items-center">
                {variant === 'MM'
                  ? renderMmVisual(currentScene.id)
                  : renderHrVisual(currentScene.id)}
              </div>

              <div className="flex flex-col gap-2">
                <div className="w-full h-1.5 rounded-full bg-surface-container-highest overflow-hidden">
                  <div
                    className="h-full bg-primary transition-all duration-150"
                    style={{
                      width: isPlaying
                        ? `${tickProgress}%`
                        : `${Math.round(((sceneIdx + 1) / scenes.length) * 100)}%`,
                    }}
                  />
                </div>
                <div className="rounded-xl bg-inverse-surface text-inverse-on-surface px-4 py-2.5 flex items-center gap-2.5">
                  <Layers className="w-4 h-4 text-tertiary-fixed shrink-0" />
                  <p className="text-[12px] leading-snug">{currentScene.caption}</p>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Control & Playlist Deck */}
        <div className="lg:col-span-4 rounded-xl bg-surface-container-low p-4 flex flex-col justify-between gap-3">
          <div className="flex flex-col gap-2.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-on-surface-variant">
                Player Controls
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setSpeed((s) => (s === 1 ? 1.25 : 1))}
                  className="px-2 py-1 rounded bg-surface-container-lowest text-[11px] font-mono font-bold text-on-surface"
                >
                  {speed}x
                </button>
                <button
                  type="button"
                  onClick={() => setVoiceEnabled((v) => !v)}
                  className={`px-2 py-1 rounded text-[11px] font-semibold inline-flex items-center gap-1 ${
                    voiceEnabled
                      ? 'bg-tertiary-fixed text-on-tertiary-fixed'
                      : 'bg-surface-container-lowest text-on-surface-variant'
                  }`}
                >
                  {voiceEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
                  <span>{voiceEnabled ? 'Voice' : 'Muted'}</span>
                </button>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => handleSelectScene((sceneIdx - 1 + scenes.length) % scenes.length)}
                aria-label="Previous scene"
                className="p-2 rounded-lg bg-surface-container-lowest text-on-surface hover:bg-surface-container"
              >
                <SkipBack className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setHasStarted(true);
                  setIsPlaying((p) => !p);
                }}
                className="flex-1 py-2 px-3 rounded-lg bg-primary-container text-on-primary-container text-[12px] font-semibold hover:bg-primary inline-flex items-center justify-center gap-1.5"
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-3.5 h-3.5" /> Pause
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5 fill-current" />{' '}
                    {hasStarted ? 'Play Scene' : 'Start Explainer'}
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => handleSelectScene((sceneIdx + 1) % scenes.length)}
                aria-label="Next scene"
                className="p-2 rounded-lg bg-surface-container-lowest text-on-surface hover:bg-surface-container"
              >
                <SkipForward className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  stopSpeech();
                  setSceneIdx(0);
                  setTickProgress(0);
                }}
                aria-label="Reset explainer"
                className="p-2 rounded-lg bg-surface-container-lowest text-on-surface-variant hover:text-on-surface"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-1 max-h-[260px] overflow-y-auto pr-0.5">
            {scenes.map((sc, idx) => {
              const active = hasStarted && idx === sceneIdx;
              return (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => handleSelectScene(idx)}
                  className={`w-full text-left px-3 py-2 rounded-lg flex items-center justify-between gap-2 transition-colors ${
                    active
                      ? 'bg-primary text-on-primary shadow-xs'
                      : 'bg-surface-container-lowest text-on-surface hover:bg-surface-container'
                  }`}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      className={`font-mono text-[11px] font-bold shrink-0 ${
                        active ? 'text-tertiary-fixed' : 'text-primary'
                      }`}
                    >
                      0{sc.sceneNumber}
                    </span>
                    <span className="text-[12px] font-semibold truncate">{sc.title}</span>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0 opacity-60" />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
