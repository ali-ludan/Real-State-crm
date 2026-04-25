'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard, Users, TrendingUp, Building2, Contact,
  Calculator, BarChart3, MessageSquare, CheckSquare, Settings,
  Zap,
} from 'lucide-react';

const NAV = [
  { label: 'Dashboard', href: '/', icon: LayoutDashboard },
  { label: 'Leads', href: '/leads', icon: Users },
  { label: 'Pipeline', href: '/deals', icon: TrendingUp },
  { label: 'Properties', href: '/properties', icon: Building2 },
  { label: 'Contacts', href: '/contacts', icon: Contact },
  { label: 'Calculator', href: '/calculator', icon: Calculator },
  { label: 'Reports', href: '/reports', icon: BarChart3 },
  { label: 'Comms', href: '/communications', icon: MessageSquare },

  { label: 'Tasks', href: '/tasks', icon: CheckSquare },
  { label: 'Settings', href: '/settings', icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside style={{
      width: 'var(--sidebar-width)',
      background: 'var(--bg-sidebar)',
      borderRight: '1px solid var(--border-subtle)',
      position: 'fixed',
      top: 0, left: 0, bottom: 0,
      display: 'flex',
      flexDirection: 'column',
      zIndex: 100,
      overflowY: 'auto',
    }}>
      {/* Logo */}
      <div style={{ padding: '1.5rem 1.25rem 1rem', borderBottom: '1px solid var(--border-subtle)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <div style={{
            width: 32, height: 32,
            background: 'linear-gradient(135deg, var(--accent-gold), var(--accent-gold-light))',
            borderRadius: 10,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Zap size={16} color="#0a0a0f" strokeWidth={2.5} />
          </div>
          <div>
            <div style={{ fontSize: '0.82rem', fontWeight: 500, letterSpacing: '-0.01em', color: 'var(--text-primary)' }}>Barari RE</div>
            <div style={{ fontSize: '0.6rem', color: 'var(--text-tertiary)', letterSpacing: '0.05em', textTransform: 'uppercase' }}>CRM Platform</div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: '0.75rem 0.75rem' }}>
        <div style={{ fontSize: '0.55rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-tertiary)', padding: '0.5rem 0.5rem 0.75rem', marginTop: '0.25rem' }}>
          Main Menu
        </div>
        {NAV.slice(0, 5).map(({ label, href, icon: Icon }) => {
          const active = href === '/' ? pathname === '/' : pathname.startsWith(href);
          return (
            <Link key={href} href={href} style={{
              display: 'flex', alignItems: 'center', gap: '0.65rem',
              padding: '0.6rem 0.75rem',
              borderRadius: 'var(--radius-sm)',
              marginBottom: '2px',
              fontSize: '0.82rem',
              fontWeight: active ? 500 : 300,
              color: active ? 'var(--accent-gold)' : 'var(--text-secondary)',
              background: active ? 'var(--accent-gold-dim)' : 'transparent',
              border: active ? '1px solid var(--border-gold)' : '1px solid transparent',
              transition: 'var(--transition-fast)',
            }}>
              <Icon size={15} strokeWidth={active ? 2 : 1.5} />
              {label}
            </Link>
          );
        })}

        <div style={{ fontSize: '0.55rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-tertiary)', padding: '0.5rem 0.5rem 0.75rem', marginTop: '0.75rem' }}>
          Tools
        </div>
        {NAV.slice(5).map(({ label, href, icon: Icon }) => {
          const active = pathname.startsWith(href);
          return (
            <Link key={href} href={href} style={{
              display: 'flex', alignItems: 'center', gap: '0.65rem',
              padding: '0.6rem 0.75rem',
              borderRadius: 'var(--radius-sm)',
              marginBottom: '2px',
              fontSize: '0.82rem',
              fontWeight: active ? 500 : 300,
              color: active ? 'var(--accent-gold)' : 'var(--text-secondary)',
              background: active ? 'var(--accent-gold-dim)' : 'transparent',
              border: active ? '1px solid var(--border-gold)' : '1px solid transparent',
              transition: 'var(--transition-fast)',
            }}>
              <Icon size={15} strokeWidth={active ? 2 : 1.5} />
              {label}
            </Link>
          );
        })}
      </nav>

      {/* User profile */}
      <div style={{ padding: '1rem', borderTop: '1px solid var(--border-subtle)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
          <div className="avatar" style={{ background: 'linear-gradient(135deg, var(--accent-gold-dim), var(--bg-glass))', color: 'var(--accent-gold)', fontWeight: 600 }}>
            SM
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: '0.8rem', fontWeight: 400, color: 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>Sales Manager</div>
            <div style={{ fontSize: '0.65rem', color: 'var(--text-tertiary)' }}>Barari RE</div>
          </div>
          <div className="status-dot dot-green" />
        </div>
      </div>
    </aside>
  );
}
