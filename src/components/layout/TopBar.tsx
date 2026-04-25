'use client';
import { useState } from 'react';
import { Bell, Search, Plus, ChevronDown } from 'lucide-react';

export function TopBar() {
  const [notif] = useState(3);

  return (
    <header style={{
      position: 'fixed',
      top: 0,
      left: 'var(--sidebar-width)',
      right: 0,
      height: 'var(--topbar-height)',
      background: 'rgba(8, 8, 14, 0.85)',
      backdropFilter: 'blur(20px)',
      borderBottom: '1px solid var(--border-subtle)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 2rem',
      zIndex: 90,
    }}>
      {/* Search */}
      <div className="search-bar">
        <Search size={14} color="var(--text-tertiary)" strokeWidth={1.5} />
        <input placeholder="Search leads, deals, properties…" />
        <span style={{ fontSize: '0.65rem', color: 'var(--text-tertiary)', background: 'var(--bg-glass)', padding: '2px 6px', borderRadius: 4, border: '1px solid var(--border-subtle)' }}>⌘K</span>
      </div>

      {/* Right side */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        {/* Quick add */}
        <button className="btn btn-primary btn-sm" style={{ gap: '4px' }}>
          <Plus size={13} strokeWidth={2.5} />
          Quick Add
        </button>

        {/* Notification bell */}
        <button style={{
          position: 'relative',
          width: 36, height: 36,
          background: 'var(--bg-glass)',
          border: '1px solid var(--border-subtle)',
          borderRadius: 'var(--radius-sm)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: 'var(--text-secondary)',
          transition: 'var(--transition-fast)',
        }}>
          <Bell size={16} strokeWidth={1.5} />
          {notif > 0 && (
            <span style={{
              position: 'absolute', top: 6, right: 6,
              width: 7, height: 7,
              background: 'var(--accent-gold)',
              borderRadius: '50%',
              border: '1.5px solid var(--bg-sidebar)',
            }} />
          )}
        </button>

        {/* Profile */}
        <button style={{
          display: 'flex', alignItems: 'center', gap: '0.5rem',
          background: 'var(--bg-glass)',
          border: '1px solid var(--border-subtle)',
          borderRadius: 100,
          padding: '0.3rem 0.75rem 0.3rem 0.3rem',
          transition: 'var(--transition-fast)',
        }}>
          <div className="avatar" style={{ background: 'linear-gradient(135deg, var(--accent-gold-dim), var(--bg-glass))', color: 'var(--accent-gold)', fontSize: '0.65rem', fontWeight: 600, width: 28, height: 28 }}>
            SM
          </div>
          <span style={{ fontSize: '0.78rem', fontWeight: 400, color: 'var(--text-secondary)' }}>Sales Manager</span>
          <ChevronDown size={12} color="var(--text-tertiary)" />
        </button>
      </div>
    </header>
  );
}
