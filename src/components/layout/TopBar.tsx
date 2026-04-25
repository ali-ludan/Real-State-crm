'use client';
import { Bell, Settings, Search, Plus, Menu } from 'lucide-react';

export function TopBar() {
  const triggerSidebar = () => {
    window.dispatchEvent(new CustomEvent('toggle-sidebar'));
  };

  return (
    <header className="topbar" style={{
      position: 'fixed',
      top: 0,
      right: 0,
      height: 'var(--topbar-height)',
      background: '#fff',
      borderBottom: '1px solid var(--border)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 1.25rem',
      zIndex: 90,
      boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
      gap: '0.75rem',
    }}>
      {/* Left: Hamburger (mobile) + Search */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flex: 1 }}>
        {/* Hamburger — hidden on desktop via CSS */}
        <button
          className="hamburger"
          onClick={triggerSidebar}
          style={{
            display: 'none', /* shown via CSS on mobile */
            alignItems: 'center',
            justifyContent: 'center',
            width: 34,
            height: 34,
            borderRadius: 8,
            color: 'var(--text-secondary)',
            background: 'var(--bg-input)',
            border: '1px solid var(--border)',
            cursor: 'pointer',
            flexShrink: 0,
          }}
        >
          <Menu size={17} strokeWidth={1.8} />
        </button>

        <div className="search-bar" style={{ flex: 1, maxWidth: 280 }}>
          <Search size={13} color="var(--text-tertiary)" strokeWidth={1.5} />
          <input placeholder="Search anything..." style={{ width: '100%', minWidth: 0 }} />
        </div>
      </div>

      {/* Right */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexShrink: 0 }}>
        {/* Hide label on very small screens */}
        <button className="btn btn-primary btn-sm" style={{ gap: 5 }}>
          <Plus size={13} strokeWidth={2.5} />
          <span className="btn-label">Add New</span>
        </button>
        <button style={{ position: 'relative', color: 'var(--text-secondary)', padding: '0.4rem', borderRadius: 8, border: '1px solid var(--border)', background: 'var(--bg-input)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Bell size={16} strokeWidth={1.5} />
          <span style={{ position: 'absolute', top: 3, right: 3, width: 7, height: 7, background: 'var(--danger)', borderRadius: '50%', border: '1.5px solid #fff' }} />
        </button>
        <button style={{ color: 'var(--text-secondary)', padding: '0.4rem', borderRadius: 8, border: '1px solid var(--border)', background: 'var(--bg-input)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Settings size={16} strokeWidth={1.5} />
        </button>
        <div className="avatar avatar-sm" style={{ background: 'linear-gradient(135deg,#6c5ce7,#a29bfe)', color: '#fff', fontWeight: 700, fontSize: '0.62rem', cursor: 'pointer', flexShrink: 0 }}>AH</div>
      </div>
    </header>
  );
}
