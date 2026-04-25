'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard, Users, TrendingUp, Building2, UserCheck,
  Contact, CheckSquare, Calendar, BarChart3, Zap, Settings, ChevronRight, X,
} from 'lucide-react';

const NAV = [
  { label: 'Dashboard', href: '/', icon: LayoutDashboard },
  { label: 'Leads', href: '/leads', icon: Users },
  { label: 'Deals', href: '/deals', icon: TrendingUp },
  { label: 'Properties', href: '/properties', icon: Building2 },
  { label: 'Agents', href: '/agents', icon: UserCheck },
  { label: 'Clients', href: '/contacts', icon: Contact },
  { label: 'Tasks & Activities', href: '/tasks', icon: CheckSquare },
  { label: 'Calendar', href: '/calendar', icon: Calendar },
  { label: 'Reports', href: '/reports', icon: BarChart3 },
  { label: 'Automation', href: '/automation', icon: Zap },
  { label: 'Settings', href: '/settings', icon: Settings },
];

// Expose open/close to TopBar via a custom event
export function openMobileSidebar() {
  window.dispatchEvent(new CustomEvent('toggle-sidebar'));
}

export function Sidebar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setMobileOpen(o => !o);
    window.addEventListener('toggle-sidebar', handler);
    return () => window.removeEventListener('toggle-sidebar', handler);
  }, []);

  // Close on route change
  useEffect(() => { setMobileOpen(false); }, [pathname]);

  // Close on ESC
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') setMobileOpen(false); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  return (
    <>
      {/* Overlay */}
      {mobileOpen && (
        <div
          className="sidebar-overlay open"
          onClick={() => setMobileOpen(false)}
          style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.45)', zIndex: 99 }}
        />
      )}

      <aside
        className={`sidebar${mobileOpen ? ' mobile-open' : ''}`}
        style={{
          width: 'var(--sidebar-width, 220px)',
          background: 'var(--sidebar-bg)',
          position: 'fixed',
          top: 0, left: 0, bottom: 0,
          display: 'flex', flexDirection: 'column',
          zIndex: 100, overflowY: 'auto',
          minWidth: 220,
        }}
      >
        {/* Logo + mobile close */}
        <div style={{
          padding: '1.1rem 1rem',
          borderBottom: '1px solid var(--sidebar-border)',
          display: 'flex', alignItems: 'center', gap: '0.6rem',
        }}>
          <div style={{
            width: 34, height: 34, borderRadius: 8, flexShrink: 0,
            background: 'linear-gradient(135deg,#6c5ce7,#a29bfe)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#fff', fontWeight: 800, fontSize: '0.8rem',
          }}>DW</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#fff', lineHeight: 1.2 }}>DIGITAL WORLD</div>
            <div style={{ fontSize: '0.56rem', color: 'rgba(255,255,255,0.4)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Real Estate</div>
          </div>
          {/* Close button — visible only on mobile via CSS */}
          <button
            onClick={() => setMobileOpen(false)}
            className="hamburger"
            style={{
              display: 'none', /* overridden by CSS on mobile */
              color: 'rgba(255,255,255,0.6)', padding: 4,
              background: 'none', border: 'none', cursor: 'pointer', flexShrink: 0,
            }}
          >
            <X size={16} />
          </button>
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, padding: '0.6rem 0.6rem', overflowY: 'auto' }}>
          {NAV.map(({ label, href, icon: Icon }) => {
            const active = href === '/' ? pathname === '/' : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  padding: '0.55rem 0.75rem',
                  borderRadius: 'var(--radius-sm)',
                  marginBottom: '2px',
                  fontSize: '0.8rem',
                  fontWeight: active ? 600 : 400,
                  color: active ? '#fff' : 'var(--text-sidebar)',
                  background: active ? 'var(--sidebar-active)' : 'transparent',
                  textDecoration: 'none',
                  transition: 'var(--transition)',
                }}
                onMouseEnter={e => { if (!active) (e.currentTarget as HTMLElement).style.background = 'var(--sidebar-hover)'; }}
                onMouseLeave={e => { if (!active) (e.currentTarget as HTMLElement).style.background = 'transparent'; }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <Icon size={15} strokeWidth={active ? 2.5 : 1.8} />
                  {label}
                </div>
                {active && <ChevronRight size={12} />}
              </Link>
            );
          })}
        </nav>

        {/* User */}
        <div style={{
          padding: '0.75rem 1rem',
          borderTop: '1px solid var(--sidebar-border)',
          display: 'flex', alignItems: 'center', gap: '0.6rem',
        }}>
          <div className="avatar avatar-sm" style={{
            background: 'linear-gradient(135deg,#6c5ce7,#a29bfe)',
            color: '#fff', fontSize: '0.62rem', fontWeight: 700, flexShrink: 0,
          }}>AH</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: '0.75rem', fontWeight: 600, color: '#fff', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>Ahmed Hassan</div>
            <div style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.4)' }}>Admin</div>
          </div>
          <div style={{ width: 7, height: 7, borderRadius: '50%', background: '#00b894', flexShrink: 0 }} />
        </div>
      </aside>
    </>
  );
}
