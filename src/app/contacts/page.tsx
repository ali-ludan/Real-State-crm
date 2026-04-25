'use client';
import { useState } from 'react';
import { mockContacts } from '@/lib/data';
import { Search, Phone, Mail, Tag, Plus } from 'lucide-react';

const TYPE_COLORS: Record<string, string> = {
  Buyer: 'badge-cyan', Investor: 'badge-gold', Seller: 'badge-purple',
};

const TIMELINE = [
  { icon: '📧', text: 'Email sent: Payment plan overview', time: '2 hours ago' },
  { icon: '📞', text: 'Call — discussed viewing slots', time: '1 day ago' },
  { icon: '🏠', text: 'Property viewing: Barari Palace BP-2405', time: '3 days ago' },
  { icon: '👤', text: 'Lead created from Website inquiry', time: '5 days ago' },
];

export default function ContactsPage() {
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<string | null>(null);
  const [typeFilter, setTypeFilter] = useState('All');

  const filtered = mockContacts.filter(c => {
    const matchSearch = c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase());
    const matchType = typeFilter === 'All' || c.type === typeFilter;
    return matchSearch && matchType;
  });

  const sel = mockContacts.find(c => c.id === selected);

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Contacts</h1>
          <p className="page-subtitle">{mockContacts.length} clients · {mockContacts.filter(c => c.type === 'Investor').length} investors</p>
        </div>
        <button className="btn btn-primary btn-sm"><Plus size={13} /> Add Contact</button>
      </div>

      <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1.25rem', flexWrap: 'wrap' }}>
        <div className="search-bar">
          <Search size={14} color="var(--text-tertiary)" strokeWidth={1.5} />
          <input placeholder="Search contacts…" value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        {(['All', 'Buyer', 'Investor', 'Seller'] as const).map(t => (
          <button key={t} onClick={() => setTypeFilter(t)} className={`btn btn-sm ${typeFilter === t ? 'btn-primary' : 'btn-ghost'}`}>{t}</button>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: sel ? '1fr 380px' : '1fr', gap: '1rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '0.75rem', alignContent: 'start' }}>
          {filtered.map(c => (
            <div key={c.id} className="glass-card" style={{ padding: '1.25rem', cursor: 'pointer', borderLeft: selected === c.id ? '2px solid var(--accent-gold)' : '2px solid transparent' }}
              onClick={() => setSelected(c.id === selected ? null : c.id)}>
              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', marginBottom: '0.85rem' }}>
                <div className="avatar" style={{ width: 40, height: 40, fontSize: '0.8rem', fontWeight: 700, background: 'var(--accent-gold-dim)', color: 'var(--accent-gold)' }}>
                  {c.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 400, fontSize: '0.88rem', color: 'var(--text-primary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{c.name}</div>
                  <span className={`badge ${TYPE_COLORS[c.type]}`} style={{ fontSize: '0.6rem', marginTop: 3 }}>{c.type}</span>
                </div>
              </div>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-tertiary)', marginBottom: 4 }}>{c.nationality}</div>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', marginBottom: '0.85rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{c.email}</div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '0.75rem', borderTop: '1px solid var(--border-subtle)' }}>
                <div>
                  <div style={{ fontSize: '0.65rem', color: 'var(--text-tertiary)' }}>Budget</div>
                  <div style={{ fontSize: '0.82rem', fontWeight: 400, color: 'var(--accent-gold)' }}>AED {(c.budget / 1000000).toFixed(1)}M</div>
                </div>
                <div style={{ display: 'flex', gap: '0.4rem' }}>
                  <button className="btn btn-ghost btn-sm btn-icon"><Phone size={12} /></button>
                  <button className="btn btn-ghost btn-sm btn-icon"><Mail size={12} /></button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {sel && (
          <div className="glass-card animate-fade-in" style={{ padding: '1.5rem', height: 'fit-content' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.25rem' }}>
              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                <div className="avatar" style={{ width: 48, height: 48, fontSize: '0.9rem', fontWeight: 700, background: 'var(--accent-gold-dim)', color: 'var(--accent-gold)' }}>
                  {sel.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                </div>
                <div>
                  <div style={{ fontWeight: 400, fontSize: '1rem', color: 'var(--text-primary)' }}>{sel.name}</div>
                  <span className={`badge ${TYPE_COLORS[sel.type]}`}>{sel.type}</span>
                </div>
              </div>
              <button onClick={() => setSelected(null)} style={{ color: 'var(--text-tertiary)', fontSize: '1.2rem' }}>×</button>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.25rem' }}>
              <button className="btn btn-primary btn-sm" style={{ flex: 1, justifyContent: 'center' }}><Phone size={12} /> Call</button>
              <button className="btn btn-cyan btn-sm" style={{ flex: 1, justifyContent: 'center' }}><Mail size={12} /> Email</button>
            </div>
            <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap', marginBottom: '1.25rem' }}>
              {sel.tags.map(tag => (
                <span key={tag} style={{ display: 'flex', alignItems: 'center', gap: 3, fontSize: '0.65rem', background: 'var(--bg-glass)', border: '1px solid var(--border-subtle)', color: 'var(--text-secondary)', padding: '2px 8px', borderRadius: 100 }}>
                  <Tag size={9} />{tag}
                </span>
              ))}
            </div>
            <div style={{ borderRadius: 'var(--radius-sm)', overflow: 'hidden', border: '1px solid var(--border-subtle)', marginBottom: '1.25rem' }}>
              {[
                { l: 'Email', v: sel.email }, { l: 'Phone', v: sel.phone },
                { l: 'Budget', v: `AED ${(sel.budget / 1000000).toFixed(1)}M` },
                { l: 'Agent', v: sel.agent }, { l: 'Active Deals', v: `${sel.deals}` },
                { l: 'Last Contact', v: sel.lastContact },
              ].map(({ l, v }) => (
                <div key={l} className="stat-row" style={{ padding: '0.6rem 0.85rem' }}>
                  <span className="stat-row-label">{l}</span>
                  <span className="stat-row-value" style={{ fontSize: '0.78rem' }}>{v}</span>
                </div>
              ))}
            </div>
            <div style={{ fontSize: '0.65rem', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-tertiary)', marginBottom: '0.75rem' }}>Activity Timeline</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {TIMELINE.map((item, i) => (
                <div key={i} style={{ display: 'flex', gap: '0.6rem', padding: '0.5rem', background: 'var(--bg-glass)', borderRadius: 'var(--radius-sm)' }}>
                  <span style={{ fontSize: '0.9rem' }}>{item.icon}</span>
                  <div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{item.text}</div>
                    <div style={{ fontSize: '0.65rem', color: 'var(--text-tertiary)', marginTop: 2 }}>{item.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
