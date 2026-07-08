'use client';

const steps = [
  {
    num: 1,
    title: 'Lead Intake',
    desc: 'Leads are captured from website forms, LinkedIn campaigns, and outbound tools via webhook triggers and funneled into a unified queue.',
    tool: 'Typeform',
    stat: '1,842 leads/mo',
    status: 'Active',
    accent: 'blue',
  },
  {
    num: 2,
    title: 'Email Validation',
    desc: 'Every lead email is verified in real-time through the ZeroBounce API to eliminate invalid addresses and protect sender reputation.',
    tool: 'ZeroBounce',
    stat: '98.2% accuracy',
    status: 'Active',
    accent: 'blue',
  },
  {
    num: 3,
    title: 'Duplicate Detection',
    desc: 'Leads are cross-referenced against existing Salesforce records using email and company fuzzy matching to prevent CRM pollution.',
    tool: 'Salesforce',
    stat: '214 blocked/mo',
    status: 'Active',
    accent: 'blue',
  },
  {
    num: 4,
    title: 'AI Lead Scoring',
    desc: 'An AI agent evaluates each lead using company size, budget signals, engagement data, and source quality — returning a score from 0 to 100.',
    tool: 'AI Agent',
    stat: '642 qualified',
    status: 'Active',
    accent: 'indigo',
  },
  {
    num: 5,
    title: 'CRM Sync',
    desc: 'Qualified leads (score ≥ 70) are automatically created or enriched in Salesforce with pipeline stage, score, and source metadata.',
    tool: 'Salesforce',
    stat: '<2s sync time',
    status: 'Active',
    accent: 'blue',
  },
  {
    num: 6,
    title: 'Meeting Scheduling',
    desc: 'Hot leads (score ≥ 85) receive a personalized Calendly booking link via a Gmail sequence tailored to their company profile.',
    tool: 'Calendly',
    stat: '98 booked/mo',
    status: 'Active',
    accent: 'blue',
  },
  {
    num: 7,
    title: 'Team Notifications',
    desc: 'The sales team receives instant Slack alerts with a full lead summary, AI score, and booking link when a high-value meeting is confirmed.',
    tool: 'Slack',
    stat: '<30s alert',
    status: 'Active',
    accent: 'blue',
  },
  {
    num: 8,
    title: 'Follow-up Sequences',
    desc: 'Warm leads (score 70–84) enter a 3-email automated Gmail sequence over 7 days with personalized messaging to re-engage interest.',
    tool: 'Gmail',
    stat: '376 sent/mo',
    status: 'Active',
    accent: 'indigo',
  },
  {
    num: 9,
    title: 'Revenue Tracking',
    desc: 'All pipeline activity is synced to Google Sheets in real-time, enabling accurate revenue forecasts and stage-by-stage conversion reporting.',
    tool: 'Google Sheets',
    stat: '$2.48M tracked',
    status: 'Active',
    accent: 'emerald',
  },
];

const accentStyles: Record<string, { num: string; border: string; dot: string; stat: string }> = {
  blue: {
    num: 'bg-blue-600 text-white',
    border: 'border-blue-100',
    dot: 'bg-blue-600',
    stat: 'text-blue-700 bg-blue-50 border border-blue-100',
  },
  indigo: {
    num: 'bg-indigo-600 text-white',
    border: 'border-indigo-100',
    dot: 'bg-indigo-500',
    stat: 'text-indigo-700 bg-indigo-50 border border-indigo-100',
  },
  emerald: {
    num: 'bg-emerald-600 text-white',
    border: 'border-emerald-100',
    dot: 'bg-emerald-500',
    stat: 'text-emerald-700 bg-emerald-50 border border-emerald-100',
  },
};

