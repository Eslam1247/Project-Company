"use client";

import Link from "next/link";
import { Eye, EyeOff, ArrowRight, CheckCircle, Sparkles, ChevronLeft } from "lucide-react";
import { useState } from "react";
import { motion } from "motion/react";
import { Logo } from "@/components/shared/Logo";

const perks = [
  "Access 5 free starter courses immediately",
  "Join the private designer community",
  "Get your personalized learning roadmap",
  "Monthly live Q&A with senior instructors"
];

const roles = ["Junior Designer","Mid-level Designer","Senior Designer","Product Manager","Developer","Freelancer","Student","Other"];

export function SignUp() {
  const [showPassword, setShowPassword] = useState(false);
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!form.name || !form.email || !form.password) { setError("Please fill in all required fields."); return; }
    if (form.password.length < 8) { setError("Password must be at least 8 characters."); return; }
    setLoading(true);
    setTimeout(() => { setLoading(false); localStorage.setItem("isLoggedIn", "true"); setStep(2); }, 1500);
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', backgroundColor: 'var(--color-background)' }}>
      {/* ── LEFT PANEL ── */}
      <div className="auth-left-panel" style={{ position: 'relative', overflow: 'hidden', width: '45%', flexShrink: 0 }}>
        <div style={{ position: 'absolute', inset: 0 }}>
          <img src="https://images.unsplash.com/photo-1542744094-3a31f272c490?auto=format&fit=crop&q=80&w=1200" alt="Design inspiration" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.15 }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-hover) 100%)' }} />
        </div>

        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '64px' }}>
          <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', width: 'fit-content' }}>
            <div style={{ backgroundColor: '#fff', padding: 'var(--space-1)', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-md)' }}>
              <Logo size="sm" />
            </div>
            <span style={{ color: '#fff', fontWeight: 700, fontSize: '1.5rem', letterSpacing: '-0.02em', fontFamily: 'var(--font-heading)' }}>UX Talkabout</span>
          </Link>

          <div style={{ maxWidth: '420px' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-1)', backgroundColor: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(8px)', borderRadius: 'var(--radius-full)', padding: '8px 16px', color: '#fff', fontSize: '0.75rem', fontWeight: 600, marginBottom: 'var(--space-4)', border: '1px solid rgba(255,255,255,0.1)' }}>
              <Sparkles size={14} />
              Start for free
            </div>
            <h2 style={{ color: '#fff', fontSize: '2.75rem', fontWeight: 700, lineHeight: 1.2, marginBottom: 'var(--space-5)', fontFamily: 'var(--font-heading)' }}>
              Go from junior to senior <br />
              <span style={{ opacity: 0.75 }}>faster than ever.</span>
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
              {perks.map((perk, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--space-2)' }}>
                  <div style={{ width: '24px', height: '24px', borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: '2px' }}>
                    <CheckCircle size={14} style={{ color: '#fff' }} />
                  </div>
                  <span style={{ color: 'rgba(255,255,255,0.9)', fontSize: '1.0625rem', lineHeight: 1.5 }}>{perk}</span>
                </div>
              ))}
            </div>

            <div style={{ marginTop: 'var(--space-6)', display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
              <div style={{ display: 'flex' }}>
                {[1,2,3,4].map(i => (
                  <div key={i} style={{ width: '40px', height: '40px', borderRadius: '50%', border: '2px solid rgba(255,255,255,0.3)', backgroundColor: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem', fontWeight: 700, color: '#fff', marginLeft: i > 1 ? '-10px' : 0, boxShadow: 'var(--shadow-sm)' }}>
                    {String.fromCharCode(64 + i)}
                  </div>
                ))}
              </div>
              <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '0.875rem', fontWeight: 500 }}>Join 15,000+ designers globally</p>
            </div>
          </div>

          <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.875rem' }}>© 2025 UX Talkabout. Premium Education.</p>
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
          <div style={{ width: '100%', maxWidth: '440px' }}>
            {step === 1 ? (
              <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <div style={{ marginBottom: 'var(--space-5)' }}>
                  <h1 style={{ fontSize: '2.5rem', fontWeight: 700, color: 'var(--color-text-primary)', marginBottom: 'var(--space-1)', letterSpacing: '-0.02em', fontFamily: 'var(--font-heading)' }}>Join the platform</h1>
                  <p style={{ color: 'var(--color-text-secondary)', fontSize: '1.125rem' }}>Start your design journey today. No credit card required.</p>
                </div>

                <button type="button" className="btn btn-secondary" style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 'var(--space-2)', padding: 'var(--space-3)', marginBottom: 'var(--space-5)' }}>
                  <img src="https://www.google.com/favicon.ico" alt="Google" style={{ width: '20px', height: '20px' }} />
                  Sign up with Google
                </button>

                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginBottom: 'var(--space-5)' }}>
                  <div style={{ flex: 1, height: '1px', backgroundColor: 'var(--color-border)' }} />
                  <span style={{ color: 'var(--color-text-secondary)', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em' }}>or use email</span>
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
                    <label className="form-label">Full Name</label>
                    <input type="text" name="name" value={form.name} onChange={handleChange} placeholder="Alex Rivera" className="form-input" />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Email Address</label>
                    <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="alex@example.com" className="form-input" />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Password</label>
                    <div style={{ position: 'relative' }}>
                      <input type={showPassword ? "text" : "password"} name="password" value={form.password} onChange={handleChange} placeholder="Create a strong password" className="form-input" style={{ paddingRight: '3rem' }} />
                      <button type="button" onClick={() => setShowPassword(!showPassword)} style={{ position: 'absolute', right: '1rem', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: 'var(--color-text-secondary)', cursor: 'pointer', padding: 0, display: 'flex' }}>
                        {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                      </button>
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Current Role <span style={{ color: 'var(--color-text-secondary)', fontWeight: 400 }}>(Optional)</span></label>
                    <select name="role" value={form.role} onChange={handleChange} className="form-input" style={{ cursor: 'pointer', appearance: 'none' }}>
                      <option value="">Select your role</option>
                      {roles.map(r => <option key={r} value={r}>{r}</option>)}
                    </select>
                  </div>

                  <button type="submit" disabled={loading} className="btn btn-primary" style={{ width: '100%', padding: 'var(--space-3)', fontSize: '1rem', fontWeight: 700, marginTop: 'var(--space-1)', opacity: loading ? 0.7 : 1, cursor: loading ? 'not-allowed' : 'pointer' }}>
                    {loading ? (
                      <div style={{ width: '20px', height: '20px', border: '2px solid rgba(255,255,255,0.3)', borderTopColor: '#fff', borderRadius: '50%', animation: 'spin 0.7s linear infinite' }} />
                    ) : (
                      <>Create Account <ArrowRight size={20} /></>
                    )}
                  </button>

                  <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.75rem', textAlign: 'center', lineHeight: 1.6, paddingTop: 'var(--space-1)' }}>
                    By joining, you agree to our{" "}
                    <a href="#" style={{ color: 'var(--color-primary)', fontWeight: 700, textDecoration: 'none' }}>Terms</a>
                    {" "}and{" "}
                    <a href="#" style={{ color: 'var(--color-primary)', fontWeight: 700, textDecoration: 'none' }}>Privacy Policy</a>.
                  </p>
                </form>

                <p style={{ color: 'var(--color-text-secondary)', textAlign: 'center', marginTop: 'var(--space-5)' }}>
                  Already have an account?{" "}
                  <Link href="/login" style={{ color: 'var(--color-primary)', fontWeight: 700, textDecoration: 'none' }}>Sign in</Link>
                </p>
              </motion.div>
            ) : (
              <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }} style={{ textAlign: 'center' }}>
                <div style={{ width: '96px', height: '96px', borderRadius: '50%', backgroundColor: 'var(--color-accent-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto var(--space-5)' }}>
                  <CheckCircle size={48} style={{ color: 'var(--color-primary)' }} />
                </div>
                <h2 style={{ fontSize: '2.5rem', fontWeight: 700, color: 'var(--color-text-primary)', marginBottom: 'var(--space-2)', fontFamily: 'var(--font-heading)' }}>You're all set!</h2>
                <p style={{ color: 'var(--color-text-secondary)', fontSize: '1.125rem', marginBottom: 'var(--space-1)' }}>Welcome to UX Talkabout, <span style={{ color: 'var(--color-primary)', fontWeight: 700 }}>{form.name}</span>.</p>
                <p style={{ color: 'var(--color-text-secondary)', marginBottom: 'var(--space-6)' }}>Your account has been created successfully. Ready to start your first lesson?</p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                  <Link href="/courses" className="btn btn-primary" style={{ width: '100%', padding: 'var(--space-3)', justifyContent: 'center', fontSize: '1rem', fontWeight: 700 }}>
                    Explore Courses <ArrowRight size={20} />
                  </Link>
                  <Link href="/dashboard" className="btn btn-secondary" style={{ width: '100%', padding: 'var(--space-3)', justifyContent: 'center', fontSize: '1rem', fontWeight: 700 }}>
                    Go to Dashboard
                  </Link>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
