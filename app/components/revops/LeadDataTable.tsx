'use client';

import { useState, useMemo } from 'react';
import { leadDataRecords, type LeadRecord } from './mockData';
import { StatusBadge } from './StatusBadge';

type FilterTab = 'All' | 'Hot Leads' | 'Warm Leads' | 'Cold Leads' | 'Meetings Booked' | 'Follow-up Needed';

const TABS: FilterTab[] = ['All', 'Hot Leads', 'Warm Leads', 'Cold Leads', 'Meetings Booked', 'Follow-up Needed'];

function filterLeads(records: LeadRecord[], tab: FilterTab, search: string): LeadRecord[] {
  let filtered = records;

  if (tab === 'Hot Leads') filtered = filtered.filter(l => l.temperature === 'Hot');
  else if (tab === 'Warm Leads') filtered = filtered.filter(l => l.temperature === 'Warm');
  else if (tab === 'Cold Leads') filtered = filtered.filter(l => l.temperature === 'Cold');
  else if (tab === 'Meetings Booked') filtered = filtered.filter(l => l.meetingStatus === 'Meeting Booked');
  else if (tab === 'Follow-up Needed') filtered = filtered.filter(l => l.meetingStatus === 'Follow-up Needed');

  if (search.trim()) {
    const q = search.toLowerCase();
    filtered = filtered.filter(
      l =>
        l.name.toLowerCase().includes(q) ||
        l.company.toLowerCase().includes(q) ||
        l.email.toLowerCase().includes(q),
    );
  }

  return filtered;
}

function ScoreBadge({ score }: { score: number }) {
  const color =
    score >= 90 ? 'text-emerald-700 bg-emerald-100 border-emerald-200' :
    score >= 80 ? 'text-blue-700 bg-blue-100 border-blue-200' :
    score >= 70 ? 'text-amber-700 bg-amber-100 border-amber-200' :
    'text-slate-600 bg-slate-100 border-slate-200';

  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-bold border ${color}`}>
      {score}
    </span>
  );
}

// TODO: Replace leadDataRecords with API endpoint data
export function LeadDataTable() {
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState<FilterTab>('All');

  const filtered = useMemo(() => filterLeads(leadDataRecords, activeTab, search), [activeTab, search]);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          >
            <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="text"
            placeholder="Search by name, company, or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 text-sm border border-slate-200 rounded-xl bg-white text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-400 transition-all"
          />
        </div>
        <p className="text-xs text-slate-500">
          Showing <span className="font-semibold text-slate-700">{filtered.length}</span> of{' '}
          <span className="font-semibold text-slate-700">{leadDataRecords.length}</span> records
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-150 ${
              activeTab === tab
                ? 'bg-blue-600 text-white shadow-sm'
                : 'bg-white text-slate-600 border border-slate-200 hover:border-blue-300 hover:text-blue-600'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                {['Name', 'Email', 'Company', 'Source', 'Score', 'Temp', 'Stage', 'Budget', 'Meeting Status', 'CRM Status'].map((col) => (
                  <th key={col} className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-4 py-3 whitespace-nowrap">
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={10} className="px-6 py-12 text-center text-slate-400 text-sm">
                    No leads match your search or filter.
                  </td>
                </tr>
              ) : (
                filtered.map((lead) => (
                  <tr key={lead.id} className="hover:bg-slate-50/60 transition-colors duration-100">
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-2.5">
                        <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-400 to-violet-500 flex items-center justify-center flex-shrink-0">
                          <span className="text-white text-xs font-bold">
                            {lead.name.split(' ').map(n => n[0]).join('')}
                          </span>
                        </div>
                        <span className="font-semibold text-slate-800 whitespace-nowrap">{lead.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-slate-500 text-xs whitespace-nowrap">{lead.email}</td>
                    <td className="px-4 py-3.5 text-slate-600 whitespace-nowrap">{lead.company}</td>
                    <td className="px-4 py-3.5">
                      <span className="text-xs text-slate-500 bg-slate-100 px-2 py-0.5 rounded">{lead.source}</span>
                    </td>
                    <td className="px-4 py-3.5">
                      <ScoreBadge score={lead.score} />
                    </td>
                    <td className="px-4 py-3.5">
                      <StatusBadge status={lead.temperature} showDot />
                    </td>
                    <td className="px-4 py-3.5 whitespace-nowrap">
                      <StatusBadge status={lead.stage} />
                    </td>
                    <td className="px-4 py-3.5 font-semibold text-slate-700 whitespace-nowrap">{lead.budget}</td>
                    <td className="px-4 py-3.5 whitespace-nowrap">
                      <StatusBadge status={lead.meetingStatus} />
                    </td>
                    <td className="px-4 py-3.5 whitespace-nowrap">
                      <StatusBadge status={lead.crmStatus} />
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
