import { DashboardShell } from '../components/revops/DashboardShell';
import { MeetingsClient } from '../components/revops/MeetingsClient';

// TODO: Replace mock data with API endpoint data when backend is ready

export const metadata = {
  title: 'Meeting Management — RevOps AI',
};

// TODO: Replace summary stats with API endpoint data
const summaryKpis = [
  { label: 'Total Booked', value: '98', sub: '+15.2% this month', bg: 'bg-blue-50', border: 'border-blue-200', color: 'text-blue-600', icon: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-blue-600">
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" />
      <polyline points="9 16 11 18 15 14" />
    </svg>
  )},
  { label: 'This Week', value: '15', sub: '5 days ahead', bg: 'bg-indigo-50', border: 'border-indigo-200', color: 'text-indigo-600', icon: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-indigo-600">
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  )},
  { label: 'Completed', value: '64', sub: '88% attendance rate', bg: 'bg-emerald-50', border: 'border-emerald-200', color: 'text-emerald-600', icon: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-emerald-600">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  )},
  { label: 'Conversion Rate', value: '45.8%', sub: 'Meeting → Opportunity', bg: 'bg-violet-50', border: 'border-violet-200', color: 'text-violet-600', icon: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-violet-600">
      <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" /><polyline points="16 7 22 7 22 13" />
    </svg>
  )},
];

export default function MeetingsPage() {
  return (
    <DashboardShell>
      <div className="flex flex-col gap-6">

        {/* Page header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Meeting Management</h2>
            <p className="text-sm text-slate-500 mt-1">
              Calendly-booked meetings for AI-qualified leads. Click any meeting card or row to view full details.
            </p>
          </div>
          <div className="flex items-center gap-2">
            {/* TODO: Connect to Calendly API for real bookings */}
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-teal-50 text-teal-700 border border-teal-200">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-3.5 h-3.5">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" />
              </svg>
              Via Calendly
            </span>
            <button className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-600 border border-slate-200 bg-white hover:bg-slate-50 transition-all">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-3.5 h-3.5">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              Export
            </button>
          </div>
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {summaryKpis.map((kpi) => (
            <div key={kpi.label} className={`bg-white rounded-2xl border ${kpi.border} shadow-sm p-5 flex items-start gap-3`}>
              <div className={`w-9 h-9 rounded-xl ${kpi.bg} flex items-center justify-center flex-shrink-0`}>
                {kpi.icon}
              </div>
              <div>
                <p className={`text-xl font-bold ${kpi.color}`}>{kpi.value}</p>
                <p className="text-xs font-medium text-slate-600 mt-0.5">{kpi.label}</p>
                <p className="text-xs text-slate-400 mt-0.5">{kpi.sub}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Client component — calendar + charts + table */}
        <MeetingsClient />

      </div>
    </DashboardShell>
  );
}
