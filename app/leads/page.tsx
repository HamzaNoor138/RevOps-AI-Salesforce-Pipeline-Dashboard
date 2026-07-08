import { DashboardShell } from '../components/revops/DashboardShell';
import { LeadsPageClient } from '../components/revops/LeadsPageClient';

export const metadata = {
  title: 'Lead Management — RevOps AI',
};

export default function LeadsPage() {
  return (
    <DashboardShell>
      {/* Dark gradient hero banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-violet-700 via-indigo-700 to-blue-800 px-6 py-7 mb-6 shadow-lg">
        {/* Decorative blobs */}
        <div className="pointer-events-none absolute -top-10 -right-10 w-56 h-56 rounded-full bg-white/5 blur-2xl" />
        <div className="pointer-events-none absolute bottom-0 left-20 w-40 h-40 rounded-full bg-violet-400/10 blur-2xl" />

        <div className="relative flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="text-xs font-semibold text-violet-300 uppercase tracking-widest">RevOps AI</span>
              <span className="text-violet-400/60">·</span>
              <span className="text-xs text-white/50">Synced from n8n</span>
            </div>
            <h1 className="text-2xl font-extrabold text-white tracking-tight">Lead Management</h1>
            <p className="text-sm text-white/60 mt-1 max-w-md">
              All leads captured, validated, and AI-scored by the n8n automation pipeline.
            </p>
          </div>

          {/* Hero stats row */}
          <div className="flex items-center gap-3 flex-wrap">
            {[
              { label: 'Total Leads', value: '1,842', delta: '+18%' },
              { label: 'Hot Leads', value: '218', delta: '+12%' },
              { label: 'Meetings', value: '98', delta: '+15%' },
            ].map((s) => (
              <div key={s.label} className="bg-white/10 backdrop-blur rounded-xl px-4 py-2.5 text-center min-w-[80px]">
                <p className="text-xl font-extrabold text-white">{s.value}</p>
                <p className="text-[11px] text-white/60">{s.label}</p>
                <span className="inline-block mt-0.5 text-[10px] font-semibold text-emerald-300">{s.delta}</span>
              </div>
            ))}
            {/* Export button */}
            <button className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-semibold transition-all border border-white/20">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-3.5 h-3.5">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              Export CSV
            </button>
          </div>
        </div>
      </div>

      {/* Interactive leads content */}
      <LeadsPageClient />
    </DashboardShell>
  );
}
