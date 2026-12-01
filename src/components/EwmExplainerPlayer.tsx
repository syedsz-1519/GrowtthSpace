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
  Package,
  ArrowRight,
  Cpu,
  ScanBarcode,
  CheckCircle2,
} from 'lucide-react';
import { EWM_EXPLAINER_SCENES } from '../data/curriculumData';
import { useLearning } from '../context/LearningContext';

export function EwmExplainerPlayer() {
  const { copyToClipboard } = useLearning();
  const [sceneIdx, setSceneIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(false);
  const [speed, setSpeed] = useState<1 | 1.25>(1);
  const [tickProgress, setTickProgress] = useState(0);
  const timerRef = useRef<number | null>(null);

  const currentScene = EWM_EXPLAINER_SCENES[sceneIdx];

  const stopSpeech = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      stopSpeech();
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, []);

  // Playback & optional Web Speech narration sync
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
      utterance.pitch = 1.0;
      utterance.onend = () => {
        setSceneIdx((prev) => (prev + 1) % EWM_EXPLAINER_SCENES.length);
      };
      utterance.onerror = () => {
        // Fallback silently without breaking playback
      };
      window.speechSynthesis.speak(utterance);
    }

    const durationMs = (currentScene.durationSec * 1000) / speed;
    const stepMs = 100;
    let elapsed = 0;

    timerRef.current = window.setInterval(() => {
      elapsed += stepMs;
      const pct = Math.min(100, Math.round((elapsed / durationMs) * 100));
      setTickProgress(pct);
      if (elapsed >= durationMs && (!voiceEnabled || !hasSpeech)) {
        setSceneIdx((prev) => (prev + 1) % EWM_EXPLAINER_SCENES.length);
      }
    }, stepMs);

    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, [isPlaying, sceneIdx, voiceEnabled, speed, currentScene]);

  const handleSelectScene = (idx: number) => {
    stopSpeech();
    setTickProgress(0);
    setSceneIdx(idx);
  };

  const handlePrev = () => {
    handleSelectScene((sceneIdx - 1 + EWM_EXPLAINER_SCENES.length) % EWM_EXPLAINER_SCENES.length);
  };

  const handleNext = () => {
    handleSelectScene((sceneIdx + 1) % EWM_EXPLAINER_SCENES.length);
  };

  const handleReset = () => {
    setIsPlaying(false);
    stopSpeech();
    setTickProgress(0);
    setSceneIdx(0);
  };

  const renderSceneVisual = () => {
    switch (currentScene.id) {
      case 'scene-1':
        return (
          <div className="flex flex-col gap-4 w-full">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="rounded-xl bg-surface-container-lowest p-4 shadow-sm border-t-4 border-primary">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[14px] font-bold text-on-surface">Embedded EWM</span>
                  <span className="text-[11px] font-mono font-semibold text-primary">
                    S/4HANA Core
                  </span>
                </div>
                <p className="text-[12px] text-on-surface-variant leading-relaxed">
                  Direct shared database tables inside S/4HANA. Zero CIF latency for material masters
                  and business partners.
                </p>
              </div>
              <div className="rounded-xl bg-surface-container-lowest p-4 shadow-sm border-t-4 border-tertiary">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[14px] font-bold text-on-surface">Decentralized EWM</span>
                  <span className="text-[11px] font-mono font-semibold text-tertiary">
                    24/7 Hubs
                  </span>
                </div>
                <p className="text-[12px] text-on-surface-variant leading-relaxed">
                  Standalone instance isolating high-volume warehouse automation and conveyor control
                  from ERP downtime.
                </p>
              </div>
            </div>
            <div className="rounded-xl bg-inverse-surface text-inverse-on-surface p-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/30 flex items-center justify-center text-primary-fixed shrink-0">
                  <Package className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[13px] font-bold text-on-primary">
                    MM Inventory vs. SAP EWM Granularity
                  </div>
                  <div className="text-[12px] text-inverse-on-surface/80">
                    Storage Location (IM) → Coordinate Bins, Handling Units &amp; RF Queues (EWM)
                  </div>
                </div>
              </div>
              <span className="hidden sm:inline-block font-mono text-[12px] font-bold text-tertiary-fixed shrink-0">
                WH01 Live
              </span>
            </div>
          </div>
        );

      case 'scene-2':
        return (
          <div className="flex flex-col gap-2 w-full">
            {[
              { num: '01', name: 'Warehouse Number', desc: 'Top-level physical facility', code: 'WH01', accent: 'bg-primary text-on-primary' },
              { num: '02', name: 'Storage Type', desc: 'High Rack, Bulk, or GR Staging', code: '0010 / 9010', accent: 'bg-primary-container text-on-primary-container' },
              { num: '03', name: 'Storage Section', desc: 'Fast vs Slow mover zoning', code: 'SEC-FAST', accent: 'bg-tertiary text-on-tertiary' },
              { num: '04', name: 'Storage Bin (/SCWM/LS01)', desc: 'Aisle-Stack-Level coordinate', code: '01-04-02-B', accent: 'bg-tertiary-container text-on-tertiary-container' },
              { num: '05', name: 'Quant & Activity Area', desc: 'Batch stock unit + Pick sorting', code: 'QUANT #842', accent: 'bg-secondary text-on-secondary' },
            ].map((tier) => (
              <div
                key={tier.num}
                className="flex items-center justify-between gap-3 rounded-lg bg-surface-container-lowest px-4 py-2.5 shadow-xs"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className={`w-7 h-7 rounded-md flex items-center justify-center text-[11px] font-bold tabular-nums shrink-0 ${tier.accent}`}
                  >
                    {tier.num}
                  </span>
                  <div className="min-w-0">
                    <div className="text-[13px] font-bold text-on-surface truncate">
                      {tier.name}
                    </div>
                    <div className="text-[11px] text-on-surface-variant truncate">{tier.desc}</div>
                  </div>
                </div>
                <span className="font-mono text-[11px] font-bold text-primary bg-surface-container-low px-2.5 py-1 rounded shrink-0">
                  {tier.code}
                </span>
              </div>
            ))}
          </div>
        );

      case 'scene-3':
        return (
          <div className="flex flex-col gap-3 w-full">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {[
                {
                  title: 'Business Partner (BP)',
                  sub: 'Suppliers, Customers, Carriers & Supply Chain Unit (/SCMB/SCUMAIN)',
                  code: 'BP / SCU',
                },
                {
                  title: 'Warehouse Product Master',
                  sub: 'Putaway Control Indicator (PACI) & Stock Removal Rules',
                  code: '/SCWM/MAT1',
                },
                {
                  title: 'Packaging Specs',
                  sub: 'Automatic HU creation, palletization levels & weights',
                  code: '/SCWM/PACKSPEC',
                },
              ].map((step) => (
                <div
                  key={step.code}
                  className="rounded-xl bg-surface-container-lowest p-4 shadow-sm flex flex-col justify-between gap-2.5"
                >
                  <div>
                    <span className="font-mono text-[11px] font-bold text-tertiary">
                      {step.code}
                    </span>
                    <h4 className="text-[14px] font-bold text-on-surface mt-1">{step.title}</h4>
                    <p className="text-[12px] text-on-surface-variant mt-1 leading-relaxed">
                      {step.sub}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <div className="rounded-xl bg-primary-fixed/40 p-3.5 flex items-center gap-3">
              <Cpu className="w-5 h-5 text-primary shrink-0" />
              <p className="text-[12px] text-on-surface leading-relaxed">
                <strong>Synchronous S/4HANA Access:</strong> Unlike legacy Decentralized SCM, Embedded
                EWM reads Material Master and Business Partner tables directly with zero CIF
                replication queues.
              </p>
            </div>
          </div>
        );

      case 'scene-4':
        return (
          <div className="flex flex-col gap-2.5 w-full">
            {[
              { step: '01', title: 'PO (ME21N) → Inbound Delivery (VL31N)', desc: 'ERP replicates Inbound Delivery Notification (IDN) via qRFC to EWM.' },
              { step: '02', title: 'Goods Receipt in /SCWM/PRDI', desc: 'Truck docks at Door 01; HU packed at GR Zone 9010 (Stock Type F1 ROD).' },
              { step: '03', title: 'POSC Deconsolidation & Quality Check', desc: 'Mixed pallets split at Work Center 8010 into uniform putaway HUs.' },
              { step: '04', title: 'Directed Putaway WT → /SCWM/RFUI', desc: 'Storage Type Search locates High Rack 0010; confirmation shifts F1 → F2 (AFS).' },
            ].map((item) => (
              <div
                key={item.step}
                className="flex items-start gap-3 rounded-xl bg-surface-container-lowest p-3.5 shadow-xs"
              >
                <span className="w-7 h-7 rounded-lg bg-primary-fixed text-primary font-mono text-[12px] font-bold flex items-center justify-center shrink-0">
                  {item.step}
                </span>
                <div className="min-w-0">
                  <div className="text-[13px] font-bold text-on-surface">{item.title}</div>
                  <div className="text-[12px] text-on-surface-variant">{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        );

      case 'scene-5':
        return (
          <div className="flex flex-col gap-2.5 w-full">
            {[
              { step: '01', title: 'Sales Order (VA01) → Delivery (VL01N)', desc: 'Replicates Outbound Delivery Order (ODO) to /SCWM/PRDO.' },
              { step: '02', title: 'Wave Management (/SCWM/WAVE)', desc: 'Groups ODO items by carrier, route, and departure cutoff time.' },
              { step: '03', title: 'FIFO Stock Removal via RFUI', desc: 'Picker confirms Warehouse Order into shipping Pick-HU.' },
              { step: '04', title: 'Packing (/SCWM/PACK) & Goods Issue', desc: 'Stage at 9020, load trailer, and post PGI to trigger ERP billing (VF01).' },
            ].map((item) => (
              <div
                key={item.step}
                className="flex items-start gap-3 rounded-xl bg-surface-container-lowest p-3.5 shadow-xs"
              >
                <span className="w-7 h-7 rounded-lg bg-tertiary-fixed text-tertiary font-mono text-[12px] font-bold flex items-center justify-center shrink-0">
                  {item.step}
                </span>
                <div className="min-w-0">
                  <div className="text-[13px] font-bold text-on-surface">{item.title}</div>
                  <div className="text-[12px] text-on-surface-variant">{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        );

      case 'scene-6':
        return (
          <div className="flex flex-col gap-3 w-full">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="rounded-xl bg-surface-container-lowest p-4 shadow-sm">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-tertiary">
                  Storage Control
                </span>
                <h4 className="text-[14px] font-bold text-on-surface mt-1">POSC &amp; LOSC</h4>
                <p className="text-[12px] text-on-surface-variant mt-1 leading-relaxed">
                  POSC routes steps (Unload → Decon → Putaway). LOSC inserts layout ID-Points for
                  conveyors and narrow aisles.
                </p>
              </div>
              <div className="rounded-xl bg-surface-container-lowest p-4 shadow-sm">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-primary">
                  Replenishment &amp; PI
                </span>
                <h4 className="text-[14px] font-bold text-on-surface mt-1">
                  /SCWM/REPL &amp; Cycle Count
                </h4>
                <p className="text-[12px] text-on-surface-variant mt-1 leading-relaxed">
                  Restocks forward pick bins according to replenishment configuration and supports
                  physical inventory reconciliation.
                </p>
              </div>
            </div>
            <div className="rounded-xl bg-inverse-surface text-inverse-on-surface p-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <ScanBarcode className="w-6 h-6 text-tertiary-fixed shrink-0" />
                <div>
                  <div className="text-[13px] font-bold text-on-primary">
                    Mobile RF Framework (/SCWM/RFUI)
                  </div>
                  <div className="text-[12px] text-inverse-on-surface/80">
                    System-guided resource queues, barcode verification &amp; exception codes (BIDP).
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'scene-7':
      default:
        return (
          <div className="flex flex-col gap-3 w-full">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {[
                { code: '/SCWM/MON', desc: 'Warehouse Monitor Cockpit' },
                { code: '/SCWM/PRDI', desc: 'Inbound Delivery Order' },
                { code: '/SCWM/PRDO', desc: 'Outbound Delivery Order' },
                { code: '/SCWM/RFUI', desc: 'Mobile RF Terminal Gun' },
                { code: '/SCWM/LS01', desc: 'Create Storage Bin' },
                { code: '/SCWM/MAT1', desc: 'Warehouse Product Master' },
              ].map((tc) => (
                <button
                  key={tc.code}
                  type="button"
                  onClick={() => copyToClipboard(tc.code, tc.code)}
                  className="text-left rounded-xl bg-surface-container-lowest p-3 shadow-xs hover:bg-primary-fixed/35 transition-colors group"
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="font-mono text-[12px] font-bold text-primary">{tc.code}</span>
                    <Copy className="w-3 h-3 text-on-surface-variant opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <div className="text-[11px] text-on-surface-variant mt-1">{tc.desc}</div>
                </button>
              ))}
            </div>
            <div className="rounded-xl bg-tertiary-fixed/50 px-4 py-2.5 flex items-center justify-center gap-2 text-[12px] font-semibold text-on-tertiary-fixed">
              <CheckCircle2 className="w-4 h-4 text-tertiary" />
              <span>12-Week Target: SAP EWM Foundations &amp; Practice</span>
            </div>
          </div>
        );
    }
  };

  return (
    <section className="mt-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-5">
        <div className="flex flex-col gap-1">
          <span className="text-[11px] font-semibold text-tertiary uppercase tracking-widest">
            02. Visual Motion Explainer
          </span>
          <h2 className="text-[26px] md:text-[28px] font-bold text-on-surface tracking-tight">
            SAP EWM Level 1 Interactive Walkthrough
          </h2>
        </div>
        <p className="text-[14px] text-on-surface-variant max-w-md">
          Step through all 7 animated SAP EWM architecture and process scenes with synchronized
          captions and optional voice narration.
        </p>
      </div>

      {/* Two-Zone Educational Simulation Layout: Stage (~65%) + Control & Chapter Deck (~35%) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Primary Visual Stage (8 Cols) */}
        <div className="lg:col-span-8 rounded-xl bg-surface-container-low p-5 md:p-6 shadow-sm flex flex-col justify-between gap-5">
          {/* Scene Header */}
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <span className="font-mono text-[11px] font-bold text-primary uppercase tracking-wider">
                {currentScene.label}
              </span>
              <h3 className="text-[20px] md:text-[22px] font-bold text-on-surface mt-0.5">
                {currentScene.title}
              </h3>
              <p className="text-[13px] text-on-surface-variant">{currentScene.subtitle}</p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {currentScene.keyTcodes.slice(0, 3).map((tc) => (
                <button
                  key={tc}
                  type="button"
                  onClick={() => copyToClipboard(tc, tc)}
                  className="px-2 py-1 rounded bg-surface-container-lowest font-mono text-[11px] font-semibold text-primary hover:bg-primary-fixed/40 transition-colors"
                  title="Copy to clipboard"
                >
                  {tc}
                </button>
              ))}
            </div>
          </div>

          {/* Animated Scene Stage Body */}
          <div className="min-h-[260px] flex items-center">{renderSceneVisual()}</div>

          {/* Caption Ticker & Progress Bar */}
          <div className="flex flex-col gap-2">
            <div className="w-full h-1.5 rounded-full bg-surface-container-highest overflow-hidden">
              <div
                className="h-full bg-primary transition-all duration-150"
                style={{
                  width: isPlaying
                    ? `${tickProgress}%`
                    : `${Math.round(((sceneIdx + 1) / EWM_EXPLAINER_SCENES.length) * 100)}%`,
                }}
              />
            </div>
            <div className="rounded-xl bg-inverse-surface text-inverse-on-surface px-4 py-3 flex items-center gap-3">
              <Layers className="w-4 h-4 text-tertiary-fixed shrink-0" />
              <p className="text-[13px] leading-snug">{currentScene.caption}</p>
            </div>
          </div>
        </div>

        {/* Control & Chapter Deck (4 Cols) */}
        <div className="lg:col-span-4 rounded-xl bg-surface-container-lowest p-5 shadow-sm flex flex-col justify-between gap-4">
          {/* Transport Controls */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="text-[12px] font-semibold uppercase tracking-wider text-on-surface-variant">
                Player Controls
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setSpeed((s) => (s === 1 ? 1.25 : 1))}
                  className="px-2 py-1 rounded bg-surface-container-low text-[11px] font-mono font-bold text-on-surface hover:bg-surface-container transition-colors"
                  title="Playback speed"
                >
                  {speed}x
                </button>
                <button
                  type="button"
                  onClick={() => setVoiceEnabled((v) => !v)}
                  className={`px-2.5 py-1 rounded text-[11px] font-semibold inline-flex items-center gap-1 transition-colors ${
                    voiceEnabled
                      ? 'bg-tertiary-fixed text-on-tertiary-fixed'
                      : 'bg-surface-container-low text-on-surface-variant hover:text-on-surface'
                  }`}
                  title="Toggle browser voiceover narration"
                >
                  {voiceEnabled ? (
                    <Volume2 className="w-3.5 h-3.5" />
                  ) : (
                    <VolumeX className="w-3.5 h-3.5" />
                  )}
                  <span>{voiceEnabled ? 'Voice On' : 'Muted'}</span>
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous scene"
                className="p-2.5 rounded-lg bg-surface-container-low text-on-surface hover:bg-surface-container transition-colors"
              >
                <SkipBack className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                className="flex-1 py-2.5 px-4 rounded-lg bg-primary-container text-on-primary-container text-[13px] font-semibold hover:bg-primary transition-colors inline-flex items-center justify-center gap-2"
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-4 h-4" />
                    <span>Pause Explainer</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 fill-current" />
                    <span>{sceneIdx === 0 ? 'Play Explainer' : 'Resume Scene'}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next scene"
                className="p-2.5 rounded-lg bg-surface-container-low text-on-surface hover:bg-surface-container transition-colors"
              >
                <SkipForward className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={handleReset}
                aria-label="Reset explainer"
                title="Reset to Scene 1"
                className="p-2.5 rounded-lg bg-surface-container-low text-on-surface-variant hover:text-on-surface transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* 7-Chapter Playlist */}
          <div className="flex flex-col gap-1.5 flex-1">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-on-surface-variant mb-1">
              7 Scenes · Click to Jump
            </span>
            {EWM_EXPLAINER_SCENES.map((sc, idx) => {
              const active = idx === sceneIdx;
              return (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => handleSelectScene(idx)}
                  className={`w-full text-left px-3 py-2 rounded-lg flex items-center justify-between gap-2 transition-colors ${
                    active
                      ? 'bg-primary text-on-primary shadow-xs'
                      : 'bg-surface-container-low text-on-surface hover:bg-surface-container'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      className={`font-mono text-[11px] font-bold shrink-0 ${
                        active ? 'text-tertiary-fixed' : 'text-primary'
                      }`}
                    >
                      0{sc.sceneNumber}
                    </span>
                    <span className="text-[13px] font-semibold truncate">{sc.title}</span>
                  </div>
                  <ArrowRight
                    className={`w-3.5 h-3.5 shrink-0 ${
                      active ? 'text-on-primary' : 'text-on-surface-variant opacity-50'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
