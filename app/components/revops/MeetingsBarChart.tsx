'use client';

import { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { meetingsWeeklyData } from './mockData';

// TODO: Replace meetingsWeeklyData with API endpoint data
export function MeetingsBarChart() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5">
      <div className="flex items-start justify-between mb-5">
        <div>
          <h3 className="text-sm font-semibold text-slate-900">Meetings Booked</h3>
          <p className="text-xs text-slate-400 mt-0.5">By week — current month</p>
        </div>
        <span className="text-xl font-bold text-blue-700">98</span>
      </div>
      {!mounted ? <div className="h-44 bg-slate-50 rounded-lg animate-pulse" /> : (
        <ResponsiveContainer width="100%" height={170}>
          <BarChart data={meetingsWeeklyData} margin={{ top: 4, right: 4, left: -24, bottom: 0 }} barSize={32}>
            <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false}/>
            <XAxis dataKey="week" tick={{ fill: '#94A3B8', fontSize: 11 }} axisLine={false} tickLine={false}/>
            <YAxis tick={{ fill: '#94A3B8', fontSize: 11 }} axisLine={false} tickLine={false}/>
            <Tooltip formatter={(v) => [v, 'Meetings']} contentStyle={{ borderRadius: 8, border: '1px solid #E2E8F0', fontSize: 12 }} cursor={false}/>
            <Bar dataKey="booked" radius={[4, 4, 0, 0]}>
              {meetingsWeeklyData.map((_, i) => (
                <Cell key={i} fill={i === meetingsWeeklyData.length - 1 ? '#2563EB' : '#DBEAFE'} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
