import type { ReactElement } from 'react';
import { recentActivity } from './mockData';
import { ToolBadge } from './ToolBadge';

const actionIcons: Record<string, ReactElement> = {
  'Lead validated': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  ),
  'AI score generated': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
  ),
  'Salesforce lead updated': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5">
      <polyline points="23 4 23 10 17 10" /><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
    </svg>
  ),
  'Calendly link sent': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" />
    </svg>
  ),
  'Slack alert triggered': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5">
      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.73 21a2 2 0 0 1-3.46 0" />
    </svg>
  ),
  'Duplicate lead blocked': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  ),
  'Follow-up email sent': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5">
      <line x1="22" y1="2" x2="11" y2="13" /><polygon points="22 2 15 22 11 13 2 9 22 2" />
    </svg>
  ),
  'Dashboard row synced': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5">
      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
    </svg>
  ),
};

const actionColors: Record<string, string> = {
  'Lead validated': 'bg-blue-50 text-blue-600',
  'AI score generated': 'bg-indigo-50 text-indigo-600',
  'Salesforce lead updated': 'bg-slate-100 text-slate-600',
  'Calendly link sent': 'bg-blue-50 text-blue-600',
  'Slack alert triggered': 'bg-slate-100 text-slate-500',
  'Duplicate lead blocked': 'bg-slate-100 text-slate-500',
  'Follow-up email sent': 'bg-blue-50 text-blue-600',
  'Dashboard row synced': 'bg-emerald-50 text-emerald-600',
};

export function RecentActivityFeed() {
  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
      <div className="px-5 py-4 border-b border-slate-100">
        <h3 className="text-base font-semibold text-slate-900">Recent Automation Activity</h3>
        <p className="text-xs text-slate-400 mt-0.5">Live n8n workflow execution log</p>
      </div>

      {/* TODO: Replace recentActivity with API endpoint data (polling or websocket) */}
      <div className="divide-y divide-slate-50">
        {recentActivity.map((item) => {
          const iconStyle = actionColors[item.action] ?? 'bg-slate-100 text-slate-600';
          const icon = actionIcons[item.action];

          return (
            <div key={item.id} className="px-5 py-3.5 flex items-center gap-3 hover:bg-slate-50/60 transition-colors duration-100">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${iconStyle}`}>
                {icon}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-sm font-semibold text-slate-800">{item.action}</span>
                  <span className="text-xs text-slate-400">for</span>
                  <span className="text-sm text-slate-600 font-medium">{item.lead}</span>
                </div>
              </div>
              <div className="flex items-center gap-3 flex-shrink-0">
                <ToolBadge tool={item.tool} />
                <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-600 border border-blue-100">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                  {item.status}
                </span>
                <span className="text-xs text-slate-400 whitespace-nowrap">{item.time}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
