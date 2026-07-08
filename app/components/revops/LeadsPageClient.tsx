'use client';

import { useState, useMemo, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { leadDataRecords, leadScoreDistribution, type LeadRecord } from './mockData';

// ─── Types & config ────────────────────────────────────────────────────────────

type FilterTab = 'All' | 'Hot' | 'Warm' | 'Cold' | 'Meeting Booked' | 'Follow-up Needed';
type ViewMode = 'cards' | 'table';

const TEMP_CONFIG: Record<string, { color: string; icon: string; badgeCls: string }> = {
  Hot:  { color: '#EF4444', icon: '🔥', badgeCls: 'bg-red-50 text-red-600 border-red-200' },
  Warm: { color: '#F59E0B', icon: '⚡', badgeCls: 'bg-amber-50 text-amber-600 border-amber-200' },
  Cold: { color: '#94A3B8', icon: '❄',  badgeCls: 'bg-slate-100 text-slate-500 border-slate-200' },
};

const STAGE_CLS: Record<string, string> = {
  'Opportunity Created': 'bg-emerald-100 text-emerald-700',
  'Meeting Booked':      'bg-blue-100 text-blue-700',
  'Meeting Requested':   'bg-indigo-100 text-indigo-700',
  'Qualified':           'bg-violet-100 text-violet-700',
  'Follow-up Needed':    'bg-orange-100 text-orange-700',
  'Nurture':             'bg-slate-100 text-slate-500',
};

const TABS: { key: FilterTab; label: string; dot: string; count: number }[] = [
  { key: 'All',             label: 'All',        dot: 'bg-slate-400',   count: 1842 },
  { key: 'Hot',             label: 'Hot',        dot: 'bg-red-500',     count: 218  },
  { key: 'Warm',            label: 'Warm',       dot: 'bg-amber-500',   count: 156  },
  { key: 'Cold',            label: 'Cold',       dot: 'bg-slate-400',   count: 48   },
  { key: 'Meeting Booked',  label: 'Booked',     dot: 'bg-emerald-500', count: 98   },
  { key: 'Follow-up Needed',label: 'Follow-up',  dot: 'bg-orange-500',  count: 74   },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

function filterLeads(records: LeadRecord[], tab: FilterTab, search: string): LeadRecord[] {
  let out = [...records];
  if (tab === 'Hot')              out = out.filter(l => l.temperature === 'Hot');
  else if (tab === 'Warm')        out = out.filter(l => l.temperature === 'Warm');
  else if (tab === 'Cold')        out = out.filter(l => l.temperature === 'Cold');
  else if (tab === 'Meeting Booked')   out = out.filter(l => l.meetingStatus === 'Meeting Booked');
  else if (tab === 'Follow-up Needed') out = out.filter(l => l.meetingStatus === 'Follow-up Needed');

  if (search.trim()) {
    const q = search.toLowerCase();
    out = out.filter(l =>
      l.name.toLowerCase().includes(q) ||
      l.company.toLowerCase().includes(q) ||
      l.email.toLowerCase().includes(q),
    );
  }
  return out;
}

function initials(name: string) {
  return name.split(' ').map(n => n[0]).join('');
}

// ─── Score ring ───────────────────────────────────────────────────────────────

function ScoreRing({ score, size = 48 }: { score: number; size?: number }) {
  const r = (size / 2) - 5;
  const circ = 2 * Math.PI * r;
  const offset = circ - (score / 100) * circ;
  const stroke = score >= 85 ? '#10B981' : score >= 70 ? '#F59E0B' : '#94A3B8';
  return (
    <div className="relative flex-shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#F1F5F9" strokeWidth="4" />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={stroke} strokeWidth="4"
          strokeDasharray={circ} strokeDashoffset={offset} strokeLinecap="round" />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center text-xs font-bold text-slate-800">
        {score}
      </span>
    </div>
  );
}

// ─── Mini score distribution chart ───────────────────────────────────────────

function ScoreDistributionChart() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);
  if (!mounted) return <div className="h-[80px]" />;
  return (
    <ResponsiveContainer width="100%" height={80}>
      <BarChart data={leadScoreDistribution} margin={{ top: 0, right: 0, left: -24, bottom: 0 }} barSize={22}>
        <XAxis dataKey="range" tick={{ fill: '#94A3B8', fontSize: 10 }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fill: '#94A3B8', fontSize: 10 }} axisLine={false} tickLine={false} />
        <Tooltip
          content={({ active, payload }) => {
            if (!active || !payload?.length) return null;
            return (
              <div className="bg-white border border-slate-200 rounded-lg shadow px-3 py-1.5">
                <p className="text-xs font-bold text-slate-700">{payload[0].payload.range}: {payload[0].value}</p>
              </div>
            );
          }}
          cursor={false}
        />
        <Bar dataKey="count" radius={[4, 4, 0, 0]}>
          {leadScoreDistribution.map(e => <Cell key={e.range} fill={e.color} />)}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}