const toolColors: Record<string, string> = {
  Typeform: 'bg-blue-50 text-blue-700 border-blue-100',
  ZeroBounce: 'bg-slate-100 text-slate-700 border-slate-200',
  Salesforce: 'bg-slate-100 text-slate-700 border-slate-200',
  'AI Agent': 'bg-indigo-50 text-indigo-700 border-indigo-100',
  Calendly: 'bg-blue-50 text-blue-700 border-blue-100',
  Slack: 'bg-slate-100 text-slate-700 border-slate-200',
  Gmail: 'bg-slate-100 text-slate-700 border-slate-200',
  'Google Sheets': 'bg-emerald-50 text-emerald-700 border-emerald-100',
};

export default function WorkflowClient() {
  return (
    <div className="flex flex-col gap-6">

      {/* Header */}
      <div className="bg-white rounded-xl border border-slate-200 p-5">
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-base font-bold text-slate-900">n8n Automation Pipeline</h2>
            <p className="text-xs text-slate-500 mt-0.5">9-step workflow — from lead capture to revenue tracking</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-medium text-emerald-700">All systems active</span>
          </div>
        </div>

        {/* Pipeline overview bar */}
        <div className="mt-5 flex items-center gap-0 overflow-x-auto pb-1">
          {steps.map((step, i) => (
            <div key={step.num} className="flex items-center flex-shrink-0">
              <div className="flex flex-col items-center gap-1">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${accentStyles[step.accent].num}`}>
                  {step.num}
                </div>
                <span className="text-[10px] text-slate-500 whitespace-nowrap max-w-[72px] text-center leading-tight">{step.title}</span>
              </div>
              {i < steps.length - 1 && (
                <div className="w-8 h-px bg-slate-200 mx-0.5 mt-[-12px]" />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Steps */}
      <div className="flex flex-col">
        {steps.map((step, idx) => {
          const styles = accentStyles[step.accent];
          const toolStyle = toolColors[step.tool] ?? 'bg-slate-100 text-slate-700 border-slate-200';
          const isLast = idx === steps.length - 1;

          return (
            <div key={step.num} className="flex gap-4">
              {/* Left connector */}
              <div className="flex flex-col items-center flex-shrink-0">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold z-10 ${styles.num}`}>
                  {step.num}
                </div>
                {!isLast && (
                  <div className="w-px flex-1 bg-slate-200 my-1" style={{ minHeight: '24px' }} />
                )}
              </div>

              {/* Card */}
              <div className={`bg-white rounded-xl border border-slate-200 p-5 flex-1 ${isLast ? 'mb-0' : 'mb-3'}`}>
                <div className="flex items-start justify-between gap-3 flex-wrap">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2.5 mb-2">
                      <h3 className="text-sm font-semibold text-slate-900">{step.title}</h3>
                      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-semibold border ${toolStyle}`}>
                        {step.tool}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 leading-relaxed">{step.desc}</p>
                  </div>
                  <div className="flex flex-col items-end gap-2 flex-shrink-0">
                    <span className={`px-2.5 py-1 rounded-md text-xs font-semibold ${styles.stat}`}>
                      {step.stat}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs text-emerald-700">
                      <span className={`w-1.5 h-1.5 rounded-full ${styles.dot}`} />
                      {step.status}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Steps', value: '9', sub: 'fully automated', color: 'text-blue-700' },
          { label: 'Tools Connected', value: '7', sub: 'integrations', color: 'text-indigo-700' },
          { label: 'Monthly Runs', value: '10.6K', sub: 'workflow executions', color: 'text-blue-700' },
          { label: 'Success Rate', value: '99.8%', sub: 'uptime SLA', color: 'text-emerald-700' },
        ].map(s => (
          <div key={s.label} className="bg-white rounded-xl border border-slate-200 p-4 text-center">
            <p className={`text-xl font-bold ${s.color}`}>{s.value}</p>
            <p className="text-xs font-medium text-slate-600 mt-0.5">{s.label}</p>
            <p className="text-[10px] text-slate-400 mt-0.5">{s.sub}</p>
          </div>
        ))}
      </div>

    </div>
  );
}
