// App.jsx
import { useState } from "react";
import "./App.css";

/* ── SVG Icon Helpers ──────────────────────────── */
const IconMail = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="4" width="20" height="16" rx="2"/>
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
  </svg>
);

const IconLock = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
    <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
  </svg>
);

const IconUser = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="8" r="5"/>
    <path d="M20 21a8 8 0 1 0-16 0"/>
  </svg>
);

const IconEye = ({ open }) =>
  open ? (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/>
      <circle cx="12" cy="12" r="3"/>
    </svg>
  ) : (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/>
      <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/>
      <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/>
      <line x1="2" y1="2" x2="22" y2="22"/>
    </svg>
  );

const IconArrow = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14M12 5l7 7-7 7"/>
  </svg>
);

const IconGoogle = () => (
  <svg width="16" height="16" viewBox="0 0 24 24">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
  </svg>
);

const IconGithub = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2z"/>
  </svg>
);

/* ── Left Panel ─────────────────────────────────── */
function LeftPanel() {
  return (
    <aside className="auth-left">
      <div className="left-logo">
        <div className="logo-mark">⚡</div>
        <span className="logo-name">Nexus</span>
      </div>

      <div className="left-hero">
        <div className="hero-badge">
          <span className="badge-dot" />
          Now in public beta
        </div>
        <h1 className="hero-headline">
          Ship faster.<br />
          <span>Build smarter.</span>
        </h1>
        <p className="hero-sub">
          The all-in-one workspace for modern teams — collaborate, automate,
          and scale without limits.
        </p>
      </div>

      <div className="left-stats">
        <div className="stat-item">
          <span className="stat-value">40k+</span>
          <span className="stat-label">Teams</span>
        </div>
        <div className="stat-item">
          <span className="stat-value">99.9%</span>
          <span className="stat-label">Uptime</span>
        </div>
        <div className="stat-item">
          <span className="stat-value">2M+</span>
          <span className="stat-label">Tasks done</span>
        </div>
      </div>
    </aside>
  );
}

/* ── Sign In Form ────────────────────────────────── */
function SignInForm({ onSwitch }) {
  const [showPw, setShowPw] = useState(false);

  return (
    <>
      <h2 className="form-title">Welcome back</h2>
      <p className="form-subtitle">Sign in to your Nexus account</p>

      <div className="social-row">
        <button className="social-btn">
          <IconGoogle /> Google
        </button>
        <button className="social-btn">
          <IconGithub /> GitHub
        </button>
      </div>

      <div className="divider">
        <span className="divider-line" />
        <span className="divider-text">or</span>
        <span className="divider-line" />
      </div>

      <div className="form-group">
        <label className="field-label">Email address</label>
        <div className="field-wrap">
          <span className="field-icon"><IconMail /></span>
          <input
            className="field-input"
            type="email"
            placeholder="you@company.com"
          />
        </div>
      </div>

      <div className="form-group">
        <label className="field-label">Password</label>
        <div className="field-wrap">
          <span className="field-icon"><IconLock /></span>
          <input
            className="field-input"
            type={showPw ? "text" : "password"}
            placeholder="••••••••"
          />
          <button className="eye-toggle" onClick={() => setShowPw(p => !p)}>
            <IconEye open={showPw} />
          </button>
        </div>
      </div>

      <div className="options-row">
        <label className="remember-wrap">
          <input className="remember-box" type="checkbox" />
          <span className="remember-label">Remember me</span>
        </label>
        <a href="#" className="forgot-link">Forgot password?</a>
      </div>

      <button className="submit-btn">
        <span className="btn-inner">
          Sign in <IconArrow />
        </span>
      </button>

      <p className="switch-mode">
        Don't have an account?{" "}
        <span className="switch-link" onClick={onSwitch}>
          Create one
        </span>
      </p>
    </>
  );
}

/* ── Sign Up Form ────────────────────────────────── */
function SignUpForm({ onSwitch }) {
  const [showPw, setShowPw] = useState(false);

  return (
    <>
      <h2 className="form-title">Create account</h2>
      <p className="form-subtitle">Start your free 14-day trial</p>

      <div className="social-row">
        <button className="social-btn">
          <IconGoogle /> Google
        </button>
        <button className="social-btn">
          <IconGithub /> GitHub
        </button>
      </div>

      <div className="divider">
        <span className="divider-line" />
        <span className="divider-text">or</span>
        <span className="divider-line" />
      </div>

      <div className="form-row">
        <div className="form-group" style={{ marginBottom: 0 }}>
          <label className="field-label">First name</label>
          <div className="field-wrap">
            <span className="field-icon"><IconUser /></span>
            <input className="field-input" type="text" placeholder="Jane" />
          </div>
        </div>
        <div className="form-group" style={{ marginBottom: 0 }}>
          <label className="field-label">Last name</label>
          <div className="field-wrap">
            <span className="field-icon"><IconUser /></span>
            <input className="field-input" type="text" placeholder="Smith" />
          </div>
        </div>
      </div>

      <div className="form-group">
        <label className="field-label">Work email</label>
        <div className="field-wrap">
          <span className="field-icon"><IconMail /></span>
          <input className="field-input" type="email" placeholder="you@company.com" />
        </div>
      </div>

      <div className="form-group">
        <label className="field-label">Password</label>
        <div className="field-wrap">
          <span className="field-icon"><IconLock /></span>
          <input
            className="field-input"
            type={showPw ? "text" : "password"}
            placeholder="Min. 8 characters"
          />
          <button className="eye-toggle" onClick={() => setShowPw(p => !p)}>
            <IconEye open={showPw} />
          </button>
        </div>
      </div>

      <p className="terms-text">
        By creating an account you agree to our{" "}
        <a href="#">Terms of Service</a> and{" "}
        <a href="#">Privacy Policy</a>.
      </p>

      <button className="submit-btn">
        <span className="btn-inner">
          Create account <IconArrow />
        </span>
      </button>

      <p className="switch-mode">
        Already have an account?{" "}
        <span className="switch-link" onClick={onSwitch}>
          Sign in
        </span>
      </p>
    </>
  );
}

/* ── Root App ────────────────────────────────────── */
export default function App() {
  const [mode, setMode] = useState("signin"); // "signin" | "signup"

  return (
    <div className="auth-root">
      <LeftPanel />

      <main className="auth-right">
        <div className="auth-card">
          {/* Tab toggle */}
          <div className="auth-tabs">
            <button
              className={`tab-btn ${mode === "signin" ? "active" : ""}`}
              onClick={() => setMode("signin")}
            >
              Sign In
            </button>
            <button
              className={`tab-btn ${mode === "signup" ? "active" : ""}`}
              onClick={() => setMode("signup")}
            >
              Sign Up
            </button>
          </div>

          {/* Animated form swap */}
          {mode === "signin" ? (
            <SignInForm key="signin" onSwitch={() => setMode("signup")} />
          ) : (
            <SignUpForm key="signup" onSwitch={() => setMode("signin")} />
          )}
        </div>
      </main>
    </div>
  );
}