// ─── Lead Card (card-grid view) ───────────────────────────────────────────────

function LeadCard({ lead, onClick, isSelected }: { lead: LeadRecord; onClick: () => void; isSelected: boolean }) {
  const tc = TEMP_CONFIG[lead.temperature] ?? TEMP_CONFIG.Cold;
  const stageCls = STAGE_CLS[lead.stage] ?? 'bg-slate-100 text-slate-500';

  return (
    <button
      onClick={onClick}
      className={`w-full text-left bg-white rounded-2xl border transition-all duration-150 p-4 hover:shadow-md ${
        isSelected
          ? 'border-violet-400 ring-2 ring-violet-100 shadow-md'
          : 'border-slate-200 hover:border-violet-300'
      }`}
    >
      {/* Top row */}
      <div className="flex items-start justify-between mb-2.5">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-400 to-indigo-500 flex items-center justify-center flex-shrink-0">
            <span className="text-white text-xs font-bold">{initials(lead.name)}</span>
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-900 leading-tight">{lead.name}</p>
            <p className="text-xs text-slate-500 leading-tight">{lead.company}</p>
          </div>
        </div>
        <ScoreRing score={lead.score} size={44} />
      </div>

      {/* Email */}
      <p className="text-xs text-slate-400 truncate mb-2.5">{lead.email}</p>

      {/* Badges */}
      <div className="flex flex-wrap gap-1.5 mb-3">
        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium border ${tc.badgeCls}`}>
          <span className="text-[10px] leading-none">{tc.icon}</span>
          {lead.temperature}
        </span>
        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${stageCls}`}>
          {lead.stage}
        </span>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between pt-2.5 border-t border-slate-100">
        <span className="text-xs text-slate-400">
          <span className="font-medium text-slate-600">{lead.source}</span>
        </span>
        <span className="text-xs font-bold text-slate-800">{lead.budget}</span>
      </div>
    </button>
  );
}

// ─── Detail slide-over panel ──────────────────────────────────────────────────

