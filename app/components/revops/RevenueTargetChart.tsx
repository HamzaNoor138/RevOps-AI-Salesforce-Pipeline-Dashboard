'use client';

import { useState, useEffect } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { revenueVsTarget } from './mockData';

function fmt(v: number) {
  if (v >= 1000000) return `$${(v / 1000000).toFixed(1)}M`;
  if (v >= 1000) return `$${(v / 1000).toFixed(0)}K`;
  return `$${v}`;
}

interface TT { active?: boolean; payload?: Array<{ dataKey: string; value?: number; color: string }>; label?: string }

function CustomTooltip({ active, payload, label }: TT) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-slate-200 rounded-lg shadow-lg px-3 py-2.5">
      <p className="text-xs text-slate-500 font-medium mb-1.5">{label} 2025</p>
      {payload.map(p => (
        <p key={p.dataKey} className="text-sm font-bold" style={{ color: p.color }}>
          {p.dataKey === 'actual' ? 'Actual' : 'Target'}: {fmt(p.value ?? 0)}
        </p>
      ))}
    </div>
  );
}

export function RevenueTargetChart() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5">
      <div className="mb-5">
        <h3 className="text-sm font-semibold text-slate-900">Revenue: Actual vs Target</h3>
        <p className="text-xs text-slate-400 mt-0.5">Cumulative pipeline Jan–Jun 2025</p>
      </div>
      {/* TODO: Replace revenueVsTarget with API endpoint data */}
      {!mounted ? (
        <div className="h-56 bg-slate-50 rounded-lg animate-pulse" />
      ) : (
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={revenueVsTarget} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="actualLine" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#3B82F6" /><stop offset="100%" stopColor="#8B5CF6" />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
            <XAxis dataKey="month" tick={{ fill: '#94A3B8', fontSize: 12 }} axisLine={false} tickLine={false} />
            <YAxis tickFormatter={fmt} tick={{ fill: '#94A3B8', fontSize: 11 }} axisLine={false} tickLine={false} width={56} />
            <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#E2E8F0', strokeWidth: 1 }} />
            <Legend
              formatter={(v) => <span className="text-xs text-slate-500 capitalize">{v}</span>}
              iconType="circle" iconSize={8}
            />
            <Line type="monotone" dataKey="actual" stroke="#3B82F6" strokeWidth={2.5}
              dot={{ fill: '#3B82F6', r: 4, strokeWidth: 0 }}
              activeDot={{ r: 6, fill: '#3B82F6', strokeWidth: 2, stroke: '#fff' }} />
            <Line type="monotone" dataKey="target" stroke="#CBD5E1" strokeWidth={2} strokeDasharray="5 4"
              dot={{ fill: '#CBD5E1', r: 3, strokeWidth: 0 }} />
          </LineChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
