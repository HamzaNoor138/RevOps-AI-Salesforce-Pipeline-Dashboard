'use client';

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import type { ReactNode } from 'react';

const navItems = [
  {
    href: '/', label: 'Dashboard',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-[18px] h-[18px] flex-shrink-0"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>,
    badge: null,
  },
  {
    href: '/leads', label: 'Leads',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-[18px] h-[18px] flex-shrink-0"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
    badge: '1,842',
  },
  {
    href: '/meetings', label: 'Meetings',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-[18px] h-[18px] flex-shrink-0"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/><polyline points="9 16 11 18 15 14"/></svg>,
    badge: '98',
  },
  {
    href: '/pipeline', label: 'Investment',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-[18px] h-[18px] flex-shrink-0"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>,
    badge: '$2.48M',
  },
  {
    href: '/workflow', label: 'Workflow',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-[18px] h-[18px] flex-shrink-0"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>,
    badge: null,
  },
  {
    href: '#', label: 'Reports', disabled: true,
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-[18px] h-[18px] flex-shrink-0"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>,
    badge: null,
  },
  {
    href: '#', label: 'Settings', disabled: true,
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-[18px] h-[18px] flex-shrink-0"><circle cx="12" cy="12" r="3"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M4.93 4.93a10 10 0 0 0 0 14.14"/></svg>,
    badge: null,
  },
];

