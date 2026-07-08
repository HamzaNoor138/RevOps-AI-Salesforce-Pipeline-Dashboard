import { DashboardShell } from '../components/revops/DashboardShell';
import { LeadSourcesChart } from '../components/revops/LeadSourcesChart';
import { RevenueTargetChart } from '../components/revops/RevenueTargetChart';
import { StatusBadge } from '../components/revops/StatusBadge';
import { pipelineStages, topDeals } from '../components/revops/mockData';
import type { TopDeal } from '../components/revops/mockData';

// TODO: Replace mock data with API endpoint data when backend is ready

export const metadata = {
  title: 'Investment Pipeline — RevOps AI',
};

const summaryKpis = [
  { label: 'Total Pipeline Value', value: '$2.48M', sub: '+22.1% vs last month', color: 'text-violet-600', bg: 'bg-violet-50', border: 'border-violet-200', icon: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-violet-600">
      <line x1="12" y1="1" x2="12" y2="23" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
    </svg>
  )},
  { label: 'Active Opportunities', value: '72', sub: 'Salesforce CRM', color: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-200', icon: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-blue-600">
      <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" /><polyline points="16 7 22 7 22 13" />
    </svg>
  )},
  { label: 'Avg Deal Size', value: '$34,444', sub: 'Across 72 deals', color: 'text-teal-600', bg: 'bg-teal-50', border: 'border-teal-200', icon: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-teal-600">
      <line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" /><line x1="6" y1="20" x2="6" y2="14" />
    </svg>
  )},
  { label: 'Expected Q3 Close', value: '$1.24M', sub: 'Committed pipeline', color: 'text-emerald-600', bg: 'bg-emerald-50', border: 'border-emerald-200', icon: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-emerald-600">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  )},
];

const conversionMetrics = [
  { from: 'Capture → Validate', rate: '71.7%', color: 'bg-blue-500', days: '0.3 days avg' },
  { from: 'Validate → Qualify', rate: '48.6%', color: 'bg-indigo-500', days: '1.8 days avg' },
  { from: 'Qualify → Meeting', rate: '33.3%', color: 'bg-violet-500', days: '4.1 days avg' },
  { from: 'Meeting → Opportunity', rate: '45.8%', color: 'bg-emerald-500', days: '1.5 days avg' },
];

