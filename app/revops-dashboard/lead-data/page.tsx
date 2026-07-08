import { LeadDataTable } from '../../components/revops/LeadDataTable';

// TODO: Replace summary stats with API endpoint data
const summaryStats = [
  { label: 'Hot Leads', value: '218', color: 'text-red-600', bg: 'bg-red-50', border: 'border-red-200', icon: '🔥' },
  { label: 'Follow-up Needed', value: '74', color: 'text-orange-600', bg: 'bg-orange-50', border: 'border-orange-200', icon: '📋' },
  { label: 'Pipeline Value', value: '$2.48M', color: 'text-violet-600', bg: 'bg-violet-50', border: 'border-violet-200', icon: '💰' },
  { label: 'Meetings Booked', value: '98', color: 'text-emerald-600', bg: 'bg-emerald-50', border: 'border-emerald-200', icon: '📅' },
];

export default function LeadDataPage() {
  return (
    <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-6">

      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">RevOps Lead Data</h2>
          <p className="text-sm text-slate-500 mt-1">
            Qualified lead records synced from the automation workflow.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5">
              <polyline points="23 4 23 10 17 10" /><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
            </svg>
            Synced from n8n
          </span>
          {/* TODO: Add export button connected to API */}
          <button className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-600 border border-slate-200 hover:bg-slate-50 hover:text-slate-900 transition-all">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            Export CSV
          </button>
        </div>
      </div>

      <div className="flex flex-col xl:flex-row gap-6">
        {/* Main Table */}
        <div className="flex-1 min-w-0">
          <LeadDataTable />
        </div>

        {/* Summary Panel */}
        <div className="xl:w-64 flex-shrink-0">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sticky top-20">
            <h4 className="text-sm font-semibold text-slate-900 mb-4">Pipeline Summary</h4>
            {/* TODO: Replace summary stats with API endpoint data */}
            <div className="flex flex-col gap-3">
              {summaryStats.map((stat) => (
                <div
                  key={stat.label}
                  className={`flex items-center justify-between p-3 rounded-xl ${stat.bg} border ${stat.border}`}
                >
                  <div className="flex items-center gap-2">
                    <span className="text-base">{stat.icon}</span>
                    <span className="text-xs font-medium text-slate-600">{stat.label}</span>
                  </div>
                  <span className={`text-sm font-bold ${stat.color}`}>{stat.value}</span>
                </div>
              ))}
            </div>

            <div className="mt-5 pt-4 border-t border-slate-100">
              <p className="text-xs text-slate-400 text-center">
                Data refreshes with each<br />n8n workflow execution
              </p>
              {/* TODO: Add last synced timestamp from API */}
            </div>

            <div className="mt-4">
              <a
                href="/revops-dashboard"
                className="flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-500 to-violet-600 text-white text-xs font-semibold hover:from-blue-600 hover:to-violet-700 transition-all shadow-sm"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5">
                  <rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="14" y="14" width="7" height="7" /><rect x="3" y="14" width="7" height="7" />
                </svg>
                View Full Dashboard
              </a>
            </div>
          </div>
        </div>
      </div>

      <footer className="text-center py-2 text-xs text-slate-400">
        AI RevOps Pipeline — Lead Data View · Mock data for portfolio demonstration.
        {/* TODO: Update when API is connected */}
      </footer>
    </div>
  );
}
