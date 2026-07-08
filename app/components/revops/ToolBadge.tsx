export function ToolBadge({ tool }: { tool: string }) {
  return (
    <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-slate-100 text-slate-600 border border-slate-200">
      {tool}
    </span>
  );
}

export function ToolBadgeList({ tools }: { tools: string[] }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {tools.map(t => <ToolBadge key={t} tool={t} />)}
    </div>
  );
}
