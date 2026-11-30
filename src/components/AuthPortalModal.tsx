import React, { useState } from 'react';
import { Eye, EyeOff, ArrowRight, Check, AlertCircle, X } from 'lucide-react';
import { useLearning } from '../context/LearningContext';

export function AuthPortalModal() {
  const { isAuthPortalOpen, closeAuthPortal, signInUser, userEmail, showToast } = useLearning();

  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [fullName, setFullName] = useState('Syed M.');
  const [email, setEmail] = useState(userEmail || 'syed@learninghub.com');
  const [password, setPassword] = useState('S4HANA2025!EWM');
  const [confirmPassword, setConfirmPassword] = useState('S4HANA2025!EWM');
  const [showPwd, setShowPwd] = useState(false);
  const [showConfirmPwd, setShowConfirmPwd] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [infoMsg, setInfoMsg] = useState<string | null>(null);
  const [showForgotBox, setShowForgotBox] = useState(false);
  const [resetEmail, setResetEmail] = useState(userEmail || 'syed@learninghub.com');

  if (!isAuthPortalOpen) return null;

  const switchMode = (next: 'signin' | 'signup') => {
    setMode(next);
    setErrorMsg(null);
    setInfoMsg(null);
    setShowForgotBox(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setInfoMsg(null);

    if (!email.trim() || !email.includes('@')) {
      setErrorMsg('Please enter a valid enterprise email address.');
      return;
    }
    if (password.length < 6) {
      setErrorMsg('Password must be at least 6 characters.');
      return;
    }
    if (mode === 'signup') {
      if (!fullName.trim()) {
        setErrorMsg('Please enter your full name.');
        return;
      }
      if (password !== confirmPassword) {
        setErrorMsg('Passwords do not match.');
        return;
      }
    }

    const derivedName =
      mode === 'signup' ? fullName.trim() : email.toLowerCase().includes('syed') ? 'Syed M.' : email.split('@')[0];
    signInUser(derivedName, email);
  };

  const handleGoogleSignIn = () => {
    setErrorMsg(null);
    setInfoMsg('Authenticated via Google Identity Services.');
    signInUser('Syed M.', 'syed@learninghub.com');
  };

  const handleFillDemo = () => {
    setErrorMsg(null);
    setEmail('syed@learninghub.com');
    setPassword('S4HANA2025!EWM');
    setFullName('Syed M.');
    setConfirmPassword('S4HANA2025!EWM');
    setInfoMsg('Demo credentials pre-filled for Syed.');
  };

  const handleTriggerError = () => {
    setInfoMsg(null);
    setErrorMsg((prev) =>
      prev
        ? null
        : 'Invalid credentials. User "syed@learninghub.com" password attempt failed (Code: ERR_AUTH_401).'
    );
  };

  const handleSendReset = (e: React.FormEvent) => {
    e.preventDefault();
    setShowForgotBox(false);
    setErrorMsg(null);
    setInfoMsg(`Password reset instructions queued for ${resetEmail || email}.`);
    showToast(`Reset link prepared for ${resetEmail || email}`, 'info');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col lg:flex-row bg-surface overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Learning Hub for Syed Sign In Portal"
    >
      {/* Left 55% Panel: SAP Horizon Brand Hero */}
      <section className="lg:w-[55%] bg-gradient-to-br from-[#0051B3] via-[#0070F2] to-[#0284C7] text-white p-8 sm:p-12 lg:p-14 flex flex-col justify-between relative overflow-hidden shrink-0">
        {/* Subtle technical grid overlay */}
        <div
          className="absolute inset-0 opacity-15 pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.25) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.25) 1px, transparent 1px)',
            backgroundSize: '36px 36px',
          }}
        />

        {/* Brand Header */}
        <div className="relative z-10 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={closeAuthPortal}
            className="flex items-center gap-3 text-left group"
          >
            <svg className="w-11 h-11 shrink-0" viewBox="0 0 48 48" fill="none">
              <rect width="48" height="48" rx="12" fill="#FFFFFF" fillOpacity="0.18" />
              <rect
                x="2"
                y="2"
                width="44"
                height="44"
                rx="10"
                stroke="#FFFFFF"
                strokeOpacity="0.4"
                strokeWidth="1.5"
              />
              <path
                d="M14 17C14 14.8 15.8 13 18 13H30C32.2 13 34 14.8 34 17V20C34 22.2 32.2 24 30 24H20C17.8 24 16 25.8 16 28V31C16 33.2 17.8 35 20 35H32C34.2 35 36 33.2 36 31"
                stroke="#FFFFFF"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="34" cy="15" r="2.5" fill="#64E7B4" />
              <circle cx="14" cy="33" r="2.5" fill="#00D2FF" />
            </svg>
            <div>
              <div className="text-[20px] font-bold tracking-tight leading-tight">
                Learning Hub
              </div>
              <div className="text-[11px] font-semibold uppercase tracking-widest text-blue-100">
                FOR SYED
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={closeAuthPortal}
            className="px-3 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
          >
            <X className="w-3.5 h-3.5" />
            <span>Return to Hub</span>
          </button>
        </div>

        {/* Center Hero Statement */}
        <div className="relative z-10 my-10 lg:my-0 max-w-xl">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/15 border border-white/20 text-xs font-semibold mb-6">
            <span className="w-2 h-2 rounded-full bg-[#64E7B4]" />
            <span>Personal Accelerated Curriculum</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-tight mb-4">
            Learn. Plan. Grow.
          </h1>
          <p className="text-[15px] sm:text-base text-blue-50/90 leading-relaxed mb-8">
            SAP EWM, Languages, AI/ML and Web Dev in one place. Master enterprise supply chain
            execution, linguistic fluency, and modern full-stack development with a structured
            90-day trajectory.
          </p>

          <div className="text-[11px] font-bold uppercase tracking-widest text-blue-100/80 mb-3">
            Active Learning Tracks
          </div>
          <div className="flex flex-wrap gap-2.5">
            {[
              'SAP EWM',
              'Arabic',
              'German',
              'AI / ML',
              'Full-Stack',
            ].map((track) => (
              <span
                key={track}
                className="px-3.5 py-1.5 rounded-full bg-white/15 border border-white/25 text-xs font-semibold text-white"
              >
                {track}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom Stats Footer */}
        <div className="relative z-10 pt-6 border-t border-white/20 grid grid-cols-3 gap-4 max-w-lg">
          <div>
            <div className="text-xl sm:text-2xl font-extrabold">90 Days</div>
            <div className="text-xs text-blue-100/80">Accelerated Roadmap</div>
          </div>
          <div>
            <div className="text-xl sm:text-2xl font-extrabold">16 Modules</div>
            <div className="text-xs text-blue-100/80">Interactive Curriculum</div>
          </div>
          <div>
            <div className="text-xl sm:text-2xl font-extrabold">Level 1</div>
            <div className="text-xs text-blue-100/80">Exam-Ready Mastery</div>
          </div>
        </div>
      </section>

      {/* Right 45% Panel: Auth Card */}
      <section className="lg:w-[45%] flex-1 bg-surface-container-low flex items-center justify-center p-6 sm:p-10">
        <div className="w-full max-w-md bg-surface-container-lowest rounded-2xl shadow-xl border border-outline-variant/25 p-6 sm:p-8 flex flex-col gap-5">
          {/* Mode Tabs */}
          <div className="grid grid-cols-2 p-1 rounded-xl bg-surface-container-low">
            <button
              type="button"
              onClick={() => switchMode('signin')}
              className={`py-2 rounded-lg text-[13px] font-bold transition-all ${
                mode === 'signin'
                  ? 'bg-surface-container-lowest text-on-surface shadow-xs'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => switchMode('signup')}
              className={`py-2 rounded-lg text-[13px] font-bold transition-all ${
                mode === 'signup'
                  ? 'bg-surface-container-lowest text-on-surface shadow-xs'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Create Account
            </button>
          </div>

          {/* Heading */}
          <div>
            <h2 className="text-2xl font-extrabold text-on-surface tracking-tight">
              {mode === 'signin' ? 'Welcome back, Syed' : 'Create your account'}
            </h2>
            <p className="text-[13px] text-on-surface-variant mt-1">
              {mode === 'signin'
                ? 'Enter your credentials to access your daily study plan.'
                : 'Start your 90-day learning journey across SAP & technical skills.'}
            </p>
          </div>

          {/* Inline Error or Info Alert */}
          {errorMsg && (
            <div
              role="alert"
              className="flex items-start gap-2.5 p-3 rounded-xl bg-error-container text-on-error-container text-[12px] font-semibold"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}
          {infoMsg && (
            <div className="flex items-start gap-2.5 p-3 rounded-xl bg-primary-fixed text-on-primary-fixed text-[12px] font-semibold">
              <Check className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{infoMsg}</span>
            </div>
          )}

          {/* Forgot Password Inline Drawer */}
          {showForgotBox && (
            <form
              onSubmit={handleSendReset}
              className="p-3.5 rounded-xl bg-surface-container-low border border-outline-variant/40 flex flex-col gap-2"
            >
              <label className="text-[12px] font-bold text-on-surface">
                Reset Password Email
              </label>
              <div className="flex gap-2">
                <input
                  type="email"
                  required
                  value={resetEmail}
                  onChange={(e) => setResetEmail(e.target.value)}
                  className="flex-1 px-3 py-1.5 rounded-lg bg-surface-container-lowest border border-outline-variant/50 text-[13px] text-on-surface"
                />
                <button
                  type="submit"
                  className="px-3 py-1.5 rounded-lg bg-primary text-on-primary text-[12px] font-bold"
                >
                  Send
                </button>
              </div>
            </form>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
            {mode === 'signup' && (
              <div>
                <label className="block text-[12px] font-bold text-on-surface mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Syed"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-outline-variant/50 bg-surface-container-lowest text-[14px] text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            )}

            <div>
              <label className="block text-[12px] font-bold text-on-surface mb-1">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="syed@learninghub.com"
                className="w-full px-3.5 py-2.5 rounded-xl border border-outline-variant/50 bg-surface-container-lowest text-[14px] text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div>
              <label className="block text-[12px] font-bold text-on-surface mb-1">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPwd ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full pl-3.5 pr-10 py-2.5 rounded-xl border border-outline-variant/50 bg-surface-container-lowest text-[14px] text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <button
                  type="button"
                  onClick={() => setShowPwd((v) => !v)}
                  aria-label={showPwd ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-on-surface"
                >
                  {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {mode === 'signup' && (
              <div>
                <label className="block text-[12px] font-bold text-on-surface mb-1">
                  Confirm Password
                </label>
                <div className="relative">
                  <input
                    type={showConfirmPwd ? 'text' : 'password'}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full pl-3.5 pr-10 py-2.5 rounded-xl border border-outline-variant/50 bg-surface-container-lowest text-[14px] text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPwd((v) => !v)}
                    aria-label={showConfirmPwd ? 'Hide confirm password' : 'Show confirm password'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-on-surface"
                  >
                    {showConfirmPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            )}

            {mode === 'signin' && (
              <div className="flex items-center justify-between text-[13px]">
                <label className="inline-flex items-center gap-2 text-on-surface font-medium cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 rounded accent-primary-container"
                  />
                  <span>Remember me</span>
                </label>
                <button
                  type="button"
                  onClick={() => setShowForgotBox((b) => !b)}
                  className="text-primary-container font-semibold hover:underline"
                >
                  Forgot password?
                </button>
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3 px-4 rounded-xl bg-primary-container hover:bg-primary text-on-primary text-[14px] font-bold flex items-center justify-center gap-2 shadow-sm transition-colors"
            >
              <span>
                {mode === 'signin' ? 'Sign In to Learning Hub' : 'Create My Account'}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 text-xs text-on-surface-variant">
            <div className="flex-1 h-px bg-surface-container-high" />
            <span>OR</span>
            <div className="flex-1 h-px bg-surface-container-high" />
          </div>

          {/* Google Button */}
          <button
            type="button"
            onClick={handleGoogleSignIn}
            className="w-full py-2.5 px-4 rounded-xl bg-surface-container-lowest hover:bg-surface-container-low border border-outline-variant/40 text-on-surface text-[13px] font-bold flex items-center justify-center gap-2.5 transition-colors"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
              />
            </svg>
            <span>Continue with Google</span>
          </button>

          {/* Footer Toggle + Demo Helper */}
          <div className="text-center text-[12px] text-on-surface-variant">
            <span>{mode === 'signin' ? 'New here? ' : 'Already have an account? '}</span>
            <button
              type="button"
              onClick={() => switchMode(mode === 'signin' ? 'signup' : 'signin')}
              className="text-primary-container font-bold hover:underline"
            >
              {mode === 'signin' ? 'Create account' : 'Sign in'}
            </button>
          </div>

          <div className="pt-3 border-t border-surface-container flex items-center justify-between text-[11px] text-on-surface-variant">
            <span>Demo helper:</span>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handleFillDemo}
                className="text-primary font-semibold hover:underline"
              >
                Auto-fill Syed
              </button>
              <button
                type="button"
                onClick={handleTriggerError}
                className="text-primary font-semibold hover:underline"
              >
                Trigger Error
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
