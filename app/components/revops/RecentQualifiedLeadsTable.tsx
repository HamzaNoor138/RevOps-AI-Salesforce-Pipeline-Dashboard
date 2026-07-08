import { recentLeads } from './mockData';
import { StatusBadge } from './StatusBadge';

function ScorePill({ score }: { score: number }) {
  const color =
    score >= 85 ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' :
    score >= 70 ? 'bg-blue-50 text-blue-700 border border-blue-200' :
    'bg-slate-100 text-slate-600 border border-slate-200';

  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-bold ${color}`}>
      {score}
    </span>
  );
}

export function RecentQualifiedLeadsTable() {
  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
      <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
        <div>
          <h3 className="text-base font-semibold text-slate-900">Recent Qualified Leads</h3>
          <p className="text-xs text-slate-400 mt-0.5">AI-scored leads synced to Salesforce</p>
        </div>
        {/* TODO: Add "View All" link to lead data page */}
        <a href="/revops-dashboard/lead-data" className="text-xs font-semibold text-blue-600 hover:text-blue-700 transition-colors">
          View all leads →
        </a>
      </div>

      {/* TODO: Replace recentLeads with API endpoint data */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-100">
              <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-6 py-3">Name</th>
              <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-4 py-3">Company</th>
              <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-4 py-3">Source</th>
              <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-4 py-3">Score</th>
              <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-4 py-3">Temp</th>
              <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-4 py-3">Stage</th>
              <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-4 py-3">Budget</th>
              <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {recentLeads.map((lead) => (
              <tr key={lead.id} className="hover:bg-slate-50/60 transition-colors duration-100">
                <td className="px-6 py-3.5">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0">
                      <span className="text-white text-xs font-bold">
                        {lead.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <span className="font-semibold text-slate-800 whitespace-nowrap">{lead.name}</span>
                  </div>
                </td>
                <td className="px-4 py-3.5 text-slate-600 whitespace-nowrap">{lead.company}</td>
                <td className="px-4 py-3.5">
                  <span className="text-xs text-slate-500 bg-slate-100 px-2 py-0.5 rounded">{lead.source}</span>
                </td>
                <td className="px-4 py-3.5">
                  <ScorePill score={lead.score} />
                </td>
                <td className="px-4 py-3.5">
                  <StatusBadge status={lead.temperature} showDot />
                </td>
                <td className="px-4 py-3.5 whitespace-nowrap">
                  <StatusBadge status={lead.stage} />
                </td>
                <td className="px-4 py-3.5 font-semibold text-slate-700 whitespace-nowrap">{lead.budget}</td>
                <td className="px-4 py-3.5">
                  <StatusBadge status={lead.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
