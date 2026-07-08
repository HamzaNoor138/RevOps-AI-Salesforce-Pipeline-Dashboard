'use client';

import { useState, useEffect } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { revenuePipelineData } from './mockData';

function fmt(v: number) {
  if (v >= 1000000) return `$${(v / 1000000).toFixed(1)}M`;
  if (v >= 1000) return `$${(v / 1000).toFixed(0)}K`;
  return `$${v}`;
}

// TODO: Replace revenuePipelineData with API endpoint data
export function RevenuePipelineChart() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5">
      <div className="flex items-start justify-between mb-5">
        <div>
          <h3 className="text-sm font-semibold text-slate-900">Revenue Pipeline</h3>
          <p className="text-xs text-slate-400 mt-0.5">Cumulative value — Jan to Jun 2025</p>
        </div>
        <span className="text-xl font-bold text-blue-700">$2.48M</span>
      </div>
      {!mounted ? <div className="h-56 bg-slate-50 rounded-lg animate-pulse" /> : (
        <ResponsiveContainer width="100%" height={220}>
          <AreaChart data={revenuePipelineData} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="rg" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#2563EB" stopOpacity={0.15}/>
                <stop offset="95%" stopColor="#2563EB" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false}/>
            <XAxis dataKey="month" tick={{ fill: '#94A3B8', fontSize: 11 }} axisLine={false} tickLine={false}/>
            <YAxis tickFormatter={fmt} tick={{ fill: '#94A3B8', fontSize: 11 }} axisLine={false} tickLine={false} width={52}/>
            <Tooltip formatter={(v) => [fmt(Number(v)), 'Pipeline']} contentStyle={{ borderRadius: 8, border: '1px solid #E2E8F0', fontSize: 12 }} cursor={{ stroke: '#E2E8F0' }}/>
            <Area type="monotone" dataKey="value" stroke="#2563EB" strokeWidth={2} fill="url(#rg)"
              dot={{ fill: '#2563EB', r: 3, strokeWidth: 0 }} activeDot={{ r: 5, fill: '#2563EB', strokeWidth: 2, stroke: '#fff' }}/>
          </AreaChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
