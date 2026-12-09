import React, { useState, useEffect } from 'react';
import { supabase } from '../supabaseClient';
import { useAuth } from '../context/AuthContext';
import { fetchLeadSubmissions, fetchQRAnalytics, toggleDynamicQR, updateDynamicQRDestination } from '../lib/dynamicQR';
import Seo from '../components/Seo';
import { FREE_DYNAMIC_QR_LIMIT, isProUser } from '../lib/plans';
import { DynamicUsage, UpgradeNotice } from '../components/PlanGate';
import {
  QrCode, Eye, TrendingUp, Activity, BarChart2, Smartphone, Monitor, Globe,
  Pause, Play, Edit2, Check, X, ExternalLink, Share2, Copy, Plus, Trash2,
  Calendar, Zap, ChevronRight, AlertCircle, Wifi, User, Link, MessageCircle,
  Search, Download,
} from 'lucide-react';

/* ======= Mini bar chart ======= */
function MiniBarChart({ data, color = '#A1A1AA', height = 48 }) {
  const max = Math.max(...data.map(d => d.count), 1);
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: '2px', height }}>
      {data.map((d, i) => (
        <div
          key={i}
          title={`${d.date}: ${d.count} scans`}
          style={{
            flex: 1,
            height: `${Math.max((d.count / max) * 100, 2)}%`,
            background: d.count > 0 ? color : 'rgba(255,255,255,0.06)',
            borderRadius: '2px 2px 0 0',
            transition: 'height 0.3s ease',
          }}
        />
      ))}
    </div>
  );
}

