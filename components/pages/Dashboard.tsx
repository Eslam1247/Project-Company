"use client";

import { Play, Download, Award, Settings, BookOpen, Clock, BarChart, User, Bell, Key, LogOut, ChevronRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { motion } from "motion/react";

export function Dashboard() {
  const [activeTab, setActiveTab] = useState("My Courses");
  const user = {
    name: "Alex Designer",
    email: "alex@example.com",
    avatar: "https://images.unsplash.com/photo-1571973947322-612e31b82c08?auto=format&fit=crop&q=80"
  };

  const activeCourses = [
    { id: 1, title: "Advanced Wireframing & Prototyping", progress: 68, lastAccessed: "2 days ago", img: "https://images.unsplash.com/photo-1622117515670-fcb02499491f?auto=format&fit=crop&q=80" },
    { id: 2, title: "User Research Mastery", progress: 32, lastAccessed: "5 hours ago", img: "https://images.unsplash.com/photo-1582601231162-132ca60713d6?auto=format&fit=crop&q=80" }
  ];

  const certificates = [{ id: "cert-1", title: "UI Design Systems Foundations", date: "Aug 15, 2025" }];
  const downloads = [
    { id: "dl-1", title: "UX Interview Scripts", type: "PDF Document" },
    { id: "dl-2", title: "UI Kit Essential Components", type: "Figma File" }
  ];

  const navItems = [
    { icon: <BookOpen size={20} />, label: "My Courses" },
    { icon: <Award size={20} />, label: "Certificates" },
    { icon: <Download size={20} />, label: "Downloads" },
    { icon: <Settings size={20} />, label: "Account Settings" }
  ];

  const sidebarItemBase: React.CSSProperties = {
    width: '100%', display: 'flex', alignItems: 'center', gap: 'var(--space-3)',
    padding: 'var(--space-2) var(--space-3)', borderRadius: 'var(--radius-md)',
    fontSize: '0.875rem', fontWeight: 700, transition: 'all 0.2s', cursor: 'pointer',
    background: 'none', border: 'none', textAlign: 'left'
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--color-background)', display: 'flex', paddingTop: '72px' }}>
      {/* ── SIDEBAR ── */}
      <aside className="dashboard-sidebar hidden lg:flex flex-col" style={{ width: '280px', backgroundColor: 'var(--color-surface)', borderRight: '1px solid var(--color-border)', position: 'fixed', height: 'calc(100vh - 72px)', top: '72px', left: 0, zIndex: 10 }}>
        <div style={{ padding: 'var(--space-5)', flex: 1, display: 'flex', flexDirection: 'column' }}>
          {/* User Profile */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', marginBottom: 'var(--space-5)', paddingBottom: 'var(--space-4)', borderBottom: '1px solid var(--color-border)' }}>
            <div style={{ position: 'relative', marginBottom: 'var(--space-2)' }}>
              <img src={user.avatar} alt={user.name} style={{ width: '80px', height: '80px', borderRadius: 'var(--radius-md)', objectFit: 'cover', border: '3px solid var(--color-border)', boxShadow: 'var(--shadow-md)' }} />
              <button style={{ position: 'absolute', bottom: '-4px', right: '-4px', backgroundColor: 'var(--color-primary)', color: '#fff', padding: 'var(--space-1)', borderRadius: 'var(--radius-sm)', border: 'none', cursor: 'pointer', display: 'flex' }}>
                <User size={14} />
              </button>
            </div>
            <h2 style={{ fontWeight: 700, color: 'var(--color-text-primary)', fontSize: '1.0625rem', margin: 0, fontFamily: 'var(--font-heading)' }}>{user.name}</h2>
            <p style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', margin: '4px 0 0' }}>{user.email}</p>
          </div>

          {/* Main Nav */}
          <nav style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-1)', flex: 1 }}>
            {navItems.map((item, idx) => {
              const isActive = activeTab === item.label;
              return (
                <button
                  key={idx}
                  onClick={() => setActiveTab(item.label)}
                  style={{
                    ...sidebarItemBase,
                    backgroundColor: isActive ? 'var(--color-accent-light)' : 'transparent',
                    color: isActive ? 'var(--color-primary)' : 'var(--color-text-secondary)',
                  }}
                >
                  <span style={{ color: isActive ? 'var(--color-primary)' : 'var(--color-text-secondary)', display: 'flex' }}>{item.icon}</span>
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Logout */}
          <button style={{ ...sidebarItemBase, color: 'var(--color-error)', marginTop: 'var(--space-2)' }}>
            <LogOut size={20} />
            Sign Out
          </button>
        </div>
      </aside>

      {/* ── MAIN CONTENT ── */}
      <main className="flex-1 lg:ml-[280px]" style={{ padding: 'var(--space-6) var(--space-8)' }}>
        <div style={{ maxWidth: '960px', margin: '0 auto' }}>
          {/* Header */}
          <div style={{ marginBottom: 'var(--space-6)', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 'var(--space-4)' }}>
            <div>
              <h1 style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--color-text-primary)', marginBottom: 'var(--space-1)', fontFamily: 'var(--font-heading)' }}>
                Welcome back, Alex! 👋
              </h1>
              <p style={{ color: 'var(--color-text-secondary)', fontSize: '1.0625rem' }}>You've completed <span style={{ color: 'var(--color-primary)', fontWeight: 700 }}>12 lessons</span> this week. Keep it up!</p>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
              <div className="card" style={{ padding: 'var(--space-3) var(--space-4)', textAlign: 'center', minWidth: '110px' }}>
                <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', margin: '0 0 4px' }}>XP Points</p>
                <p style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--color-primary)', margin: 0 }}>2,450</p>
              </div>
              <div className="card" style={{ padding: 'var(--space-3) var(--space-4)', textAlign: 'center', minWidth: '110px' }}>
                <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', margin: '0 0 4px' }}>Streak</p>
                <p style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--color-warning)', margin: 0 }}>7 Days</p>
              </div>
            </div>
          </div>

          {/* Tab Content */}
          <motion.div key={activeTab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
            {activeTab === "My Courses" && (
              <section style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
                {/* Active Learning */}
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--space-4)' }}>
                    <h2 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--color-text-primary)', display: 'flex', alignItems: 'center', gap: 'var(--space-2)', fontFamily: 'var(--font-heading)', margin: 0 }}>
                      <BarChart size={22} style={{ color: 'var(--color-primary)' }} /> Continue Learning
                    </h2>
                    <Link href="/courses" style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--color-primary)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      Browse All <ChevronRight size={16} />
                    </Link>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 'var(--space-4)' }}>
                    {activeCourses.map(course => (
                      <div key={course.id} className="card" style={{ overflow: 'hidden' }}>
                        <div style={{ height: '192px', position: 'relative', overflow: 'hidden' }}>
                          <img src={course.img} alt={course.title} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s' }} />
                          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, var(--color-surface) 0%, transparent 60%)' }} />
                          <Link href="/learn/ux-advanced" style={{ position: 'absolute', bottom: '24px', right: '24px', width: '56px', height: '56px', backgroundColor: 'var(--color-primary)', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', boxShadow: 'var(--shadow-lg)', transition: 'transform 0.2s' }}>
                            <Play size={24} fill="currentColor" style={{ marginLeft: '3px' }} />
                          </Link>
                        </div>
                        <div style={{ padding: 'var(--space-4)' }}>
                          <h3 style={{ fontSize: '1.125rem', fontWeight: 700, color: 'var(--color-text-primary)', marginBottom: 'var(--space-3)', fontFamily: 'var(--font-heading)', lineHeight: 1.4 }}>{course.title}</h3>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem', fontWeight: 700 }}>
                              <span style={{ color: 'var(--color-primary)' }}>{course.progress}% Complete</span>
                              <span style={{ color: 'var(--color-text-secondary)', display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 500 }}><Clock size={14} /> {course.lastAccessed}</span>
                            </div>
                            <div style={{ height: '10px', width: '100%', backgroundColor: 'var(--color-border)', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
                              <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${course.progress}%` }}
                                transition={{ duration: 1, ease: "easeOut" }}
                                style={{ height: '100%', backgroundColor: 'var(--color-primary)', borderRadius: 'var(--radius-full)' }}
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Certs + Downloads */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 'var(--space-4)' }}>
                  <div className="card" style={{ padding: 'var(--space-4)' }}>
                    <h3 style={{ fontSize: '1.125rem', fontWeight: 700, color: 'var(--color-text-primary)', marginBottom: 'var(--space-4)', display: 'flex', alignItems: 'center', gap: 'var(--space-2)', fontFamily: 'var(--font-heading)' }}>
                      <Award size={20} style={{ color: 'var(--color-warning)' }} /> Certificates
                    </h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                      {certificates.map(cert => (
                        <div key={cert.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: 'var(--space-3)', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--color-background)', border: '1px solid var(--color-border)' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                            <div style={{ width: '44px', height: '44px', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--color-surface)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-warning)', boxShadow: 'var(--shadow-sm)' }}>
                              <Award size={22} />
                            </div>
                            <div>
                              <h4 style={{ fontWeight: 700, color: 'var(--color-text-primary)', fontSize: '0.875rem', margin: 0 }}>{cert.title}</h4>
                              <p style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)', margin: '2px 0 0', fontWeight: 500 }}>Earned {cert.date}</p>
                            </div>
                          </div>
                          <button style={{ color: 'var(--color-primary)', fontWeight: 700, fontSize: '0.75rem', background: 'none', border: 'none', cursor: 'pointer' }}>View PDF</button>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="card" style={{ padding: 'var(--space-4)' }}>
                    <h3 style={{ fontSize: '1.125rem', fontWeight: 700, color: 'var(--color-text-primary)', marginBottom: 'var(--space-4)', display: 'flex', alignItems: 'center', gap: 'var(--space-2)', fontFamily: 'var(--font-heading)' }}>
                      <Download size={20} style={{ color: 'var(--color-success)' }} /> Recent Files
                    </h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                      {downloads.map(dl => (
                        <div key={dl.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: 'var(--space-3)', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--color-background)', border: '1px solid var(--color-border)' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                            <div style={{ width: '44px', height: '44px', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--color-surface)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-success)', boxShadow: 'var(--shadow-sm)' }}>
                              <Download size={22} />
                            </div>
                            <div>
                              <h4 style={{ fontWeight: 700, color: 'var(--color-text-primary)', fontSize: '0.875rem', margin: 0 }}>{dl.title}</h4>
                              <p style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)', margin: '2px 0 0', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.04em' }}>{dl.type}</p>
                            </div>
                          </div>
                          <button style={{ color: 'var(--color-primary)', fontWeight: 700, fontSize: '0.75rem', background: 'none', border: 'none', cursor: 'pointer' }}>Download</button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </section>
            )}

            {activeTab === "Account Settings" && (
              <section style={{ maxWidth: '720px', display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                <div className="card" style={{ padding: 'var(--space-5)' }}>
                  <h3 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--color-text-primary)', marginBottom: 'var(--space-5)', fontFamily: 'var(--font-heading)' }}>Profile Details</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-3)' }}>
                      <div className="form-group">
                        <label className="form-label">Full Name</label>
                        <input type="text" defaultValue={user.name} className="form-input" />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Email Address</label>
                        <input type="email" defaultValue={user.email} className="form-input" />
                      </div>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Current Job Role</label>
                      <input type="text" placeholder="e.g. Senior Product Designer" className="form-input" />
                    </div>
                    <button className="btn btn-primary" style={{ padding: 'var(--space-2) var(--space-5)', alignSelf: 'flex-start' }}>
                      Save Profile Changes
                    </button>
                  </div>
                </div>

                <div className="card" style={{ padding: 'var(--space-5)' }}>
                  <h3 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--color-text-primary)', marginBottom: 'var(--space-4)', fontFamily: 'var(--font-heading)' }}>Security & Access</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                    {[
                      { icon: <Key size={20} />, label: 'Change Password' },
                      { icon: <Bell size={20} />, label: 'Notification Settings' },
                    ].map(({ icon, label }) => (
                      <button key={label} style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: 'var(--space-3) var(--space-4)', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)', backgroundColor: 'transparent', cursor: 'pointer', transition: 'border-color 0.2s' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', fontWeight: 700, color: 'var(--color-text-primary)', fontSize: '0.9375rem' }}>
                          <span style={{ color: 'var(--color-primary)', display: 'flex' }}>{icon}</span>
                          {label}
                        </span>
                        <ChevronRight size={20} style={{ color: 'var(--color-text-secondary)' }} />
                      </button>
                    ))}
                    <button style={{ width: '100%', display: 'flex', alignItems: 'center', padding: 'var(--space-3) var(--space-4)', borderRadius: 'var(--radius-md)', border: '1px solid rgba(235,87,87,0.3)', backgroundColor: 'transparent', cursor: 'pointer', marginTop: 'var(--space-2)', gap: 'var(--space-3)', fontWeight: 700, color: 'var(--color-error)', fontSize: '0.9375rem' }}>
                      <LogOut size={20} /> Delete My Account
                    </button>
                  </div>
                </div>
              </section>
            )}
          </motion.div>
        </div>
      </main>
    </div>
  );
}
