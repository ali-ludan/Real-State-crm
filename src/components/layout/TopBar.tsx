'use client';
import { Bell, Settings, Search, Plus } from 'lucide-react';

export function TopBar() {
  return (
    <header style={{
      position: 'fixed', top: 0, left: 'var(--sidebar-width)', right: 0,
      height: 'var(--topbar-height)',
      background: '#fff',
      borderBottom: '1px solid var(--border)',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '0 1.5rem',
      zIndex: 90,
      boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
    }}>
      {/* Search */}
      <div className="search-bar">
        <Search size={14} color="var(--text-tertiary)" strokeWidth={1.5} />
        <input placeholder="Search anything..." />
      </div>

      {/* Right */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
        <button className="btn btn-primary btn-sm">
          <Plus size={13} strokeWidth={2.5} /> Add New
        </button>
        <button className="btn-icon" style={{ position: 'relative', color: 'var(--text-secondary)' }}>
          <Bell size={18} strokeWidth={1.5} />
          <span style={{ position: 'absolute', top: 4, right: 4, width: 8, height: 8, background: 'var(--danger)', borderRadius: '50%', border: '1.5px solid #fff' }} />
        </button>
        <button className="btn-icon" style={{ color: 'var(--text-secondary)' }}>
          <Settings size={18} strokeWidth={1.5} />
        </button>
        <div className="avatar avatar-sm" style={{ background: 'linear-gradient(135deg,#6c5ce7,#a29bfe)', color: '#fff', fontWeight: 700, fontSize: '0.65rem', cursor: 'pointer' }}>AH</div>
      </div>
    </header>
  );
}