function ScorePill({ score, temp }: { score: number; temp: TopDeal['temperature'] }) {
  const cls = score >= 90 ? 'text-emerald-700 bg-emerald-100' : score >= 80 ? 'text-blue-700 bg-blue-100' : 'text-amber-700 bg-amber-100';
  return <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-bold ${cls}`}>{score}</span>;
}

export default function PipelinePage() {
  const maxCount = pipelineStages[0].count;

  return (
    <DashboardShell>
      <div className="flex flex-col gap-8">

        {/* Page header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Investment Pipeline</h2>
            <p className="text-sm text-slate-500 mt-1">
              Complete revenue pipeline from lead capture to closed opportunity — powered by AI qualification.
            </p>
          </div>
          <div className="flex items-center gap-2">
            {/* TODO: Connect refresh to API */}
            <button className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-600 border border-slate-200 bg-white hover:bg-slate-50 transition-all">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-3.5 h-3.5">
                <polyline points="23 4 23 10 17 10" /><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
              </svg>
              Refresh Data
            </button>
            {/* TODO: Connect export to API */}
            <button className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-blue-600 text-white hover:bg-blue-700 transition-all">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-3.5 h-3.5">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              Export Report
            </button>
          </div>
        </div>

        {/* Summary KPIs */}
        {/* TODO: Replace with API endpoint data */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {summaryKpis.map((kpi) => (
            <div key={kpi.label} className={`bg-white rounded-2xl border ${kpi.border} shadow-sm p-5 flex items-start gap-4`}>
              <div className={`w-10 h-10 rounded-xl ${kpi.bg} flex items-center justify-center flex-shrink-0`}>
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

        {/* Pipeline Stage Flow */}
        {/* TODO: Replace pipelineStages with API endpoint data */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h3 className="text-base font-semibold text-slate-900">Pipeline Stage Progression</h3>
              <p className="text-xs text-slate-400 mt-0.5">Lead flow from capture to closed opportunity</p>
            </div>
            <div className="text-right">
              <p className="text-lg font-bold text-slate-900">3.9%</p>
              <p className="text-xs text-slate-400">overall win rate</p>
            </div>
          </div>

          {/* Stage cards with flow */}
          <div className="flex flex-col sm:flex-row items-stretch gap-3">
            {pipelineStages.map((stage, idx) => {
              const widthPct = Math.round((stage.count / maxCount) * 100);
              return (
                <div key={stage.stage} className="flex flex-col items-center gap-2 flex-1 min-w-0">
                  {/* Stage card */}
                  <div
                    className="w-full rounded-2xl p-4 text-white flex flex-col gap-1"
                    style={{ backgroundColor: stage.color }}
                  >
                    <p className="text-xs font-semibold opacity-80">{stage.stage}</p>
                    <p className="text-2xl font-bold">{stage.count.toLocaleString()}</p>
                    {stage.value && (
                      <p className="text-xs opacity-80">${(stage.value / 1000000).toFixed(1)}M value</p>
                    )}
                  </div>
                  {/* Conversion bar */}
                  <div className="w-full">
                    <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{ width: `${widthPct}%`, backgroundColor: stage.color }}
                      />
                    </div>
                    {idx > 0 && (
                      <p className="text-xs text-center text-slate-400 mt-1">{stage.conversionFromPrev}% conv.</p>
                    )}
                  </div>

                  {/* Arrow between stages (hidden on last) */}
                  {idx < pipelineStages.length - 1 && (
                    <div className="hidden sm:flex items-center absolute" />
                  )}
                </div>
              );
            })}
          </div>

          {/* Bottom summary */}
          <div className="mt-5 pt-4 border-t border-slate-100 grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="text-center">
              <p className="text-lg font-bold text-blue-600">$8.1M</p>
              <p className="text-xs text-slate-400">Qualified pipeline</p>
            </div>
            <div className="text-center">
              <p className="text-lg font-bold text-violet-600">$3.2M</p>
              <p className="text-xs text-slate-400">Meeting pipeline</p>
            </div>
            <div className="text-center">
              <p className="text-lg font-bold text-emerald-600">$2.48M</p>
              <p className="text-xs text-slate-400">Committed value</p>
            </div>
            <div className="text-center">
              <p className="text-lg font-bold text-amber-600">8.2 days</p>
              <p className="text-xs text-slate-400">Avg cycle time</p>
            </div>
          </div>
        </div>

        {/* Charts row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div className="lg:col-span-2">
            <RevenueTargetChart />
          </div>
          <div className="lg:col-span-1">
            <LeadSourcesChart />
          </div>
        </div>

        {/* Conversion Metrics */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
          <div className="mb-5">
            <h3 className="text-base font-semibold text-slate-900">Stage Conversion Analysis</h3>
            <p className="text-xs text-slate-400 mt-0.5">Conversion rate and velocity between each pipeline stage</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {conversionMetrics.map((m) => (
              <div key={m.from} className="flex flex-col gap-3 p-4 rounded-xl bg-slate-50 border border-slate-100">
                <p className="text-xs font-medium text-slate-600">{m.from}</p>
                <p className="text-2xl font-bold text-slate-900">{m.rate}</p>
                <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                  <div className={`h-full rounded-full ${m.color}`} style={{ width: m.rate }} />
                </div>
                <p className="text-xs text-slate-400">{m.days}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Top Opportunities Table */}
        {/* TODO: Replace topDeals with API endpoint data */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between">
            <div>
              <h3 className="text-base font-semibold text-slate-900">Top Opportunities</h3>
              <p className="text-xs text-slate-400 mt-0.5">Highest value deals in the pipeline — sorted by deal size</p>
            </div>
            <span className="text-xs font-semibold text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
              {topDeals.length} deals
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100">
                  {['#', 'Name', 'Company', 'Deal Value', 'Stage', 'Score', 'Source', 'Expected Close'].map(col => (
                    <th key={col} className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-4 py-3 whitespace-nowrap">
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {topDeals.map((deal, idx) => (
                  <tr key={deal.id} className="hover:bg-slate-50/80 transition-colors duration-100">
                    <td className="px-4 py-3.5">
                      <span className="w-6 h-6 rounded-full bg-slate-100 text-slate-500 text-xs font-bold flex items-center justify-center">
                        {idx + 1}
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-2.5">
                        <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-400 to-violet-500 flex items-center justify-center flex-shrink-0">
                          <span className="text-white text-xs font-bold">{deal.name.split(' ').map(n => n[0]).join('')}</span>
                        </div>
                        <span className="font-semibold text-slate-800 whitespace-nowrap text-xs">{deal.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-slate-600 text-xs whitespace-nowrap">{deal.company}</td>
                    <td className="px-4 py-3.5">
                      <span className="font-bold text-slate-900 text-sm">${deal.value.toLocaleString()}</span>
                    </td>
                    <td className="px-4 py-3.5 whitespace-nowrap">
                      <StatusBadge status={deal.stage} />
                    </td>
                    <td className="px-4 py-3.5">
                      <ScorePill score={deal.score} temp={deal.temperature} />
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="text-xs text-slate-500 bg-slate-100 px-2 py-0.5 rounded">{deal.source}</span>
                    </td>
                    <td className="px-4 py-3.5 text-xs text-slate-600 whitespace-nowrap">{deal.closeDate}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="bg-slate-50 border-t border-slate-200">
                  <td colSpan={3} className="px-4 py-3 text-xs font-semibold text-slate-600">Total Pipeline Value</td>
                  <td className="px-4 py-3 text-base font-bold text-violet-600">
                    ${topDeals.reduce((sum, d) => sum + d.value, 0).toLocaleString()}
                  </td>
                  <td colSpan={4} />
                </tr>
              </tfoot>
            </table>
          </div>
        </div>

        {/* Pipeline health */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { title: 'Pipeline Coverage', value: '3.3×', sub: 'vs quarterly target', color: 'text-blue-600', description: 'Strong pipeline coverage ensures quota attainment even with typical drop-off.' },
            { title: 'Win Rate Trend', value: '+0.8%', sub: 'vs last quarter', color: 'text-emerald-600', description: 'AI qualification is improving deal selection accuracy over time.' },
            { title: 'At-Risk Deals', value: '14', sub: 'need follow-up', color: 'text-amber-600', description: 'Leads with no activity in 7+ days. Automated follow-ups triggered.' },
          ].map((stat) => (
            <div key={stat.title} className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
              <p className={`text-3xl font-bold ${stat.color}`}>{stat.value}</p>
              <p className="text-sm font-semibold text-slate-800 mt-1">{stat.title}</p>
              <p className="text-xs text-slate-400 mt-0.5 mb-2">{stat.sub}</p>
              <p className="text-xs text-slate-500 leading-relaxed">{stat.description}</p>
            </div>
          ))}
        </div>

      </div>
    </DashboardShell>
  );
}
