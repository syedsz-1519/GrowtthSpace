import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

export function PracticePage() {
  const { user, logout } = useAuth();
  const [selectedAnswer, setSelectedAnswer] = useState('/SCWM/MON');
  const [showExplanation, setShowExplanation] = useState(false);

  const quizOptions = [
    { value: '/SCWM/MON', label: 'Warehouse Management Monitor', desc: 'Warehouse Management Monitor' },
    { value: '/SCWM/PRDO', label: 'Maintain Outbound Delivery Order', desc: 'Maintain Outbound Delivery Order' },
    { value: '/SCWM/PACK', label: 'Packing & Work Center', desc: 'Packing & Work Center' },
    { value: '/SCWM/LS01', label: 'Create Storage Bin', desc: 'Create Storage Bin' },
  ];

  const topicAccuracy = [
    { name: 'Warehouse Monitoring (/SCWM/MON)', accuracy: 92, color: 'bg-tertiary' },
    { name: 'Inbound & Putaway Strategies', accuracy: 78, color: 'bg-primary' },
    { name: 'RF Framework & Packing', accuracy: 61, color: 'bg-error' },
  ];

  return (
    <div className="bg-surface font-body-md text-body-md text-on-surface min-h-screen">
      {/* Header */}
      <header className="fixed top-0 w-full z-50 bg-inverse-surface text-inverse-on-surface shadow-[0_2px_6px_rgba(29,45,62,0.12)]">
        <div className="h-16 max-w-7xl mx-auto px-margin flex items-center justify-between gap-space-md">
          <div className="flex items-center gap-space-sm shrink-0">
            <img alt="Learning Hub for Syed Logo" className="h-8 w-auto object-contain" src="/logo.png" />
            <div className="flex flex-col leading-none">
              <span className="font-title-md text-title-md text-on-primary">Learning Hub</span>
              <span className="font-label-sm text-label-sm text-inverse-primary">for Syed</span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-space-xs">
            <a
              className="px-space-md py-space-sm font-label-lg text-label-lg text-inverse-on-surface hover:bg-primary hover:text-on-primary rounded-lg transition-colors"
              href="/app/dashboard"
            >
              Home
            </a>
            <a
              className="px-space-md py-space-sm font-label-lg text-label-lg text-inverse-on-surface hover:bg-primary hover:text-on-primary rounded-lg transition-colors"
              href="#learning"
            >
              Learning
            </a>
            <a
              className="px-space-md py-space-sm font-label-lg text-label-lg text-inverse-on-surface hover:bg-primary hover:text-on-primary rounded-lg transition-colors"
              href="#modules"
            >
              All Modules
            </a>
            <a
              aria-current="page"
              className="px-space-md py-space-sm font-label-lg transition-colors bg-primary-container text-on-primary-container rounded-lg"
              href="#"
            >
              Practice
            </a>
            <a
              className="px-space-md py-space-sm font-label-lg text-label-lg text-inverse-on-surface hover:bg-primary hover:text-on-primary rounded-lg transition-colors"
              href="#progress"
            >
              Progress
            </a>
          </nav>

          <div className="flex items-center gap-space-md shrink-0">
            <div className="hidden sm:flex items-center gap-space-xs">
              <span className="text-label-md">{user?.displayName || user?.email?.split('@')[0] || 'User'}</span>
            </div>
            <div
              className="w-8 h-8 rounded-full bg-primary flex items-center justify-center cursor-pointer hover:bg-primary-container transition-colors"
              onClick={logout}
              title="Click to logout"
            >
              <span className="material-symbols-outlined text-on-primary text-[18px]">person</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="w-full pt-16 bg-surface min-h-screen">
        <div className="max-w-7xl mx-auto px-margin py-space-lg">
          <div className="flex flex-col w-full gap-8">
            {/* Header & Readiness Strip */}
            <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="flex flex-col gap-2 max-w-2xl">
                <div className="flex items-center gap-2">
                  <span className="font-label-sm text-label-sm uppercase tracking-wider text-primary bg-primary-fixed px-2.5 py-1 rounded-full">
                    Level 1 Certification Prep
                  </span>
                  <span className="font-label-sm text-label-sm text-on-surface-variant">SAP S/4HANA • EWM 2023</span>
                </div>
                <h1 className="font-headline-lg text-headline-lg md:text-display-lg text-on-surface">
                  Practice Labs, T-Code Drills & Level 1 Mock Exams
                </h1>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Sharpen your transaction-code recall, test real-world warehouse scenarios, and track your exam readiness.
                </p>
              </div>

              {/* Readiness KPI */}
              <div className="flex items-center gap-4 bg-surface-container-lowest shadow-sm rounded-xl p-4 shrink-0">
                <div className="relative w-14 h-14 flex items-center justify-center shrink-0">
                  <svg className="w-14 h-14 -rotate-90 text-primary" fill="none" viewBox="0 0 56 56">
                    <circle cx="28" cy="28" r="22" stroke="currentColor" strokeOpacity="0.15" strokeWidth="5"></circle>
                    <circle
                      cx="28"
                      cy="28"
                      r="22"
                      stroke="currentColor"
                      strokeDasharray="138.2"
                      strokeDashoffset="22.1"
                      strokeLinecap="round"
                      strokeWidth="5"
                    ></circle>
                  </svg>
                  <span className="absolute font-label-md text-label-md text-on-surface">84%</span>
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="font-label-sm text-label-sm uppercase text-on-surface-variant">Mock Readiness</span>
                  <span className="font-title-md text-title-md text-on-surface truncate">142 T-Codes Mastered</span>
                  <span className="font-label-sm text-label-sm text-tertiary flex items-center gap-1">
                    <span className="material-symbols-outlined text-[14px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                      local_fire_department
                    </span>
                    7-day practice streak
                  </span>
                </div>
              </div>
            </section>

            {/* Practice Mode Tabs */}
            <section className="flex flex-wrap items-center gap-2 bg-surface-container-low p-1.5 rounded-xl w-fit" role="tablist">
              <button className="px-4 py-2.5 rounded-lg font-label-lg text-label-lg text-on-surface-variant hover:text-on-surface transition-all flex items-center gap-2" type="button">
                <span className="material-symbols-outlined text-[18px]">style</span>
                T-Code Flashcards
              </button>
              <button className="px-4 py-2.5 rounded-lg font-label-lg text-label-lg bg-primary-container text-on-primary-container shadow-sm transition-all flex items-center gap-2" type="button">
                <span className="material-symbols-outlined text-[18px]">quiz</span>
                Scenario Quizzes
              </button>
              <button className="px-4 py-2.5 rounded-lg font-label-lg text-label-lg text-on-surface-variant hover:text-on-surface transition-all flex items-center gap-2" type="button">
                <span className="material-symbols-outlined text-[18px]">terminal</span>
                Sandbox Labs
              </button>
              <button className="px-4 py-2.5 rounded-lg font-label-lg text-label-lg text-on-surface-variant hover:text-on-surface transition-all flex items-center gap-2" type="button">
                <span className="material-symbols-outlined text-[18px]">record_voice_over</span>
                Interview Prep
              </button>
            </section>

            {/* Main Workspace - Two Column Grid */}
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left: Quiz Card (7 cols) */}
              <div className="lg:col-span-7 bg-surface-container-lowest shadow-md rounded-xl p-6 md:p-8 flex flex-col gap-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-label-sm">
                      Question 04 of 15
                    </span>
                    <span className="px-3 py-1 rounded-full bg-surface-container text-on-surface-variant font-label-sm text-label-sm">
                      Warehouse Monitoring
                    </span>
                  </div>
                  <span className="font-label-sm text-label-sm text-primary uppercase tracking-wider">Scenario Quiz • Active</span>
                </div>

                <h2 className="font-headline-sm text-headline-sm md:text-headline-md text-on-surface leading-snug">
                  Which transaction code is used to monitor warehouse orders, tasks, and stock in SAP EWM?
                </h2>

                {/* Quiz Options */}
                <form className="flex flex-col gap-3">
                  {quizOptions.map((option) => (
                    <label key={option.value} className="quiz-option flex items-center gap-4 p-4 rounded-xl bg-surface-container-low hover:bg-surface-container cursor-pointer transition-colors">
                      <input
                        checked={selectedAnswer === option.value}
                        className="w-4 h-4 accent-primary shrink-0"
                        name="ewm_tcode"
                        type="radio"
                        value={option.value}
                        onChange={(e) => setSelectedAnswer(e.target.value)}
                      />
                      <div className="flex flex-col min-w-0">
                        <span className="font-title-md text-title-md text-on-surface font-mono">{option.value}</span>
                        <span className="font-body-md text-body-md text-on-surface-variant">{option.desc}</span>
                      </div>
                    </label>
                  ))}
                </form>

                {/* Action Row */}
                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <button
                    className="px-6 py-3 rounded-lg bg-primary-container text-on-primary-container font-label-lg text-label-lg shadow-sm hover:bg-primary transition-colors flex items-center gap-2"
                    type="button"
                    onClick={() => setShowExplanation(!showExplanation)}
                  >
                    <span className="material-symbols-outlined text-[18px]">check_circle</span>
                    {showExplanation ? 'Hide' : 'Check'} Answer
                  </button>
                  <div className="flex items-center gap-2 text-on-surface-variant font-label-md text-label-md">
                    <span className="material-symbols-outlined text-[18px]">timer</span>
                    <span>Avg. time: 24s</span>
                  </div>
                </div>

                {/* Explanation */}
                {showExplanation && (
                  <div className="rounded-xl bg-surface-container p-5 flex flex-col gap-2">
                    <div className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-primary text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                        info
                      </span>
                      <span className="font-title-md text-title-md text-on-surface">Explanation: /SCWM/MON</span>
                    </div>
                    <p className="font-body-md text-body-md text-on-surface-variant">
                      <strong className="text-on-surface">/SCWM/MON</strong> is the central Warehouse Management Monitor in SAP EWM. It provides real-time visibility into warehouse orders, warehouse tasks, stock levels, physical inventory, and resource management from a single hierarchical tree.
                    </p>
                  </div>
                )}
              </div>

              {/* Right: Lab Preview & Stats (5 cols) */}
              <div className="lg:col-span-5 flex flex-col gap-6">
                {/* Lab Card */}
                <div className="bg-surface-container-lowest shadow-sm rounded-xl overflow-hidden flex flex-col">
                  <div className="relative h-44 w-full">
                    <img
                      className="w-full h-full object-cover"
                      alt="Warehouse"
                      src="https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=400&h=200&fit=crop"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface/85 via-inverse-surface/20 to-transparent"></div>
                    <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-2">
                      <div className="flex flex-col">
                        <span className="font-label-sm text-label-sm uppercase tracking-wider text-inverse-primary">
                          Hands-On Lab
                        </span>
                        <span className="font-title-md text-title-md text-on-primary">EWM Inbound & Putaway Flow</span>
                      </div>
                      <span className="px-2.5 py-1 rounded-lg bg-primary-container text-on-primary-container font-label-sm text-label-sm">
                        25 min
                      </span>
                    </div>
                  </div>
                  <div className="p-5 flex flex-col gap-3">
                    <p className="font-body-md text-body-md text-on-surface-variant">
                      Practice executing <span className="font-mono text-on-surface">/SCWM/PRDI</span> and confirming warehouse tasks in a guided sandbox simulation.
                    </p>
                    <div className="flex items-center justify-between pt-1">
                      <span className="font-label-md text-label-md text-primary flex items-center gap-1">
                        <span className="material-symbols-outlined text-[16px]">play_circle</span>
                        Launch Lab Simulation
                      </span>
                      <span className="font-label-sm text-label-sm text-on-surface-variant">8 steps</span>
                    </div>
                  </div>
                </div>

                {/* Topic Accuracy */}
                <div className="bg-surface-container-lowest shadow-sm rounded-xl p-5 flex flex-col gap-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-title-md text-title-md text-on-surface">Topic Accuracy</h3>
                    <span className="font-label-sm text-label-sm text-on-surface-variant">Last 7 days</span>
                  </div>
                  <div className="flex flex-col gap-3">
                    {topicAccuracy.map((topic, idx) => (
                      <div key={idx} className="flex flex-col gap-1.5">
                        <div className="flex justify-between font-label-md text-label-md">
                          <span className="text-on-surface">{topic.name}</span>
                          <span className={`${topic.color === 'bg-tertiary' ? 'text-tertiary' : topic.color === 'bg-primary' ? 'text-primary' : 'text-error'}`}>
                            {topic.accuracy}%
                          </span>
                        </div>
                        <div className="w-full h-2 rounded-full bg-surface-container overflow-hidden">
                          <div className={`h-full ${topic.color} rounded-full`} style={{ width: `${topic.accuracy}%` }}></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
