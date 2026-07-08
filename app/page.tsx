import { DashboardShell } from './components/revops/DashboardShell';
import { KpiCard } from './components/revops/KpiCard';
import { RevenuePipelineChart } from './components/revops/RevenuePipelineChart';
import { LeadQualificationFunnel } from './components/revops/LeadQualificationFunnel';
import { LeadSourcesChart } from './components/revops/LeadSourcesChart';
import { MeetingsBarChart } from './components/revops/MeetingsBarChart';
import { AutomationRunsChart } from './components/revops/AutomationRunsChart';
import { RecentQualifiedLeadsTable } from './components/revops/RecentQualifiedLeadsTable';
import { RecentActivityFeed } from './components/revops/RecentActivityFeed';
import { kpiCards } from './components/revops/mockData';
import Link from 'next/link';

// TODO: Replace mock data with API endpoint data when backend is ready

function SectionHeader({ title, subtitle, action }: { title: string; subtitle?: string; action?: { label: string; href: string } }) {
  return (
    <div className="flex items-end justify-between mb-5">
      <div>
        <h2 className="text-base font-bold text-slate-900">{title}</h2>
        {subtitle && <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>}
      </div>
      {action && (
        <Link href={action.href} className="text-xs font-semibold text-blue-600 hover:text-blue-700 transition-colors">
          {action.label} →
        </Link>
      )}
    </div>
  );
}

export default function DashboardPage() {
  return (
    <DashboardShell>
      <div className="flex flex-col gap-8">

        {/* Welcome banner */}
        <div className="bg-blue-600 rounded-xl p-6 text-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold">RevOps Dashboard</h2>
            <p className="text-blue-100 text-sm mt-0.5">
              Pipeline up <span className="font-semibold text-white">22.1%</span> this month —
              <span className="font-semibold text-white"> 8 hot leads</span> ready for outreach.
            </p>
          </div>
          <div className="flex gap-2.5 flex-shrink-0 flex-wrap">
            <Link href="/leads" className="px-4 py-2 rounded-lg bg-white/15 hover:bg-white/25 text-white text-sm font-medium transition-colors border border-white/20 whitespace-nowrap">
              View Leads
            </Link>
            <Link href="/meetings" className="px-4 py-2 rounded-lg bg-white/15 hover:bg-white/25 text-white text-sm font-medium transition-colors border border-white/20 whitespace-nowrap">
              Meetings
            </Link>
            <Link href="/pipeline" className="px-4 py-2 rounded-lg bg-white text-blue-700 text-sm font-semibold hover:bg-blue-50 transition-colors whitespace-nowrap">
              Pipeline →
            </Link>
          </div>
        </div>

        {/* KPI Cards */}
        {/* TODO: Replace with API endpoint data */}
        <section>
          <SectionHeader title="Key Performance Indicators" subtitle="Updated in real-time via n8n automation" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {kpiCards.map((card) => (
              <KpiCard key={card.id} card={card} />
            ))}
          </div>
        </section>

        {/* Charts Row 1 */}
        <section>
          <SectionHeader
            title="Revenue Pipeline"
            subtitle="Cumulative pipeline value over time"
            action={{ label: 'View Investment Detail', href: '/pipeline' }}
          />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            <div className="lg:col-span-2">
              <RevenuePipelineChart />
            </div>
            <div className="lg:col-span-1">
              <LeadSourcesChart />
            </div>
          </div>
        </section>

        {/* Charts Row 2 */}
        <section>
          <SectionHeader title="Lead Funnel & Activity" subtitle="Conversion stages and automation health" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            <LeadQualificationFunnel />
            <MeetingsBarChart />
            <AutomationRunsChart />
          </div>
        </section>

        {/* Recent Leads Table */}
        <section>
          <SectionHeader
            title="Recent Qualified Leads"
            subtitle="AI-scored leads — click a row to see details"
            action={{ label: 'All leads', href: '/leads' }}
          />
          <RecentQualifiedLeadsTable />
        </section>

        {/* Activity Feed */}
        <section>
          <SectionHeader title="Automation Activity" subtitle="Live n8n workflow execution log" />
          <RecentActivityFeed />
        </section>

      </div>
    </DashboardShell>
  );
}