/* ======= Stat card ======= */
function StatCard({ icon: Icon, label, value, color, trend }) {
  return (
    <div style={{
      background: 'var(--bg-card)',
      border: '1px solid var(--border-subtle)',
      borderRadius: '14px',
      padding: '20px',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    }}>
      <div>
        <p style={{ fontSize: '12px', color: 'var(--text-secondary)', margin: '0 0 6px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          {label}
        </p>
        <p style={{ fontSize: '28px', fontFamily: 'Plus Jakarta Sans, Inter, sans-serif', fontWeight: 800, color: 'var(--text-primary)', margin: 0 }}>
          {value}
        </p>
        {trend !== undefined && (
          <p style={{ fontSize: '11px', color: trend >= 0 ? '#4ade80' : '#f87171', margin: '4px 0 0' }}>
            {trend >= 0 ? '↑' : '↓'} {Math.abs(trend)}% this week
          </p>
        )}
      </div>
      <div style={{
        width: 44, height: 44, borderRadius: '11px',
        background: `${color}18`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <Icon size={20} color={color} />
      </div>
    </div>
  );
}

/* ======= Breakdown bar ======= */
function BreakdownBar({ label, value, total, color }) {
  const pct = total > 0 ? Math.round((value / total) * 100) : 0;
  return (
    <div style={{ marginBottom: '10px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
        <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>{label}</span>
        <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-primary)' }}>{pct}%</span>
      </div>
      <div style={{ height: 6, background: 'rgba(255,255,255,0.07)', borderRadius: 99, overflow: 'hidden' }}>
        <div style={{
          height: '100%', width: `${pct}%`,
          background: color || '#FAFAFA',
          borderRadius: 99,
          transition: 'width 0.5s ease',
        }} />
      </div>
    </div>
  );
}

/* ======= Inline URL editor ======= */
function InlineEdit({ value, onSave, label = 'Destination URL' }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(value);

  const handleSave = () => {
    if (draft.trim()) {
      onSave(draft.trim());
      setEditing(false);
    }
  };

  if (!editing) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <span style={{ fontSize: '13px', color: 'var(--text-secondary)', fontFamily: 'monospace', wordBreak: 'break-all' }}>
          {value}
        </span>
        <button
          onClick={() => { setDraft(value); setEditing(true); }}
          className="btn-ghost"
          style={{ padding: '4px 8px', fontSize: '11px', flexShrink: 0 }}
        >
          <Edit2 size={11} /> Edit URL
        </button>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', gap: '8px' }}>
      <input
        type="url"
        value={draft}
        onChange={e => setDraft(e.target.value)}
        autoFocus
        className="dark-input"
        style={{ fontSize: '13px', padding: '8px 12px' }}
        placeholder="https://example.com"
        onKeyDown={e => { if (e.key === 'Enter') handleSave(); if (e.key === 'Escape') setEditing(false); }}
      />
      <button onClick={handleSave} className="btn-primary" style={{ padding: '8px 12px', fontSize: '12px', borderRadius: '8px', flexShrink: 0 }}>
        <Check size={13} /> Save
      </button>
      <button onClick={() => setEditing(false)} className="btn-ghost" style={{ padding: '8px', flexShrink: 0 }}>
        <X size={13} />
      </button>
    </div>
  );
}

/* ======= Analytics upsell (Free plan) ======= */
function AnalyticsUpsellModal({ qr, onClose }) {
  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/40 p-4" onClick={onClose} role="dialog" aria-modal="true" aria-label={`${qr.title} analytics`}>
      <div className="w-full max-w-md rounded-2xl border border-line bg-surface p-6 shadow-float" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-lg font-semibold">{qr.title}</h3>
            <p className="mt-1 text-[15px] text-fg-muted">
              <span className="font-semibold text-fg">{qr.scan_count || 0}</span> scans in total
            </p>
          </div>
          <button type="button" onClick={onClose} className="btn-ghost btn-sm" aria-label="Close"><X size={16} /></button>
        </div>
        <UpgradeNotice className="mt-5" title="Full scan analytics are part of Pro">
          See scans by day, device and operating system, and export them to CSV.
        </UpgradeNotice>
      </div>
    </div>
  );
}

/* ======= Analytics Modal ======= */
function AnalyticsModal({ qr, onClose }) {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await fetchQRAnalytics(qr.id);
        setAnalytics(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [qr.id]);

  const exportAnalyticsCsv = () => {
    if (!analytics) return;
    const rows = [
      ['Date', 'Scans'],
      ...analytics.timeline.map((d) => [d.date, String(d.count)]),
      [],
      ['Device', 'Count'],
      ...Object.entries(analytics.deviceBreakdown).map(([k, v]) => [k, String(v)]),
      [],
      ['Browser', 'Count'],
      ...Object.entries(analytics.browserBreakdown).map(([k, v]) => [k, String(v)]),
    ];
    const csv = rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `qr-analytics-${qr.short_id || qr.id}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      style={{
        position: 'fixed', inset: 0, zIndex: 999,
        background: 'rgba(0,0,0,0.65)', backdropFilter: 'blur(6px)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '24px',
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: 'var(--bg-card)',
          border: '1px solid var(--border-subtle)',
          borderRadius: '20px',
          padding: '32px',
          maxWidth: '680px',
          width: '100%',
          maxHeight: '85vh',
          overflowY: 'auto',
          boxShadow: 'var(--shadow-card)',
        }}
        onClick={e => e.stopPropagation()}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px', gap: '12px' }}>
          <div>
            <h3 style={{ fontFamily: 'Plus Jakarta Sans, Inter, sans-serif', fontWeight: 700, fontSize: '18px', color: 'var(--text-primary)', margin: 0 }}>
              {qr.title} — Analytics
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '13px', margin: '4px 0 0' }}>
              Scan performance overview
            </p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            {!loading && analytics && (
              <button onClick={exportAnalyticsCsv} className="btn-secondary" style={{ padding: '7px 12px', fontSize: '12px' }}>
                <Download size={13} />
                Export CSV
              </button>
            )}
            <button onClick={onClose} className="btn-ghost" style={{ padding: '8px 12px' }}>
              <X size={16} />
            </button>
          </div>
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '40px' }}>
            <div style={{ width: 32, height: 32, border: '3px solid var(--border-subtle)', borderTopColor: 'var(--text-primary)', borderRadius: '50%', animation: 'spin 1s linear infinite', margin: '0 auto' }} />
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {/* Total */}
            <div style={{
              display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px,1fr))', gap: '12px',
            }}>
              <div style={{ background: 'var(--bg-primary)', borderRadius: '12px', padding: '16px', textAlign: 'center', border: '1px solid var(--border-subtle)' }}>
                <p style={{ fontSize: '32px', fontFamily: 'Plus Jakarta Sans', fontWeight: 800, color: 'var(--text-primary)', margin: 0 }}>{analytics.total}</p>
                <p style={{ fontSize: '12px', color: 'var(--text-secondary)', margin: '4px 0 0' }}>Total Scans</p>
              </div>
              <div style={{ background: 'var(--bg-primary)', borderRadius: '12px', padding: '16px', textAlign: 'center', border: '1px solid var(--border-subtle)' }}>
                <p style={{ fontSize: '32px', fontFamily: 'Plus Jakarta Sans', fontWeight: 800, color: '#10b981', margin: 0 }}>
                  {analytics.timeline.filter(d => {
                    const today = new Date();
                    const dDate = new Date(d.date);
                    const diffDays = (today - dDate) / (1000 * 60 * 60 * 24);
                    return diffDays <= 7;
                  }).reduce((s, d) => s + d.count, 0)}
                </p>
                <p style={{ fontSize: '12px', color: 'var(--text-secondary)', margin: '4px 0 0' }}>Last 7 Days</p>
              </div>
              <div style={{ background: 'var(--bg-primary)', borderRadius: '12px', padding: '16px', textAlign: 'center', border: '1px solid var(--border-subtle)' }}>
                <p style={{ fontSize: '32px', fontFamily: 'Plus Jakarta Sans', fontWeight: 800, color: 'var(--text-primary)', margin: 0 }}>
                  {analytics.timeline[analytics.timeline.length - 1]?.count || 0}
                </p>
                <p style={{ fontSize: '12px', color: 'var(--text-secondary)', margin: '4px 0 0' }}>Today</p>
              </div>
            </div>

            {/* Timeline chart */}
            <div style={{ background: 'var(--bg-card)', borderRadius: '12px', padding: '20px', border: '1px solid var(--border-subtle)' }}>
              <p style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-primary)', margin: '0 0 16px' }}>Scans — Last 30 Days</p>
              <MiniBarChart data={analytics.timeline} color="#A1A1AA" height={80} />
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '6px' }}>
                <span style={{ fontSize: '10px', color: 'var(--text-muted)' }}>30 days ago</span>
                <span style={{ fontSize: '10px', color: 'var(--text-muted)' }}>Today</span>
              </div>
            </div>

            {/* Breakdowns */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px,1fr))', gap: '16px' }}>
              {/* Device */}
              <div style={{ background: 'var(--bg-card)', borderRadius: '12px', padding: '16px', border: '1px solid var(--border-subtle)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '14px' }}>
                  <Smartphone size={14} color="#A1A1AA" />
                  <p style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-primary)', margin: 0 }}>Device</p>
                </div>
                {Object.entries(analytics.deviceBreakdown).map(([k, v]) => (
                  <BreakdownBar key={k} label={k} value={v} total={analytics.total} color="#A1A1AA" />
                ))}
                {Object.keys(analytics.deviceBreakdown).length === 0 && (
                  <p style={{ color: 'var(--text-muted)', fontSize: '13px' }}>No data yet</p>
                )}
              </div>

              {/* Browser */}
              <div style={{ background: 'var(--bg-card)', borderRadius: '12px', padding: '16px', border: '1px solid var(--border-subtle)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '14px' }}>
                  <Globe size={14} color="#A1A1AA" />
                  <p style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-primary)', margin: 0 }}>Browser</p>
                </div>
                {Object.entries(analytics.browserBreakdown).map(([k, v]) => (
                  <BreakdownBar key={k} label={k} value={v} total={analytics.total} color="#A1A1AA" />
                ))}
                {Object.keys(analytics.browserBreakdown).length === 0 && (
                  <p style={{ color: 'var(--text-muted)', fontSize: '13px' }}>No data yet</p>
                )}
              </div>
            </div>

            {analytics.total === 0 && (
              <div style={{ textAlign: 'center', padding: '16px', background: 'var(--bg-inset)', borderRadius: '12px', border: '1px solid var(--border-subtle)' }}>
                <Activity size={24} color="#A1A1AA" style={{ margin: '0 auto 8px', display: 'block' }} />
                <p style={{ color: 'var(--text-secondary)', fontSize: '14px', margin: 0 }}>
                  No scans recorded yet. Share your QR code to start tracking!
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

/* ======= Lead / RSVP Modal ======= */
function LeadSubmissionsModal({ qr, onClose }) {
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await fetchLeadSubmissions(qr.id);
        setSubmissions(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [qr.id]);

  const exportCsv = () => {
    if (submissions.length === 0) return;
    const keys = Array.from(
      new Set(submissions.flatMap((entry) => Object.keys(entry.data || {})))
    );
    const header = ['submitted_at', ...keys];
    const lines = submissions.map((entry) => {
      const row = [
        new Date(entry.created_at).toISOString(),
        ...keys.map((key) => {
          const value = entry.data?.[key] ?? '';
          return `"${String(value).replace(/"/g, '""')}"`;
        }),
      ];
      return row.join(',');
    });

    const csv = [header.join(','), ...lines].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${qr.title.toLowerCase().replace(/\s+/g, '-')}-responses.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      style={{
        position: 'fixed', inset: 0, zIndex: 999,
        background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(8px)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '24px',
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: 'var(--bg-card)',
          border: '1px solid rgba(255,255,255,0.1)',
          borderRadius: '20px',
          padding: '32px',
          maxWidth: '860px',
          width: '100%',
          maxHeight: '85vh',
          overflowY: 'auto',
          boxShadow: '0 24px 80px rgba(0,0,0,0.6)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, marginBottom: '24px', flexWrap: 'wrap' }}>
          <div>
            <h3 style={{ fontFamily: 'Plus Jakarta Sans, Inter, sans-serif', fontWeight: 700, fontSize: '18px', color: 'var(--text-primary)', margin: 0 }}>
              {qr.title} — Responses
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '13px', margin: '4px 0 0' }}>
              RSVP and lead capture submissions
            </p>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button onClick={exportCsv} className="btn-secondary" style={{ padding: '8px 12px', fontSize: 12 }} disabled={submissions.length === 0}>
              Export CSV
            </button>
            <button onClick={onClose} className="btn-ghost" style={{ padding: '8px 12px' }}>
              <X size={16} />
            </button>
          </div>
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '40px' }}>
            <div style={{ width: 32, height: 32, border: '2px solid var(--border-subtle)', borderTopColor: 'var(--text-primary)', borderRadius: '50%', animation: 'spin 1s linear infinite', margin: '0 auto' }} />
          </div>
        ) : submissions.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '20px', background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', borderRadius: 16 }}>
            <p style={{ color: 'var(--text-secondary)', fontSize: 14, margin: 0 }}>
              No submissions yet. Share the QR code to start collecting RSVPs or leads.
            </p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {submissions.map((entry) => (
              <div key={entry.id} style={{ padding: 16, borderRadius: 14, border: '1px solid var(--border-subtle)', background: 'var(--bg-card)' }}>
                <p style={{ color: 'var(--text-muted)', fontSize: 11, margin: '0 0 10px', textTransform: 'uppercase', letterSpacing: '.08em' }}>
                  Submitted {new Date(entry.created_at).toLocaleString('en-IN')}
                </p>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 10 }}>
                  {Object.entries(entry.data || {}).map(([key, value]) => (
                    <div key={key}>
                      <p style={{ color: 'var(--text-muted)', fontSize: 11, margin: '0 0 4px', textTransform: 'uppercase', letterSpacing: '.08em' }}>
                        {key.replace(/_/g, ' ')}
                      </p>
                      <p style={{ color: 'var(--text-primary)', fontSize: 13, margin: 0, lineHeight: 1.6 }}>
                        {String(value || '—')}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ======= Main Dashboard ======= */
function Dashboard() {
  const { user } = useAuth();
  const [staticQRs, setStaticQRs] = useState([]);
  const [dynamicQRs, setDynamicQRs] = useState([]);
  const [socialHubs, setSocialHubs] = useState([]);
  const [stats, setStats] = useState({ totalQRs: 0, totalScans: 0, dynamicQRs: 0, thisMonth: 0 });
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('dynamic'); // 'dynamic' | 'static' | 'hubs'
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState(null);
  const [analyticsModal, setAnalyticsModal] = useState(null); // dynamic QR for analytics
  const [leadModal, setLeadModal] = useState(null);
  const isPro = isProUser(user);
  // On Free, only the 5 oldest dynamic codes stay live (enforced at scan time).
  const overLimitIds = React.useMemo(() => {
    if (isPro) return new Set();
    const oldestFirst = [...dynamicQRs].sort((a, b) => new Date(a.created_at) - new Date(b.created_at));
    return new Set(oldestFirst.slice(FREE_DYNAMIC_QR_LIMIT).map((q) => q.id));
  }, [dynamicQRs, isPro]);

  useEffect(() => {
    if (!user) return;
    loadAll();
  }, [user]);

  const loadAll = async () => {
    setLoading(true);
    try {
      // Static QRs
      const { data: staticData } = await supabase
        .from('qr_codes')
        .select('id, content_type, content_data, created_at, image_url')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      // Dynamic QRs
      const { data: dynamicData } = await supabase
        .from('dynamic_qrs')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      // Social Hubs
      const { data: hubData } = await supabase
        .from('social_hubs')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      setStaticQRs(staticData || []);
      setDynamicQRs(dynamicData || []);
      setSocialHubs(hubData || []);

      const totalScans = (dynamicData || []).reduce((s, q) => s + (q.scan_count || 0), 0);
      const now = new Date();
      const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
      const thisMonth = [...(staticData || []), ...(dynamicData || [])].filter(q => new Date(q.created_at) >= startOfMonth).length;

      setStats({
        totalQRs: (staticData?.length || 0) + (dynamicData?.length || 0),
        totalScans,
        dynamicQRs: dynamicData?.length || 0,
        thisMonth,
      });
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleDynamic = async (qr) => {
    try {
      const updated = await toggleDynamicQR(qr.id, !qr.is_active);
      setDynamicQRs(prev => prev.map(q => q.id === qr.id ? updated : q));
    } catch (err) {
      console.error(err);
    }
  };

  const handleUpdateDestination = async (qr, newUrl) => {
    try {
      const updated = await updateDynamicQRDestination(qr.id, newUrl);
      setDynamicQRs(prev => prev.map(q => q.id === qr.id ? updated : q));
    } catch (err) {
      console.error(err);
    }
  };

  const copyToClipboard = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const formatDate = (d) => new Date(d).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' });

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredDynamicQRs = normalizedQuery
    ? dynamicQRs.filter((qr) =>
        [qr.title, qr.destination_url, qr.short_id].some((v) => String(v || '').toLowerCase().includes(normalizedQuery))
      )
    : dynamicQRs;
  const filteredStaticQRs = normalizedQuery
    ? staticQRs.filter((qr) =>
        [qr.content_type, qr.content_data].some((v) => String(v || '').toLowerCase().includes(normalizedQuery))
      )
    : staticQRs;
  const filteredSocialHubs = normalizedQuery
    ? socialHubs.filter((hub) =>
        [hub.title, hub.bio, hub.short_id].some((v) => String(v || '').toLowerCase().includes(normalizedQuery))
      )
    : socialHubs;

  const TABS = [
    { id: 'dynamic', label: 'Dynamic QRs', count: dynamicQRs.length, icon: Zap },
    { id: 'static', label: 'Static QRs', count: staticQRs.length, icon: QrCode },
    { id: 'hubs', label: 'Social Hubs', count: socialHubs.length, icon: Globe },
  ];

  if (loading) {
    return (
      <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ width: 40, height: 40, border: '2px solid var(--border-subtle)', borderTopColor: 'var(--text-primary)', borderRadius: '50%', animation: 'spin 1s linear infinite', margin: '0 auto 16px' }} />
          <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <Seo title="Dashboard" description="Manage your dynamic QR codes, scan analytics, and social hubs." path="/dashboard" robots="noindex,nofollow" />

      {analyticsModal && (isPro ? (
        <AnalyticsModal qr={analyticsModal} onClose={() => setAnalyticsModal(null)} />
      ) : (
        <AnalyticsUpsellModal qr={analyticsModal} onClose={() => setAnalyticsModal(null)} />
      ))}
      {leadModal && (
        <LeadSubmissionsModal qr={leadModal} onClose={() => setLeadModal(null)} />
      )}

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '32px 24px 80px' }}>
        {/* Page header */}
        <div className="mb-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <h1 className="text-display-md">Dashboard</h1>
            <p className="mt-2 text-[15px] text-fg-muted">Manage your QR codes and track how they perform.</p>
          </div>
          <div className="w-full rounded-2xl border border-line bg-surface p-4 md:w-[320px]">
            <div className="flex items-center justify-between">
              <span className="text-[13px] text-fg-muted">Your plan</span>
              <span className={isPro ? 'badge badge-brand' : 'badge badge-purple'}>{isPro ? 'Pro' : 'Free'}</span>
            </div>
            {isPro ? (
              <p className="mt-2 text-[13px] text-fg-muted">
                Unlimited dynamic codes and full analytics
                {user?.plan_expires_at ? ` · until ${new Date(user.plan_expires_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}` : ''}.
                {user?.plan_expires_at && (
                  <> <Link to="/pricing" className="font-medium text-brand-ink hover:underline">Extend</Link></>
                )}
              </p>
            ) : (
              <>
                <DynamicUsage className="mt-3" count={dynamicQRs.length} limit={FREE_DYNAMIC_QR_LIMIT} />
                {overLimitIds.size > 0 ? (
                  <p className="mt-2 text-[12px] text-warning">
                    {overLimitIds.size} newer {overLimitIds.size === 1 ? 'code is' : 'codes are'} inactive until you upgrade.
                  </p>
                ) : (
                  <Link to="/pricing" className="mt-2 inline-block text-[12px] font-medium text-brand-ink hover:underline">Upgrade to Pro · from ₹499</Link>
                )}
              </>
            )}
          </div>
        </div>

        {/* Stats row */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px,1fr))', gap: '16px', marginBottom: '32px' }}>
          <StatCard icon={QrCode} label="Total QR Codes" value={stats.totalQRs} color="#A1A1AA" />
          <StatCard icon={Eye} label="Total Scans" value={stats.totalScans} color="#A1A1AA" />
          <StatCard icon={Zap} label="Dynamic QRs" value={stats.dynamicQRs} color="#A1A1AA" />
          <StatCard icon={TrendingUp} label="Created This Month" value={stats.thisMonth} color="#10b981" />
        </div>

        {/* Tabs & Search */}
        <div style={{
          display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '12px',
          borderBottom: '1px solid var(--border-subtle)',
          marginBottom: '24px', paddingBottom: '8px',
        }}>
          <div className="no-scrollbar" style={{ display: 'flex', gap: '4px', overflowX: 'auto', maxWidth: '100%' }}>
            {TABS.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  display: 'flex', alignItems: 'center', gap: '7px',
                  padding: '10px 16px',
                  border: 'none',
                  borderBottom: activeTab === tab.id ? '2px solid var(--text-primary)' : '2px solid transparent',
                  background: 'transparent',
                  color: activeTab === tab.id ? 'var(--text-primary)' : 'var(--text-secondary)',
                  fontSize: '14px', fontWeight: activeTab === tab.id ? 600 : 400,
                  cursor: 'pointer', transition: 'all 0.15s',
                  borderRadius: '0',
                  fontFamily: 'Inter, sans-serif',
                  whiteSpace: 'nowrap',
                  flexShrink: 0,
                }}
              >
                <tab.icon size={14} />
                {tab.label}
                <span style={{
                  fontSize: '11px', padding: '1px 7px', borderRadius: '99px',
                  background: 'var(--bg-inset)',
                  color: activeTab === tab.id ? 'var(--text-primary)' : 'var(--text-muted)',
                }}>{tab.count}</span>
              </button>
            ))}
          </div>

          <div style={{ position: 'relative', minWidth: '220px', maxWidth: '300px', width: '100%' }}>
            <Search size={14} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search QR codes..."
              className="dark-input"
              style={{ paddingLeft: '36px', height: '38px', fontSize: '13px' }}
            />
          </div>
        </div>

        {/* === DYNAMIC QRs TAB === */}
        {activeTab === 'dynamic' && (
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', marginBottom: '16px' }}>
              <p style={{ color: 'var(--text-secondary)', fontSize: '14px', margin: 0 }}>
                Dynamic QRs can be edited, paused, and tracked after printing.
              </p>
              <a href="/" className="btn-primary" style={{ textDecoration: 'none', padding: '9px 16px', fontSize: '13px' }}>
                <Plus size={14} /> New Dynamic QR
              </a>
            </div>

            {filteredDynamicQRs.length === 0 ? (
              <div style={{
                background: 'var(--bg-card)', border: '1px solid var(--border-subtle)',
                borderRadius: '16px', padding: '48px', textAlign: 'center',
              }}>
                <Zap size={40} color="#A1A1AA" style={{ margin: '0 auto 16px', display: 'block', opacity: 0.5 }} />
                <h3 style={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '8px' }}>No Dynamic QRs Yet</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '24px' }}>
                  Create a Dynamic QR to track scans and edit the destination after printing.
                </p>
                <a href="/" className="btn-primary" style={{ textDecoration: 'none' }}>
                  Create Dynamic QR →
                </a>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {filteredDynamicQRs.map(qr => {
                  const redirectUrl = `${window.location.origin}/r/${qr.short_id}`;
                  return (
                    <div
                      key={qr.id}
                      style={{
                        background: 'var(--bg-card)',
                        border: `1px solid ${qr.is_active ? 'rgba(255,255,255,0.08)' : 'rgba(239,68,68,0.2)'}`,
                        borderRadius: '14px',
                        padding: '20px',
                        transition: 'all 0.2s',
                        opacity: qr.is_active ? 1 : 0.7,
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px', flexWrap: 'wrap' }}>
                        {/* Status dot */}
                        <div style={{
                          width: 10, height: 10, borderRadius: '50%',
                          background: qr.is_active ? '#4ade80' : '#ef4444',
                          flexShrink: 0, marginTop: '5px',
                          boxShadow: qr.is_active ? '0 0 8px rgba(74,222,128,0.5)' : '0 0 8px rgba(239,68,68,0.4)',
                        }} />

                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px', flexWrap: 'wrap' }}>
                            <h3 style={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 600, fontSize: '15px', color: 'var(--text-primary)', margin: 0 }}>
                              {qr.title}
                            </h3>
                            <span className="badge badge-purple" style={{ fontSize: '10px' }}>{qr.qr_type}</span>
                            {qr.lead_capture_enabled && (
                              <span className="badge badge-green" style={{ fontSize: '10px' }}>RSVP / Form</span>
                            )}
                            {!qr.is_active && (
                              <span style={{ fontSize: '10px', padding: '2px 8px', borderRadius: '99px', background: 'rgba(239,68,68,0.1)', color: '#f87171', border: '1px solid rgba(239,68,68,0.2)' }}>
                                Paused
                              </span>
                            )}
                            {overLimitIds.has(qr.id) && (
                              <Link to="/pricing" className="rounded-full border border-warning/30 bg-warning/10 px-2 py-0.5 text-[10px] font-medium text-warning" title="Free plan includes 5 live dynamic codes">
                                Inactive on Free plan · Upgrade
                              </Link>
                            )}
                          </div>

                          {/* Editable destination */}
                          <div style={{ marginBottom: '12px' }}>
                            <InlineEdit
                              value={qr.destination_url}
                              onSave={(url) => handleUpdateDestination(qr, url)}
                            />
                          </div>

                          {/* Redirect URL */}
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px', flexWrap: 'wrap' }}>
                            <span style={{ fontSize: '11px', color: 'var(--text-muted)', fontFamily: 'monospace', wordBreak: 'break-all' }}>
                              QR → {redirectUrl}
                            </span>
                            <button
                              onClick={() => copyToClipboard(redirectUrl, qr.id + '-url')}
                              className="btn-ghost"
                              style={{ padding: '3px 8px', fontSize: '10px' }}
                            >
                              {copiedId === qr.id + '-url' ? <Check size={10} /> : <Copy size={10} />}
                              {copiedId === qr.id + '-url' ? 'Copied!' : 'Copy'}
                            </button>
                          </div>

                          {/* Stats row */}
                          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
                            <span style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '13px', color: 'var(--text-secondary)' }}>
                              <Eye size={13} /> {qr.scan_count || 0} scans
                            </span>
                            <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                              Created {formatDate(qr.created_at)}
                            </span>
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="flex flex-row sm:flex-col gap-2 flex-shrink-0 flex-wrap w-full sm:w-auto">
                          <button
                            onClick={() => setAnalyticsModal(qr)}
                            className="btn-secondary"
                            style={{ padding: '7px 12px', fontSize: '12px', borderRadius: '8px' }}
                          >
                            <BarChart2 size={12} /> Analytics
                          </button>
                          {qr.lead_capture_enabled && (
                            <button
                              onClick={() => setLeadModal(qr)}
                              className="btn-secondary"
                              style={{ padding: '7px 12px', fontSize: '12px', borderRadius: '8px' }}
                            >
                              <User size={12} /> Responses
                            </button>
                          )}
                          <button
                            onClick={() => handleToggleDynamic(qr)}
                            className="btn-ghost"
                            style={{
                              padding: '7px 12px', fontSize: '12px', borderRadius: '8px',
                              color: qr.is_active ? '#f87171' : '#4ade80',
                            }}
                          >
                            {qr.is_active ? <><Pause size={12} /> Pause</> : <><Play size={12} /> Resume</>}
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* === STATIC QRs TAB === */}
        {activeTab === 'static' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {filteredStaticQRs.length === 0 ? (
              <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', borderRadius: '16px', padding: '48px', textAlign: 'center' }}>
                <QrCode size={40} color="#A1A1AA" style={{ margin: '0 auto 16px', display: 'block', opacity: 0.5 }} />
                <p style={{ color: 'var(--text-secondary)' }}>No QR codes saved yet.</p>
                <a href="/" className="btn-primary" style={{ textDecoration: 'none', display: 'inline-flex', marginTop: '16px' }}>
                  Create QR Code →
                </a>
              </div>
            ) : (
              filteredStaticQRs.map(qr => (
                <div key={qr.id} style={{
                  background: 'var(--bg-card)', border: '1px solid var(--border-subtle)',
                  borderRadius: '14px', padding: '16px 20px',
                  display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap',
                }}>
                  {qr.image_url && (
                    <img src={qr.image_url} alt="" style={{ width: 48, height: 48, borderRadius: '8px', objectFit: 'cover', background: '#fff', flexShrink: 0 }} />
                  )}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <span className="badge badge-purple" style={{ marginBottom: '6px', display: 'inline-flex' }}>{qr.content_type}</span>
                    <p style={{ fontSize: '13px', color: 'var(--text-secondary)', margin: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {qr.content_data}
                    </p>
                  </div>
                  <div style={{ flexShrink: 0, textAlign: 'right' }}>
                    <p style={{ fontSize: '11px', color: 'var(--text-muted)', margin: 0 }}>{formatDate(qr.created_at)}</p>
                    <button
                      onClick={() => copyToClipboard(`${window.location.origin}/qr/${qr.id}`, qr.id)}
                      className="btn-ghost"
                      style={{ fontSize: '11px', padding: '4px 8px', marginTop: '6px' }}
                    >
                      {copiedId === qr.id ? <><Check size={10} /> Copied</> : <><Share2 size={10} /> Share</>}
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* === SOCIAL HUBS TAB === */}
        {activeTab === 'hubs' && (
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', marginBottom: '16px' }}>
              <p style={{ color: 'var(--text-secondary)', fontSize: '14px', margin: 0 }}>
                Share all your links in one QR code — like a personal Linktree.
              </p>
              <a href="/?tab=social-hub" className="btn-primary" style={{ textDecoration: 'none', padding: '9px 16px', fontSize: '13px' }}>
                <Plus size={14} /> New Hub
              </a>
            </div>

            {filteredSocialHubs.length === 0 ? (
              <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', borderRadius: '16px', padding: '48px', textAlign: 'center' }}>
                <Globe size={40} color="#A1A1AA" style={{ margin: '0 auto 16px', display: 'block', opacity: 0.5 }} />
                <h3 style={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '8px' }}>No Social Hubs Yet</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '24px' }}>
                  Create a social hub to share all your links with one QR code.
                </p>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {filteredSocialHubs.map(hub => {
                  const hubUrl = `${window.location.origin}/hub/${hub.short_id}`;
                  const links = Array.isArray(hub.links) ? hub.links : [];
                  return (
                    <div key={hub.id} style={{
                      background: 'var(--bg-card)', border: '1px solid var(--border-subtle)',
                      borderRadius: '14px', padding: '20px',
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                        <div style={{
                          width: 40, height: 40, borderRadius: '10px',
                          background: 'var(--bg-inset)',
                          border: '1px solid var(--border-subtle)',
                          display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                        }}>
                          <span style={{ fontWeight: 700, color: 'var(--text-primary)', fontSize: '15px' }}>{hub.title.charAt(0)}</span>
                        </div>
                        <div style={{ flex: 1 }}>
                          <h3 style={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 600, fontSize: '15px', color: 'var(--text-primary)', margin: 0 }}>{hub.title}</h3>
                          <p style={{ fontSize: '12px', color: 'var(--text-muted)', margin: '2px 0 0' }}>{links.length} links • {hub.scan_count || 0} scans</p>
                        </div>
                        <div style={{ display: 'flex', gap: '8px' }}>
                          <a href={hubUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost" style={{ padding: '7px 12px', fontSize: '12px', textDecoration: 'none' }}>
                            <ExternalLink size={12} /> Preview
                          </a>
                          <button onClick={() => copyToClipboard(hubUrl, hub.id)} className="btn-secondary" style={{ padding: '7px 12px', fontSize: '12px', borderRadius: '8px' }}>
                            {copiedId === hub.id ? <><Check size={12} /> Copied</> : <><Copy size={12} /> Copy Link</>}
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </>
  );
}

export default Dashboard;
