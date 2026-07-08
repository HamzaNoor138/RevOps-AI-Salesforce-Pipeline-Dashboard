'use client';

import { useState, useEffect } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell,
  LineChart, Line, Legend,
} from 'recharts';
import {
  meetingsData, meetingTypeData, meetingStatusData, monthlyMeetingTrend,
  type Meeting,
} from './mockData';
import { StatusBadge } from './StatusBadge';

// ─── Tooltip interfaces ───────────────────────────────────────────────────────
interface TT { active?: boolean; payload?: Array<{ value?: number; name?: string; color?: string }>; label?: string }

function SimpleTooltip({ active, payload, label, suffix = '' }: TT & { suffix?: string }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-slate-200 rounded-xl shadow-lg px-3 py-2">
      {label && <p className="text-xs text-slate-500 mb-1">{label}</p>}
      {payload.map((p, i) => (
        <p key={i} className="text-sm font-bold" style={{ color: p.color ?? '#3B82F6' }}>
          {p.name ? `${p.name}: ` : ''}{p.value}{suffix}
        </p>
      ))}
    </div>
  );
}

// ─── Meeting Type Donut ───────────────────────────────────────────────────────
function MeetingTypeChart() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
      <h3 className="text-sm font-semibold text-slate-900 mb-4">Meeting Types</h3>
      {/* TODO: Replace meetingTypeData with API endpoint data */}
      {!mounted ? <div className="h-40 bg-slate-50 rounded-xl animate-pulse" /> : (
        <div className="flex flex-col items-center">
          <ResponsiveContainer width="100%" height={150}>
            <PieChart>
              <Pie data={meetingTypeData} cx="50%" cy="50%" innerRadius={42} outerRadius={68}
                paddingAngle={3} dataKey="value" nameKey="label" startAngle={90} endAngle={-270}>
                {meetingTypeData.map((e) => (
                  <Cell key={e.label} fill={e.color} stroke="white" strokeWidth={2} />
                ))}
              </Pie>
              <Tooltip content={({ active, payload }) => {
                if (!active || !payload?.length) return null;
                const d = payload[0];
                return (
                  <div className="bg-white border border-slate-200 rounded-lg shadow px-3 py-2">
                    <p className="text-xs font-bold" style={{ color: (d as { payload?: { color?: string } }).payload?.color }}>{d.name}: {d.value}</p>
                  </div>
                );
              }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="w-full grid grid-cols-2 gap-1.5 mt-1">
            {meetingTypeData.map((t) => (
              <div key={t.label} className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: t.color }} />
                <span className="text-xs text-slate-600">{t.label}</span>
                <span className="text-xs font-bold text-slate-700 ml-auto">{t.value}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Monthly Trend Chart ──────────────────────────────────────────────────────
function MonthlyTrendChart() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-slate-900">Monthly Meetings Trend</h3>
        <p className="text-xs text-slate-400 mt-0.5">Booked vs Attended — Jan to Jun 2025</p>
      </div>
      {/* TODO: Replace monthlyMeetingTrend with API endpoint data */}
      {!mounted ? <div className="h-48 bg-slate-50 rounded-xl animate-pulse" /> : (
        <ResponsiveContainer width="100%" height={190}>
          <LineChart data={monthlyMeetingTrend} margin={{ top: 4, right: 4, left: -16, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
            <XAxis dataKey="month" tick={{ fill: '#94A3B8', fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: '#94A3B8', fontSize: 11 }} axisLine={false} tickLine={false} />
            <Tooltip content={<SimpleTooltip />} />
            <Legend formatter={(v) => <span className="text-xs text-slate-500 capitalize">{v}</span>} iconType="circle" iconSize={7} />
            <Line type="monotone" dataKey="booked" stroke="#3B82F6" strokeWidth={2.5} name="Booked"
              dot={{ fill: '#3B82F6', r: 3, strokeWidth: 0 }} activeDot={{ r: 5, fill: '#3B82F6', strokeWidth: 2, stroke: '#fff' }} />
            <Line type="monotone" dataKey="attended" stroke="#10B981" strokeWidth={2} name="Attended"
              dot={{ fill: '#10B981', r: 3, strokeWidth: 0 }} activeDot={{ r: 5, fill: '#10B981', strokeWidth: 2, stroke: '#fff' }} />
          </LineChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}

// ─── Status Bar Chart ─────────────────────────────────────────────────────────
function MeetingStatusChart() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);
  const max = Math.max(...meetingStatusData.map(d => d.value));

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
      <h3 className="text-sm font-semibold text-slate-900 mb-4">Meeting Status Breakdown</h3>
      {/* TODO: Replace meetingStatusData with API endpoint data */}
      {!mounted ? <div className="h-40 bg-slate-50 rounded-xl animate-pulse" /> : (
        <div className="flex flex-col gap-3">
          {meetingStatusData.map((s) => (
            <div key={s.label}>
              <div className="flex justify-between mb-1">
                <span className="text-xs text-slate-600">{s.label}</span>
                <span className="text-xs font-bold text-slate-800">{s.value}</span>
              </div>
              <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full rounded-full" style={{ width: `${(s.value / max) * 100}%`, backgroundColor: s.color }} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Weekly Calendar ──────────────────────────────────────────────────────────
const DAYS: { key: Meeting['day']; label: string; date: string }[] = [
  { key: 'Mon', label: 'Monday', date: 'Jul 7' },
  { key: 'Tue', label: 'Tuesday', date: 'Jul 8' },
  { key: 'Wed', label: 'Wednesday', date: 'Jul 9' },
  { key: 'Thu', label: 'Thursday', date: 'Jul 10' },
  { key: 'Fri', label: 'Friday', date: 'Jul 11' },
];

const typeColor: Record<Meeting['type'], string> = {
  Discovery: 'bg-blue-100 border-blue-300 text-blue-800',
  Demo: 'bg-violet-100 border-violet-300 text-violet-800',
  'Follow-up': 'bg-emerald-100 border-emerald-300 text-emerald-800',
  Proposal: 'bg-amber-100 border-amber-300 text-amber-800',
};

const statusDot: Record<Meeting['status'], string> = {
  Upcoming: 'bg-blue-500',
  Completed: 'bg-emerald-500',
  Cancelled: 'bg-red-500',
  Rescheduled: 'bg-amber-500',
};

function WeeklyCalendar({ onSelectMeeting }: { onSelectMeeting: (m: Meeting) => void }) {
  const byDay = DAYS.reduce<Record<string, Meeting[]>>((acc, d) => {
    acc[d.key] = meetingsData.filter(m => m.day === d.key).sort((a, b) => a.time.localeCompare(b.time));
    return acc;
  }, {});

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
        <div>
          <h3 className="text-base font-semibold text-slate-900">This Week — Calendar View</h3>
          <p className="text-xs text-slate-400 mt-0.5">Jul 7–11, 2025 · Click a meeting to view details</p>
        </div>
        <span className="text-xs font-semibold text-slate-500 bg-slate-100 px-3 py-1 rounded-full">15 meetings</span>
      </div>
      {/* TODO: Replace meetingsData with API/calendar endpoint data */}
      <div className="overflow-x-auto">
        <div className="grid min-w-[700px]" style={{ gridTemplateColumns: 'repeat(5, 1fr)' }}>
          {DAYS.map((day) => {
            const meetings = byDay[day.key] ?? [];
            const isToday = day.key === 'Mon';
            return (
              <div key={day.key} className={`border-r border-slate-100 last:border-r-0 ${isToday ? 'bg-blue-50/30' : ''}`}>
                {/* Day header */}
                <div className={`px-3 py-3 border-b border-slate-100 text-center ${isToday ? 'bg-blue-50' : ''}`}>
                  <p className={`text-xs font-bold uppercase tracking-wider ${isToday ? 'text-blue-600' : 'text-slate-400'}`}>{day.key}</p>
                  <p className={`text-lg font-bold mt-0.5 ${isToday ? 'text-blue-700' : 'text-slate-800'}`}>{day.date.split(' ')[1]}</p>
                  {isToday && <span className="text-xs text-blue-500 font-medium">Today</span>}
                </div>
                {/* Meetings */}
                <div className="p-2 flex flex-col gap-1.5 min-h-[240px]">
                  {meetings.map((m) => (
                    <button
                      key={m.id}
                      onClick={() => onSelectMeeting(m)}
                      className={`w-full text-left p-2 rounded-lg border text-xs transition-all hover:shadow-sm ${typeColor[m.type]}`}
                    >
                      <div className="flex items-center gap-1 mb-1">
                        <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${statusDot[m.status]}`} />
                        <span className="font-bold text-xs">{m.time}</span>
                        <span className="ml-auto text-xs opacity-60">{m.duration}</span>
                      </div>
                      <p className="font-semibold leading-tight truncate">{m.leadName}</p>
                      <p className="opacity-70 truncate text-xs">{m.type}</p>
                    </button>
                  ))}
                  {meetings.length === 0 && (
                    <p className="text-center text-xs text-slate-300 mt-8">No meetings</p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ─── Meeting Detail Panel ─────────────────────────────────────────────────────
function MeetingDetailPanel({ meeting, onClose }: { meeting: Meeting; onClose: () => void }) {
  const initials = meeting.leadName.split(' ').map(n => n[0]).join('');
  const tcls = typeColor[meeting.type];

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-lg overflow-hidden flex flex-col">
      <div className={`px-5 py-4 border-b border-slate-100 flex items-center justify-between ${tcls.split(' ')[0]}`}>
        <h3 className="text-sm font-bold text-slate-900">Meeting Detail</h3>
        <button onClick={onClose} className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-200 hover:text-slate-700 transition-colors">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4">
            <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </div>
      <div className="p-5 flex flex-col gap-4">
        {/* Lead profile */}
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-400 to-violet-500 flex items-center justify-center flex-shrink-0">
            <span className="text-white text-sm font-bold">{initials}</span>
          </div>
          <div>
            <p className="font-bold text-slate-900">{meeting.leadName}</p>
            <p className="text-xs text-slate-500">{meeting.company}</p>
            <p className="text-xs text-slate-400 mt-0.5">{meeting.email}</p>
          </div>
        </div>

        {/* Meeting info grid */}
        <div className="grid grid-cols-2 gap-3 p-3 bg-slate-50 rounded-xl">
          {[
            { label: 'Type', value: meeting.type },
            { label: 'Duration', value: meeting.duration },
            { label: 'Date', value: meeting.date },
            { label: 'Time', value: meeting.time },
            { label: 'Platform', value: meeting.platform },
            { label: 'Source', value: meeting.source },
          ].map((f) => (
            <div key={f.label}>
              <p className="text-xs text-slate-400">{f.label}</p>
              <p className="text-xs font-semibold text-slate-800">{f.value}</p>
            </div>
          ))}
        </div>

        {/* Score + Status */}
        <div className="flex gap-3">
          <div className="flex-1 p-3 bg-slate-50 rounded-xl text-center">
            <p className="text-2xl font-bold text-blue-600">{meeting.score}</p>
            <p className="text-xs text-slate-500 mt-0.5">AI Score</p>
          </div>
          <div className="flex-1 p-3 bg-slate-50 rounded-xl text-center">
            <div className="flex justify-center mb-1">
              <StatusBadge status={meeting.temperature} showDot />
            </div>
            <p className="text-xs text-slate-500">Lead Temp</p>
          </div>
          <div className="flex-1 p-3 bg-slate-50 rounded-xl text-center">
            <div className="flex justify-center mb-1">
              <StatusBadge status={meeting.status} />
            </div>
            <p className="text-xs text-slate-500">Status</p>
          </div>
        </div>

        {/* Actions */}
        {/* TODO: Connect buttons to Calendly/Gmail API */}
        <div className="flex flex-col gap-2">
          <button className="w-full px-4 py-2.5 rounded-xl bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700 transition-colors">
            Open in Calendly
          </button>
          <button className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-slate-700 text-xs font-semibold hover:bg-slate-50 transition-colors">
            Send Reminder Email
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Meetings Table ───────────────────────────────────────────────────────────
function MeetingsTable({ onSelect }: { onSelect: (m: Meeting) => void }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
        <div>
          <h3 className="text-base font-semibold text-slate-900">All Booked Meetings</h3>
          <p className="text-xs text-slate-400 mt-0.5">Click a row to view meeting details</p>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-100">
              {['Lead', 'Company', 'Type', 'Date & Time', 'Duration', 'Platform', 'Score', 'Temp', 'Status'].map(col => (
                <th key={col} className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-4 py-3 whitespace-nowrap">{col}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {meetingsData.map((m) => (
              <tr key={m.id} onClick={() => onSelect(m)} className="cursor-pointer hover:bg-slate-50/80 transition-colors">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-400 to-violet-500 flex items-center justify-center flex-shrink-0">
                      <span className="text-white text-xs font-bold">{m.leadName.split(' ').map(n => n[0]).join('')}</span>
                    </div>
                    <span className="font-semibold text-slate-800 text-xs whitespace-nowrap">{m.leadName}</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-slate-600 text-xs whitespace-nowrap">{m.company}</td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-0.5 rounded-md text-xs font-semibold border ${typeColor[m.type]}`}>{m.type}</span>
                </td>
                <td className="px-4 py-3 text-xs text-slate-600 whitespace-nowrap">
                  <p className="font-medium">{m.date}</p>
                  <p className="text-slate-400">{m.time}</p>
                </td>
                <td className="px-4 py-3 text-xs text-slate-500">{m.duration}</td>
                <td className="px-4 py-3 text-xs text-slate-500">{m.platform}</td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-0.5 rounded text-xs font-bold ${m.score >= 85 ? 'text-emerald-700 bg-emerald-100' : m.score >= 70 ? 'text-blue-700 bg-blue-100' : 'text-amber-700 bg-amber-100'}`}>{m.score}</span>
                </td>
                <td className="px-4 py-3"><StatusBadge status={m.temperature} showDot /></td>
                <td className="px-4 py-3"><StatusBadge status={m.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── Main export ──────────────────────────────────────────────────────────────
export function MeetingsClient() {
  const [selectedMeeting, setSelectedMeeting] = useState<Meeting | null>(null);

  return (
    <div className="flex flex-col gap-6">

      {/* Charts row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="lg:col-span-2">
          <MonthlyTrendChart />
        </div>
        <div>
          <MeetingTypeChart />
        </div>
        <div>
          <MeetingStatusChart />
        </div>
      </div>

      {/* Calendar + detail panel */}
      <div className="flex flex-col xl:flex-row gap-5">
        <div className="flex-1 min-w-0">
          <WeeklyCalendar onSelectMeeting={setSelectedMeeting} />
        </div>
        {selectedMeeting && (
          <div className="xl:w-72 flex-shrink-0">
            <MeetingDetailPanel meeting={selectedMeeting} onClose={() => setSelectedMeeting(null)} />
          </div>
        )}
      </div>

      {/* Meetings table */}
      <MeetingsTable onSelect={setSelectedMeeting} />

    </div>
  );
}