function DetailPanel({ lead, onClose }: { lead: LeadRecord; onClose: () => void }) {
  const tc = TEMP_CONFIG[lead.temperature] ?? TEMP_CONFIG.Cold;
  const stageCls = STAGE_CLS[lead.stage] ?? 'bg-slate-100 text-slate-500';

  const timeline = [
    { label: 'AI score generated',          time: '2h ago', icon: '⚡', cls: 'bg-violet-100 text-violet-600' },
    { label: 'Email validated via ZeroBounce', time: '2h ago', icon: '✓',  cls: 'bg-emerald-100 text-emerald-600' },
    { label: 'CRM record created in Salesforce', time: '3h ago', icon: '☁', cls: 'bg-blue-100 text-blue-600' },
    { label: 'Lead captured from form',     time: '3h ago', icon: '📥', cls: 'bg-slate-100 text-slate-500' },
  ];

  return (
    <div className="flex flex-col h-full bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden">
      {/* Gradient hero */}
      <div className="relative bg-gradient-to-br from-violet-600 via-indigo-600 to-blue-700 px-5 pt-5 pb-14">
        <button
          onClick={onClose}
          className="absolute top-3.5 right-3.5 w-7 h-7 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={2.5} className="w-3.5 h-3.5">
            <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center flex-shrink-0">
            <span className="text-white font-bold text-base">{initials(lead.name)}</span>
          </div>
          <div>
            <p className="text-white font-bold text-base leading-tight">{lead.name}</p>
            <p className="text-white/70 text-sm">{lead.company}</p>
            <p className="text-white/50 text-xs truncate max-w-[180px]">{lead.email}</p>
          </div>
        </div>
      </div>

      {/* Floating score card */}
      <div className="mx-4 -mt-8 bg-white rounded-2xl border border-slate-200 shadow-md p-3.5 mb-3">
        <div className="flex items-center gap-3">
          <ScoreRing score={lead.score} size={48} />
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-1">
              <p className="text-xs text-slate-400">AI Lead Score</p>
              <span className={`px-2 py-0.5 rounded-full text-xs font-medium border ${tc.badgeCls}`}>
                {tc.icon} {lead.temperature}
              </span>
            </div>
            <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all"
                style={{
                  width: `${lead.score}%`,
                  backgroundColor: lead.score >= 85 ? '#10B981' : lead.score >= 70 ? '#F59E0B' : '#94A3B8',
                }}
              />
            </div>
            <p className="text-[11px] text-slate-400 mt-1">
              {lead.score >= 85 ? 'Highly qualified — contact immediately' :
               lead.score >= 70 ? 'Qualified — schedule meeting' : 'Needs nurturing before outreach'}
            </p>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 space-y-4 pb-4">
        {/* Stage */}
        <div className="flex items-center gap-2">
          <span className={`px-2.5 py-1 rounded-lg text-xs font-semibold ${stageCls}`}>{lead.stage}</span>
          <span className="text-xs text-slate-400">{lead.crmStatus}</span>
        </div>

        {/* Info grid */}
        <div className="grid grid-cols-2 gap-2">
          {[
            { label: 'Budget',   value: lead.budget },
            { label: 'Source',   value: lead.source },
            { label: 'Meeting',  value: lead.meetingStatus },
            { label: 'CRM',      value: lead.crmStatus },
          ].map(d => (
            <div key={d.label} className="bg-slate-50 rounded-xl p-2.5">
              <p className="text-[10px] text-slate-400 uppercase tracking-wide mb-0.5">{d.label}</p>
              <p className="text-xs font-semibold text-slate-800 truncate">{d.value}</p>
            </div>
          ))}
        </div>

        {/* Timeline */}
        <div>
          <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest mb-2.5">Activity Timeline</p>
          <div className="space-y-2">
            {timeline.map((a, i) => (
              <div key={i} className="flex items-start gap-2.5">
                <span className={`w-6 h-6 rounded-lg flex items-center justify-center text-xs flex-shrink-0 mt-0.5 ${a.cls}`}>
                  {a.icon}
                </span>
                <div>
                  <p className="text-xs text-slate-700 leading-tight">{a.label}</p>
                  <p className="text-[11px] text-slate-400">{a.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div>
          <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest mb-2.5">Quick Actions</p>
          <div className="space-y-2">
            <button className="w-full px-4 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white text-xs font-semibold transition-all flex items-center justify-center gap-2 shadow-sm">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-3.5 h-3.5">
                <rect x="3" y="4" width="18" height="18" rx="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" />
              </svg>
              Send Meeting Link
            </button>
            <button className="w-full px-4 py-2.5 rounded-xl bg-emerald-50 text-emerald-700 text-xs font-semibold border border-emerald-200 hover:bg-emerald-100 transition-colors flex items-center justify-center gap-2">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-3.5 h-3.5">
                <polyline points="23 4 23 10 17 10" /><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
              </svg>
              Update in Salesforce
            </button>
            <button className="w-full px-4 py-2.5 rounded-xl bg-slate-50 text-slate-700 text-xs font-semibold border border-slate-200 hover:bg-slate-100 transition-colors flex items-center justify-center gap-2">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-3.5 h-3.5">
                <line x1="22" y1="2" x2="11" y2="13" /><polygon points="22 2 15 22 11 13 2 9 22 2" />
              </svg>
              Send Follow-up Email
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Main component ────────────────────────────────────────────────────────────

export function LeadsPageClient() {
  const [activeTab, setActiveTab] = useState<FilterTab>('All');
  const [search, setSearch] = useState('');
  const [viewMode, setViewMode] = useState<ViewMode>('cards');
  const [selectedLead, setSelectedLead] = useState<LeadRecord | null>(null);

  const filtered = useMemo(() => filterLeads(leadDataRecords, activeTab, search), [activeTab, search]);

  return (
    <div className="flex flex-col gap-5">

      {/* ── Top analytics strip ─────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Score distribution */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm p-4">
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-xs font-semibold text-slate-700">Lead Score Distribution</h4>
            <span className="text-xs text-slate-400">Last 30 days</span>
          </div>
          <ScoreDistributionChart />
        </div>

        {/* Temperature breakdown */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4">
          <h4 className="text-xs font-semibold text-slate-700 mb-4">Temperature Breakdown</h4>
          <div className="flex flex-col gap-3">
            {[
              { label: 'Hot',  count: 218, pct: 51, color: '#EF4444' },
              { label: 'Warm', count: 156, pct: 37, color: '#F59E0B' },
              { label: 'Cold', count: 48,  pct: 11, color: '#94A3B8' },
            ].map(t => (
              <div key={t.label}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs text-slate-600 font-medium">{t.label}</span>
                  <span className="text-xs font-bold text-slate-700">{t.count}</span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full rounded-full" style={{ width: `${t.pct}%`, backgroundColor: t.color }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Filter tabs ─────────────────────────────────────────── */}
      <div className="flex flex-wrap items-center gap-2">
        {TABS.map(tab => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all border ${
              activeTab === tab.key
                ? 'bg-violet-600 text-white border-violet-600 shadow-sm'
                : 'bg-white text-slate-600 border-slate-200 hover:border-violet-300 hover:text-violet-600'
            }`}
          >
            <span className={`w-1.5 h-1.5 rounded-full ${activeTab === tab.key ? 'bg-white/70' : tab.dot}`} />
            {tab.label}
            <span className={`ml-0.5 px-1.5 py-0.5 rounded-md text-[10px] font-bold ${
              activeTab === tab.key ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'
            }`}>
              {tab.count.toLocaleString()}
            </span>
          </button>
        ))}
      </div>

      {/* ── Search + view toggle ─────────────────────────────────── */}
      <div className="flex items-center gap-3">
        {/* Search */}
        <div className="relative flex-1 max-w-sm">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
            <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="text"
            placeholder="Search name, company, email…"
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 text-sm border border-slate-200 rounded-xl bg-white text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-400/30 focus:border-violet-400 transition-all"
          />
        </div>

        <p className="text-xs text-slate-400 whitespace-nowrap">
          <span className="font-semibold text-slate-700">{filtered.length}</span> leads
        </p>

        {/* View toggle */}
        <div className="flex items-center bg-slate-100 rounded-xl p-1 gap-1">
          <button
            onClick={() => setViewMode('cards')}
            title="Card view"
            className={`p-1.5 rounded-lg transition-all ${viewMode === 'cards' ? 'bg-white text-violet-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4">
              <rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" />
              <rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" />
            </svg>
          </button>
          <button
            onClick={() => setViewMode('table')}
            title="Table view"
            className={`p-1.5 rounded-lg transition-all ${viewMode === 'table' ? 'bg-white text-violet-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4">
              <line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
        </div>

        {selectedLead && (
          <button
            onClick={() => setSelectedLead(null)}
            className="text-xs text-slate-400 hover:text-violet-600 transition-colors whitespace-nowrap"
          >
            ✕ Close panel
          </button>
        )}
      </div>

      {/* ── Content area ─────────────────────────────────────────── */}
      <div className="flex gap-5 items-start">

        {/* ── Card grid view ── */}
        {viewMode === 'cards' && (
          <div className={`flex-1 min-w-0 ${selectedLead ? 'hidden xl:block' : ''}`}>
            {filtered.length === 0 ? (
              <div className="bg-white rounded-2xl border border-slate-200 py-20 flex flex-col items-center gap-3">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-10 h-10 text-slate-300">
                  <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
                <p className="text-sm text-slate-400">No leads match your search.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {filtered.map(lead => (
                  <LeadCard
                    key={lead.id}
                    lead={lead}
                    onClick={() => setSelectedLead(lead)}
                    isSelected={selectedLead?.id === lead.id}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {/* ── Table view ── */}
        {viewMode === 'table' && (
          <div className={`flex-1 min-w-0 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden ${selectedLead ? 'hidden xl:block' : ''}`}>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gradient-to-r from-slate-50 to-slate-100/60 border-b border-slate-200">
                    {['Lead', 'Company', 'Source', 'Score', 'Temp', 'Stage', 'Budget', 'CRM'].map(col => (
                      <th key={col} className="text-left text-[10px] font-bold text-slate-400 uppercase tracking-widest px-4 py-3 whitespace-nowrap">
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {filtered.length === 0 ? (
                    <tr>
                      <td colSpan={8} className="px-6 py-16 text-center text-slate-400 text-sm">
                        No leads match your search.
                      </td>
                    </tr>
                  ) : filtered.map(lead => {
                    const tc = TEMP_CONFIG[lead.temperature] ?? TEMP_CONFIG.Cold;
                    const sc = STAGE_CLS[lead.stage] ?? 'bg-slate-100 text-slate-500';
                    return (
                      <tr
                        key={lead.id}
                        onClick={() => setSelectedLead(lead)}
                        className={`cursor-pointer transition-colors duration-100 ${
                          selectedLead?.id === lead.id
                            ? 'bg-violet-50'
                            : 'hover:bg-slate-50/70'
                        }`}
                      >
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2.5">
                            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-violet-400 to-indigo-500 flex items-center justify-center flex-shrink-0">
                              <span className="text-white text-xs font-bold">{initials(lead.name)}</span>
                            </div>
                            <div>
                              <p className="font-semibold text-slate-800 text-xs whitespace-nowrap">{lead.name}</p>
                              <p className="text-[11px] text-slate-400 truncate max-w-[130px]">{lead.email}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-xs text-slate-600 whitespace-nowrap">{lead.company}</td>
                        <td className="px-4 py-3">
                          <span className="text-xs text-slate-500 bg-slate-100 px-2 py-0.5 rounded-lg">{lead.source}</span>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-1.5">
                            <div className="w-14 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                              <div className="h-full rounded-full" style={{
                                width: `${lead.score}%`,
                                backgroundColor: lead.score >= 85 ? '#10B981' : lead.score >= 70 ? '#F59E0B' : '#94A3B8',
                              }} />
                            </div>
                            <span className="text-xs font-bold text-slate-700">{lead.score}</span>
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium border ${tc.badgeCls}`}>
                            {tc.icon} {lead.temperature}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <span className={`px-2 py-0.5 rounded-lg text-xs font-medium ${sc}`}>{lead.stage}</span>
                        </td>
                        <td className="px-4 py-3 text-xs font-semibold text-slate-700 whitespace-nowrap">{lead.budget}</td>
                        <td className="px-4 py-3">
                          <span className="text-xs text-slate-500 bg-slate-50 border border-slate-200 px-2 py-0.5 rounded-lg whitespace-nowrap">{lead.crmStatus}</span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ── Detail panel ── */}
        {selectedLead && (
          <div className="w-full xl:w-80 flex-shrink-0 min-h-[560px]">
            <DetailPanel lead={selectedLead} onClose={() => setSelectedLead(null)} />
          </div>
        )}
      </div>
    </div>
  );
}
