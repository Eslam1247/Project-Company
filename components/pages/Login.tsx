"use client";

import Link from "next/link";
import { Eye, EyeOff, ArrowRight, Sparkles, ChevronLeft } from "lucide-react";
import { useState } from "react";
import { motion } from "motion/react";
import { Logo } from "@/components/shared/Logo";

export function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!email || !password) {
      setError("Please fill in all fields.");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      localStorage.setItem("isLoggedIn", "true");
      window.location.href = "/dashboard";
    }, 1500);
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', backgroundColor: 'var(--color-background)' }}>
      {/* ── LEFT PANEL ── */}
      <div className="auth-left-panel" style={{ position: 'relative', overflow: 'hidden', backgroundColor: 'var(--color-surface)', width: '45%', flexShrink: 0 }}>
        <div style={{ position: 'absolute', inset: 0 }}>
          <img
            src="https://images.unsplash.com/photo-1586717791821-3f44a563cc4c?auto=format&fit=crop&q=80&w=1200"
            alt="Design workspace"
            style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.15 }}
          />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-hover) 100%)' }} />
        </div>
        <div style={{ position: 'absolute', top: '80px', left: '80px', width: '128px', height: '128px', backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: '50%', filter: 'blur(40px)' }} />
        <div style={{ position: 'absolute', bottom: '160px', right: '80px', width: '256px', height: '256px', backgroundColor: 'rgba(0,0,0,0.1)', borderRadius: '50%', filter: 'blur(80px)' }} />

        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '64px' }}>
          <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', width: 'fit-content' }}>
            <div style={{ backgroundColor: '#fff', padding: 'var(--space-1)', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-md)' }}>
              <Logo size="sm" />
            </div>
            <span style={{ color: '#fff', fontWeight: 700, fontSize: '1.5rem', letterSpacing: '-0.02em', fontFamily: 'var(--font-heading)' }}>UX Talkabout</span>
          </Link>

          <div style={{ maxWidth: '420px' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-1)', backgroundColor: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(8px)', borderRadius: 'var(--radius-full)', padding: '8px 16px', color: '#fff', fontSize: '0.75rem', fontWeight: 600, marginBottom: 'var(--space-4)', border: '1px solid rgba(255,255,255,0.1)' }}>
              <Sparkles size={14} style={{ color: 'rgba(255,255,255,0.8)' }} />
              Join 10,000+ world-class designers
            </div>
            <h2 style={{ color: '#fff', fontSize: '2.75rem', fontWeight: 700, lineHeight: 1.2, marginBottom: 'var(--space-4)', fontFamily: 'var(--font-heading)' }}>
              Design your future, <br />
              <span style={{ opacity: 0.75 }}>one lesson at a time.</span>
            </h2>
            <div style={{ backgroundColor: 'rgba(255,255,255,0.07)', backdropFilter: 'blur(4px)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 'var(--radius-lg)', padding: 'var(--space-4)' }}>
              <blockquote style={{ color: 'rgba(255,255,255,0.9)', fontSize: '1.125rem', lineHeight: 1.6, marginBottom: 'var(--space-3)', fontStyle: 'italic' }}>
                "The curriculum here is unparalleled. I went from feeling stuck to leading design at a major tech firm in less than a year."
              </blockquote>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: 'var(--radius-md)', backgroundColor: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, color: '#fff', fontSize: '1.125rem' }}>J</div>
                <div>
                  <p style={{ color: '#fff', fontWeight: 700, margin: 0 }}>Jason Miller</p>
                  <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.875rem', margin: 0 }}>Senior Product Designer @ Meta</p>
                </div>
              </div>
            </div>
          </div>

          <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.875rem' }}>© 2025 UX Talkabout. All rights reserved.</p>
        </div>
      </div>

      {/* ── RIGHT PANEL ── */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', backgroundColor: 'var(--color-background)' }}>
        <div style={{ padding: 'var(--space-3)' }}>
          <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-1)', color: 'var(--color-text-secondary)', fontSize: '0.875rem', fontWeight: 500, textDecoration: 'none' }}>
            <ChevronLeft size={18} />
            Back to Home
          </Link>
        </div>

        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 'var(--space-5) var(--space-3)' }}>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            style={{ width: '100%', maxWidth: '440px' }}
          >
            <div style={{ marginBottom: 'var(--space-5)' }}>
              <h1 style={{ fontSize: '2.5rem', fontWeight: 700, color: 'var(--color-text-primary)', marginBottom: 'var(--space-1)', letterSpacing: '-0.02em', fontFamily: 'var(--font-heading)' }}>Welcome back</h1>
              <p style={{ color: 'var(--color-text-secondary)', fontSize: '1.125rem' }}>Enter your details to access your account.</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-2)', marginBottom: 'var(--space-5)' }}>
              <button type="button" className="btn btn-secondary" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 'var(--space-1)', padding: 'var(--space-2)' }}>
                <img src="https://www.google.com/favicon.ico" alt="Google" style={{ width: '20px', height: '20px' }} />
                Google
              </button>
              <button type="button" className="btn btn-secondary" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 'var(--space-1)', padding: 'var(--space-2)' }}>
                <img src="https://github.com/favicon.ico" alt="GitHub" style={{ width: '20px', height: '20px' }} />
                GitHub
              </button>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginBottom: 'var(--space-5)' }}>
              <div style={{ flex: 1, height: '1px', backgroundColor: 'var(--color-border)' }} />
              <span style={{ color: 'var(--color-text-secondary)', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em' }}>or email</span>
              <div style={{ flex: 1, height: '1px', backgroundColor: 'var(--color-border)' }} />
            </div>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
              {error && (
                <div style={{ backgroundColor: 'rgba(235,87,87,0.1)', border: '1px solid rgba(235,87,87,0.3)', color: 'var(--color-error)', fontSize: '0.875rem', padding: 'var(--space-2) var(--space-3)', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--color-error)', flexShrink: 0 }} />
                  {error}
                </div>
              )}

              <div className="form-group">
                <label className="form-label">Email Address</label>
                <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="name@company.com" className="form-input" />
              </div>

              <div className="form-group">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-1)' }}>
                  <label className="form-label" style={{ margin: 0 }}>Password</label>
                  <Link href="/forgot-password" style={{ color: 'var(--color-primary)', fontSize: '0.75rem', fontWeight: 700, textDecoration: 'none' }}>Forgot Password?</Link>
                </div>
                <div style={{ position: 'relative' }}>
                  <input type={showPassword ? "text" : "password"} value={password} onChange={e => setPassword(e.target.value)} placeholder="Enter your password" className="form-input" style={{ paddingRight: '3rem' }} />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} style={{ position: 'absolute', right: '1rem', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: 'var(--color-text-secondary)', cursor: 'pointer', padding: 0, display: 'flex' }}>
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                <input type="checkbox" id="remember" style={{ width: '18px', height: '18px', accentColor: 'var(--color-primary)', cursor: 'pointer' }} />
                <label htmlFor="remember" style={{ color: 'var(--color-text-secondary)', fontSize: '0.875rem', cursor: 'pointer' }}>Remember for 30 days</label>
              </div>

              <button type="submit" disabled={loading} className="btn btn-primary" style={{ width: '100%', padding: 'var(--space-3)', fontSize: '1rem', fontWeight: 700, marginTop: 'var(--space-1)', opacity: loading ? 0.7 : 1, cursor: loading ? 'not-allowed' : 'pointer' }}>
                {loading ? (
                  <div style={{ width: '20px', height: '20px', border: '2px solid rgba(255,255,255,0.3)', borderTopColor: '#fff', borderRadius: '50%', animation: 'spin 0.7s linear infinite' }} />
                ) : (
                  <>Sign in to Dashboard <ArrowRight size={20} /></>
                )}
              </button>
            </form>

            <p style={{ color: 'var(--color-text-secondary)', textAlign: 'center', marginTop: 'var(--space-5)' }}>
              Don't have an account yet?{" "}
              <Link href="/signup" style={{ color: 'var(--color-primary)', fontWeight: 700, textDecoration: 'none' }}>Create an account</Link>
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
