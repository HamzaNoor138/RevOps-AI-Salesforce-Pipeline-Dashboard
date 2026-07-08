import { ToolBadge } from './ToolBadge';

const tools = ['n8n', 'Salesforce', 'AI Agent', 'Gmail', 'Slack', 'Calendly', 'Google Sheets'];

export function DashboardHeader() {
  return (
    <div className="bg-white border-b border-slate-200 px-6 py-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center flex-shrink-0">
                <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                  <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                </svg>
              </div>
              <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
                AI RevOps Pipeline Dashboard
              </h1>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-700 border border-emerald-200">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Live Automation Sample
              </span>
            </div>
            <p className="text-sm text-slate-500 max-w-2xl ml-12">
              Real-time visibility into AI-qualified leads, CRM updates, meetings, follow-ups, and revenue pipeline automation.
            </p>
          </div>
        </div>
        <div className="mt-4 ml-12 flex flex-wrap items-center gap-2">
          <span className="text-xs text-slate-400 font-medium mr-1">Powered by</span>
          {tools.map((tool) => (
            <ToolBadge key={tool} tool={tool} />
          ))}
        </div>
      </div>
    </div>
  );
}
