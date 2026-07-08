'use client';

import { useState, useEffect } from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { label: 'LinkedIn', value: 42, color: '#1E3A5F' },
  { label: 'Website',  value: 25, color: '#1D4ED8' },
  { label: 'Outbound', value: 17, color: '#3B82F6' },
  { label: 'Referral', value: 10, color: '#60A5FA' },
  { label: 'Other',    value: 6,  color: '#CBD5E1' },
];

// TODO: Replace with API endpoint data
export function LeadSourcesChart() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5">
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-slate-900">Lead Sources</h3>
        <p className="text-xs text-slate-400 mt-0.5">By acquisition channel</p>
      </div>
      {!mounted ? <div className="h-48 bg-slate-50 rounded-lg animate-pulse" /> : (
        <>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={data} cx="50%" cy="50%" innerRadius={48} outerRadius={72}
                paddingAngle={2} dataKey="value" nameKey="label" startAngle={90} endAngle={-270}>
                {data.map(e => <Cell key={e.label} fill={e.color} stroke="white" strokeWidth={2} />)}
              </Pie>
              <Tooltip formatter={(v, n) => [`${v}%`, n]} contentStyle={{ borderRadius: 8, border: '1px solid #E2E8F0', fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-3 flex flex-col gap-1.5">
            {data.map(s => (
              <div key={s.label} className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: s.color }} />
                <span className="text-xs text-slate-600 flex-1">{s.label}</span>
                <div className="w-14 h-1 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full rounded-full" style={{ width: `${s.value}%`, backgroundColor: s.color }} />
                </div>
                <span className="text-xs font-semibold text-slate-700 w-7 text-right">{s.value}%</span>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
