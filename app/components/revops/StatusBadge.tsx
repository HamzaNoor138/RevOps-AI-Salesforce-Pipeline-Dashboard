const styles: Record<string, string> = {
  'Hot':                  'bg-blue-50 text-blue-700 border-blue-200',
  'Warm':                 'bg-slate-100 text-slate-700 border-slate-200',
  'Cold':                 'bg-slate-50 text-slate-500 border-slate-200',
  'Meeting Booked':       'bg-blue-50 text-blue-700 border-blue-200',
  'Meeting Requested':    'bg-blue-50 text-blue-600 border-blue-200',
  'Meeting Link Sent':    'bg-blue-50 text-blue-600 border-blue-200',
  'Follow-up Needed':     'bg-slate-100 text-slate-700 border-slate-200',
  'Nurture':              'bg-slate-100 text-slate-600 border-slate-200',
  'Opportunity Created':  'bg-blue-100 text-blue-800 border-blue-300',
  'Qualified':            'bg-blue-50 text-blue-700 border-blue-200',
  'Salesforce Updated':   'bg-slate-100 text-slate-700 border-slate-200',
  'Confirmed':            'bg-blue-50 text-blue-700 border-blue-200',
  'CRM Updated':          'bg-slate-100 text-slate-600 border-slate-200',
  'Slack Notified':       'bg-slate-100 text-slate-700 border-slate-200',
  'Email Sent':           'bg-slate-100 text-slate-600 border-slate-200',
  'Completed':            'bg-blue-50 text-blue-700 border-blue-200',
  'Upcoming':             'bg-slate-100 text-slate-700 border-slate-200',
  'Cancelled':            'bg-slate-100 text-slate-500 border-slate-200',
  'Rescheduled':          'bg-slate-100 text-slate-600 border-slate-200',
};

const dot: Record<string, string> = {
  'Hot':  'bg-blue-500',
  'Warm': 'bg-slate-400',
  'Cold': 'bg-slate-300',
};

export function StatusBadge({ status, showDot = false }: { status: string; showDot?: boolean }) {
  const cls = styles[status] ?? 'bg-slate-100 text-slate-600 border-slate-200';
  return (
    <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-xs font-medium whitespace-nowrap border ${cls}`}>
      {showDot && dot[status] && <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${dot[status]}`} />}
      {status}
    </span>
  );
}