function Sidebar({
  collapsed,
  onToggleCollapse,
  onMobileClose,
}: {
  collapsed: boolean;
  onToggleCollapse: () => void;
  onMobileClose?: () => void;
}) {
  const pathname = usePathname();

  return (
    <div className="flex flex-col h-full bg-slate-950 select-none">
      {/* Header */}
      <div className={`flex items-center h-14 border-b border-slate-800 flex-shrink-0 ${collapsed ? 'px-0 justify-center' : 'px-4'}`}>
        {!collapsed && (
          <div className="flex items-center gap-2.5 flex-1 min-w-0">
            <div className="w-7 h-7 rounded-lg bg-blue-600 flex items-center justify-center flex-shrink-0">
              <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
              </svg>
            </div>
            <span className="text-white font-semibold text-sm tracking-tight truncate">RevOps AI</span>
          </div>
        )}

        {/* Desktop collapse toggle */}
        <button
          onClick={onToggleCollapse}
          title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          className={`hidden lg:flex items-center justify-center w-7 h-7 rounded-md text-slate-500 hover:text-white hover:bg-slate-800 transition-colors flex-shrink-0 ${collapsed ? '' : 'ml-auto'}`}
        >
          {collapsed ? (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
              <polyline points="9 18 15 12 9 6"/>
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
              <polyline points="15 18 9 12 15 6"/>
            </svg>
          )}
        </button>

        {/* Mobile close */}
        {onMobileClose && (
          <button onClick={onMobileClose} className="lg:hidden ml-auto text-slate-500 hover:text-white transition-colors">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-5 h-5">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 py-3 flex flex-col gap-0.5 overflow-y-auto overflow-x-hidden px-2">
        {!collapsed && (
          <p className="text-xs font-semibold text-slate-600 uppercase tracking-widest px-2 mb-2">Navigation</p>
        )}
        {navItems.map((item) => {
          const isActive = item.href === '/' ? pathname === '/' : pathname.startsWith(item.href) && item.href !== '#';
          const isDisabled = item.disabled;

          const cls = isDisabled
            ? 'opacity-35 cursor-not-allowed'
            : isActive
            ? 'bg-blue-600 text-white'
            : 'text-slate-400 hover:bg-slate-800 hover:text-white';

          return (
            <div key={item.label} className="relative group/nav">
              <Link
                href={isDisabled ? '#' : item.href}
                onClick={(e) => {
                  if (isDisabled) { e.preventDefault(); return; }
                  onMobileClose?.();
                }}
                className={`flex items-center gap-3 rounded-lg transition-all duration-100 ${collapsed ? 'justify-center px-0 py-2.5 mx-0' : 'px-3 py-2.5'} ${cls}`}
              >
                <span>{item.icon}</span>
                {!collapsed && (
                  <>
                    <span className="text-sm font-medium flex-1 truncate">{item.label}</span>
                    {item.badge && !isDisabled && (
                      <span className={`text-xs font-semibold px-1.5 py-0.5 rounded ${isActive ? 'bg-white/20 text-white' : 'bg-slate-800 text-slate-400'}`}>
                        {item.badge}
                      </span>
                    )}
                    {isDisabled && (
                      <span className="text-xs text-slate-700 bg-slate-800 px-1.5 py-0.5 rounded">Soon</span>
                    )}
                  </>
                )}
              </Link>
              {/* Collapsed tooltip */}
              {collapsed && (
                <div className="pointer-events-none absolute left-full top-1/2 -translate-y-1/2 ml-3 z-50 hidden group-hover/nav:block">
                  <div className="bg-slate-800 text-white text-xs font-medium px-2.5 py-1.5 rounded-lg whitespace-nowrap shadow-xl">
                    {item.label}
                    {item.badge && <span className="ml-2 text-slate-400">{item.badge}</span>}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </nav>

      {/* Footer */}
      <div className={`border-t border-slate-800 flex-shrink-0 ${collapsed ? 'py-3 flex justify-center' : 'px-3 py-4'}`}>
        {collapsed ? (
          <div className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" title="n8n connected" />
        ) : (
          <div className="px-3 py-2.5 rounded-lg bg-slate-900 border border-slate-800">
            <div className="flex items-center gap-2 mb-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
              <span className="text-xs font-medium text-slate-300">n8n Connected</span>
            </div>
            <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden">
              <div className="h-full bg-blue-500 rounded-full" style={{ width: '99.8%' }} />
            </div>
            <p className="text-xs text-slate-500 mt-1.5">99.8% automation uptime</p>
          </div>
        )}
      </div>
    </div>
  );
}

function TopBar({ onMenuClick }: { onMenuClick: () => void }) {
  const pathname = usePathname();
  const titles: Record<string, { title: string; sub: string }> = {
    '/': { title: 'Dashboard', sub: 'Overview of your RevOps pipeline' },
    '/leads': { title: 'Leads', sub: 'AI-qualified lead management' },
    '/meetings': { title: 'Meetings', sub: 'Calendly-booked meeting tracker' },
    '/pipeline': { title: 'Investment Pipeline', sub: 'Revenue and deal tracking' },
    '/workflow': { title: 'Automation Workflow', sub: 'Step-by-step n8n pipeline view' },
  };
  const page = titles[pathname] ?? { title: 'RevOps AI', sub: '' };

  return (
    <header className="h-14 bg-white border-b border-slate-200 flex items-center px-4 sm:px-6 gap-4 flex-shrink-0">
      {/* Mobile menu */}
      <button
        onClick={onMenuClick}
        className="lg:hidden p-1.5 rounded-md text-slate-500 hover:bg-slate-100 hover:text-slate-800 transition-colors"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-5 h-5">
          <line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/>
        </svg>
      </button>

      <div className="flex-1 min-w-0">
        <h1 className="text-sm font-semibold text-slate-900 leading-none">{page.title}</h1>
        {page.sub && <p className="text-xs text-slate-400 mt-0.5 leading-none">{page.sub}</p>}
      </div>

      {/* Search */}
      <div className="hidden md:block">
        <div className="relative">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
            <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <input type="text" placeholder="Search..." className="w-48 pl-8 pr-3 py-1.5 text-xs border border-slate-200 rounded-lg bg-slate-50 text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-400 transition-all" />
        </div>
      </div>

      <div className="flex items-center gap-2">
        <span className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium text-blue-700 bg-blue-50 border border-blue-200">
          <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
          Live
        </span>
        <button className="relative p-1.5 rounded-md text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-4.5 h-4.5">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>
          </svg>
          <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-blue-500 rounded-full"/>
        </button>
        <div className="w-7 h-7 rounded-full bg-blue-600 flex items-center justify-center cursor-pointer flex-shrink-0">
          <span className="text-white text-xs font-bold">A</span>
        </div>
      </div>
    </header>
  );
}

export function DashboardShell({ children }: { children: ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('revops-sidebar');
    if (saved !== null) setCollapsed(saved === '1');
    setMounted(true);
  }, []);

  const toggleCollapse = () => {
    setCollapsed(prev => {
      const next = !prev;
      localStorage.setItem('revops-sidebar', next ? '1' : '0');
      return next;
    });
  };

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 bg-black/40 z-20 lg:hidden" onClick={() => setMobileOpen(false)} />
      )}

      {/* Sidebar — mobile: fixed overlay, desktop: static */}
      <div className={`
        fixed inset-y-0 left-0 z-30 lg:static lg:z-auto lg:flex-shrink-0
        transition-transform duration-200 ease-in-out
        ${mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        ${mounted && collapsed ? 'lg:w-[64px]' : 'lg:w-60'}
        w-60
      `}>
        <Sidebar
          collapsed={mounted && collapsed}
          onToggleCollapse={toggleCollapse}
          onMobileClose={() => setMobileOpen(false)}
        />
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <TopBar onMenuClick={() => setMobileOpen(true)} />
        <main className="flex-1 overflow-y-auto p-5 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
