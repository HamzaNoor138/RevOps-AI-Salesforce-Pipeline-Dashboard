import type { ReactElement } from 'react';
import { KpiCardData } from './mockData';

const icons: Record<string, ReactElement> = {
  users: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
  check: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>,
  calendar: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>,
  'calendar-check': <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/><polyline points="9 16 11 18 15 14"/></svg>,
  dollar: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>,
  mail: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>,
  shield: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
  zap: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>,
};

const accentStyles: Record<string, { iconWrap: string; trendBadge: string; arrowColor: string; value: string }> = {
  blue: {
    iconWrap: 'bg-blue-50 border-blue-100 text-blue-600',
    trendBadge: 'text-blue-600 bg-blue-50',
    arrowColor: 'text-blue-600',
    value: 'text-blue-700',
  },
  emerald: {
    iconWrap: 'bg-emerald-50 border-emerald-100 text-emerald-600',
    trendBadge: 'text-emerald-700 bg-emerald-50',
    arrowColor: 'text-emerald-600',
    value: 'text-emerald-700',
  },
  indigo: {
    iconWrap: 'bg-indigo-50 border-indigo-100 text-indigo-600',
    trendBadge: 'text-indigo-600 bg-indigo-50',
    arrowColor: 'text-indigo-600',
    value: 'text-indigo-700',
  },
  slate: {
    iconWrap: 'bg-slate-100 border-slate-200 text-slate-600',
    trendBadge: 'text-slate-600 bg-slate-100',
    arrowColor: 'text-slate-600',
    value: 'text-slate-700',
  },
};

export function KpiCard({ card }: { card: KpiCardData }) {
  const icon = icons[card.icon] ?? icons.zap;
  const showArrow = card.trend.startsWith('+');
  const styles = accentStyles[card.accent] ?? accentStyles.blue;

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 hover:border-slate-300 hover:shadow-sm transition-all duration-150">
      <div className="flex items-start justify-between mb-4">
        <div className={`w-9 h-9 rounded-lg border flex items-center justify-center flex-shrink-0 ${styles.iconWrap}`}>
          {icon}
        </div>
        {showArrow && (
          <span className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full ${styles.trendBadge}`}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} className={`w-3 h-3 ${styles.arrowColor}`}><polyline points="18 15 12 9 6 15"/></svg>
            {card.trend.split(' ')[0]}
          </span>
        )}
      </div>
      <p className={`text-2xl font-bold tracking-tight ${styles.value}`}>{card.value}</p>
      <p className="text-xs font-medium text-slate-500 mt-1">{card.label}</p>
      {!showArrow && (
        <p className="text-xs text-slate-400 mt-1">{card.trend}</p>
      )}
    </div>
  );
}
