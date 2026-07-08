import { funnelData } from './mockData';

const blueShades = ['#1E3A5F', '#1D4ED8', '#2563EB', '#3B82F6', '#60A5FA', '#93C5FD'];

export function LeadQualificationFunnel() {
  const max = funnelData[0].value;

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5">
      <div className="mb-5">
        <h3 className="text-sm font-semibold text-slate-900">Qualification Funnel</h3>
        <p className="text-xs text-slate-400 mt-0.5">Capture to closed opportunity</p>
      </div>
      {/* TODO: Replace funnelData with API endpoint data */}
      <div className="flex flex-col gap-2.5">
        {funnelData.map((stage, idx) => {
          const pct = Math.round((stage.value / max) * 100);
          const conv = idx === 0 ? null : Math.round((stage.value / funnelData[idx - 1].value) * 100);
          const color = blueShades[idx] ?? '#3B82F6';

          return (
            <div key={stage.label}>
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-slate-600">{stage.label}</span>
                <div className="flex items-center gap-2">
                  {conv !== null && <span className="text-xs text-slate-400">{conv}%</span>}
                  <span className="text-xs font-semibold text-slate-800 tabular-nums">{stage.value.toLocaleString()}</span>
                </div>
              </div>
              <div className="relative h-7 bg-slate-50 rounded-md overflow-hidden border border-slate-100">
                <div
                  className="absolute inset-y-0 left-0 flex items-center px-2.5 rounded-md transition-all"
                  style={{ width: `${pct}%`, backgroundColor: color }}
                >
                  <span className="text-white text-xs font-semibold drop-shadow-sm">{pct}%</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <div className="mt-4 pt-3 border-t border-slate-100 flex justify-between text-xs text-slate-400">
        <span>Total: <span className="font-semibold text-blue-700">1,842</span></span>
        <span>Win rate: <span className="font-semibold text-emerald-700">3.9%</span></span>
      </div>
    </div>
  );
}
