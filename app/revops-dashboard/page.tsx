import { DashboardHeader } from '../components/revops/DashboardHeader';
import { KpiCard } from '../components/revops/KpiCard';
import { RevenuePipelineChart } from '../components/revops/RevenuePipelineChart';
import { LeadQualificationFunnel } from '../components/revops/LeadQualificationFunnel';
import { LeadSourcesChart } from '../components/revops/LeadSourcesChart';
import { MeetingsBarChart } from '../components/revops/MeetingsBarChart';
import { AutomationRunsChart } from '../components/revops/AutomationRunsChart';
import { RecentQualifiedLeadsTable } from '../components/revops/RecentQualifiedLeadsTable';
import { RecentActivityFeed } from '../components/revops/RecentActivityFeed';
import { kpiCards } from '../components/revops/mockData';

export default function RevOpsDashboardPage() {
  return (
    <div className="flex flex-col">
      <DashboardHeader />

      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">

        {/* KPI Cards */}
        {/* TODO: Replace kpiCards with API endpoint data */}
        <section>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {kpiCards.map((card) => (
              <KpiCard key={card.id} card={card} />
            ))}
          </div>
        </section>

        {/* Row 1: Revenue Pipeline + Lead Sources */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <RevenuePipelineChart />
          </div>
          <div className="lg:col-span-1">
            <LeadSourcesChart />
          </div>
        </section>

        {/* Row 2: Lead Funnel + Meetings + Automation Runs */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <LeadQualificationFunnel />
          <MeetingsBarChart />
          <AutomationRunsChart />
        </section>

        {/* Recent Qualified Leads Table */}
        <section>
          <RecentQualifiedLeadsTable />
        </section>

        {/* Recent Automation Activity */}
        <section>
          <RecentActivityFeed />
        </section>

        <footer className="text-center py-4 text-xs text-slate-400">
          AI RevOps Pipeline Dashboard — Mock data for portfolio demonstration.&nbsp;
          {/* TODO: Update description with live system link when API is connected */}
          Powered by n8n automation · Salesforce CRM · AI Lead Scoring
        </footer>
      </div>
    </div>
  );
}
