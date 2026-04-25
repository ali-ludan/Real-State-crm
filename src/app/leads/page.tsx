'use client';
import { useState } from 'react';
import { mockLeads } from '@/lib/data';
import { Search, Filter, Plus, ChevronDown, Phone, Mail, ExternalLink } from 'lucide-react';

const STAGE_COLORS: Record<string, string> = {
  New: 'badge-neutral', Contacted: 'badge-cyan', Qualified: 'badge-purple',
  Viewing: 'badge-orange', Proposal: 'badge-gold', Negotiation: 'badge-red',
  Won: 'badge-green', Lost: 'badge-neutral',
};
const STATUS_COLORS: Record<string, string> = {
  Hot: 'badge-red', Warm: 'badge-orange', Cold: 'badge-neutral',
};

export default function LeadsPage() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [stageFilter, setStageFilter] = useState('All');
  const [selected, setSelected] = useState<string | null>(null);

  const filtered = mockLeads.filter(l => {
    const matchSearch = l.name.toLowerCase().includes(search.toLowerCase()) ||
      l.email.toLowerCase().includes(search.toLowerCase()) ||
      l.property.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'All' || l.status === statusFilter;
    const matchStage = stageFilter === 'All' || l.stage === stageFilter;
    return matchSearch && matchStatus && matchStage;
  });

  const selectedLead = mockLeads.find(l => l.id === selected);

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Leads</h1>
          <p className="page-subtitle">{mockLeads.length} total leads · {mockLeads.filter(l=>l.status==='Hot').length} hot</p>
        </div>
        <button className="btn btn-primary btn-sm"><Plus size={13} /> Add Lead</button>
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1.25rem', flexWrap: 'wrap' }}>
        <div className="search-bar">
          <Search size={14} color="var(--text-tertiary)" strokeWidth={1.5} />
          <input placeholder="Search leads…" value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        {(['All','Hot','Warm','Cold'] as const).map(s => (
          <button key={s} onClick={() => setStatusFilter(s)} className={`btn btn-sm ${statusFilter === s ? 'btn-primary' : 'btn-ghost'}`}>{s}</button>
        ))}
        <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
          <select className="form-select" style={{ paddingRight: '2rem', fontSize: '0.8rem' }} value={stageFilter} onChange={e => setStageFilter(e.target.value)}>
            {['All','New','Contacted','Qualified','Viewing','Proposal','Negotiation','Won','Lost'].map(s => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
          <ChevronDown size={12} style={{ position: 'absolute', right: 10, color: 'var(--text-tertiary)', pointerEvents: 'none' }} />
        </div>
        <button className="btn btn-ghost btn-sm"><Filter size={13} /> Filters</button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: selected ? '1fr 360px' : '1fr', gap: '1rem', transition: 'var(--transition-base)' }}>
        {/* Table */}
        <div className="glass-card" style={{ overflow: 'hidden' }}>
          <div style={{ overflowX: 'auto' }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Lead</th>
                  <th>Status</th>
                  <th>Stage</th>
                  <th>Property Interest</th>
                  <th>Budget</th>
                  <th>Agent</th>
                  <th>Date</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(lead => (
                  <tr key={lead.id} onClick={() => setSelected(lead.id === selected ? null : lead.id)}
                    style={{ cursor: 'pointer', background: selected === lead.id ? 'var(--accent-gold-dim)' : undefined }}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                        <div className="avatar" style={{ background: 'var(--bg-glass)', color: 'var(--accent-gold)', fontWeight: 600, fontSize: '0.65rem' }}>
                          {lead.name.split(' ').map(n => n[0]).join('').slice(0,2)}
                        </div>
                        <div>
                          <div className="td-primary" style={{ fontSize: '0.82rem' }}>{lead.name}</div>
                          <div style={{ fontSize: '0.68rem', color: 'var(--text-tertiary)' }}>{lead.nationality}</div>
                        </div>
                      </div>
                    </td>
                    <td><span className={`badge ${STATUS_COLORS[lead.status]}`}>{lead.status}</span></td>
                    <td><span className={`badge ${STAGE_COLORS[lead.stage]}`}>{lead.stage}</span></td>
                    <td style={{ fontSize: '0.78rem', maxWidth: 160 }} className="truncate">{lead.property}</td>
                    <td style={{ fontWeight: 400, color: 'var(--text-primary)', fontSize: '0.82rem', whiteSpace: 'nowrap' }}>
                      AED {(lead.budget / 1000000).toFixed(1)}M
                    </td>
                    <td style={{ fontSize: '0.78rem' }}>{lead.agent}</td>
                    <td style={{ fontSize: '0.72rem', color: 'var(--text-tertiary)' }}>{lead.date}</td>
                    <td>
                      <button className="btn btn-ghost btn-sm btn-icon"><ExternalLink size={13} /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {filtered.length === 0 && (
            <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-tertiary)', fontSize: '0.85rem' }}>
              No leads match your filters
            </div>
          )}
        </div>

        {/* Detail Panel */}
        {selectedLead && (
          <div className="glass-card animate-fade-in" style={{ padding: '1.5rem', height: 'fit-content' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.25rem' }}>
              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                <div className="avatar" style={{ width: 44, height: 44, fontSize: '0.85rem', background: 'var(--accent-gold-dim)', color: 'var(--accent-gold)', fontWeight: 700 }}>
                  {selectedLead.name.split(' ').map(n => n[0]).join('').slice(0,2)}
                </div>
                <div>
                  <div style={{ fontWeight: 400, fontSize: '0.95rem', color: 'var(--text-primary)' }}>{selectedLead.name}</div>
                  <span className={`badge ${STATUS_COLORS[selectedLead.status]}`} style={{ marginTop: 3 }}>{selectedLead.status}</span>
                </div>
              </div>
              <button onClick={() => setSelected(null)} style={{ color: 'var(--text-tertiary)', fontSize: '1.1rem', background: 'none', border: 'none', cursor: 'pointer', lineHeight: 1 }}>×</button>
            </div>

            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.25rem' }}>
              <button className="btn btn-primary btn-sm" style={{ flex: 1, justifyContent: 'center' }}><Phone size={12} /> Call</button>
              <button className="btn btn-cyan btn-sm" style={{ flex: 1, justifyContent: 'center' }}><Mail size={12} /> Email</button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0', borderRadius: 'var(--radius-sm)', overflow: 'hidden', border: '1px solid var(--border-subtle)' }}>
              {[
                { l: 'Phone', v: selectedLead.phone },
                { l: 'Email', v: selectedLead.email },
                { l: 'Source', v: selectedLead.source },
                { l: 'Stage', v: selectedLead.stage },
                { l: 'Property', v: selectedLead.property },
                { l: 'Budget', v: `AED ${(selectedLead.budget / 1000000).toFixed(2)}M` },
                { l: 'Agent', v: selectedLead.agent },
                { l: 'Date Added', v: selectedLead.date },
              ].map(({ l, v }) => (
                <div key={l} className="stat-row" style={{ padding: '0.6rem 0.85rem' }}>
                  <span className="stat-row-label">{l}</span>
                  <span className="stat-row-value truncate" style={{ fontSize: '0.78rem', textAlign: 'right', maxWidth: 160 }}>{v}</span>
                </div>
              ))}
            </div>

            {selectedLead.notes && (
              <div style={{ marginTop: '1rem', padding: '0.75rem', background: 'var(--bg-glass)', borderRadius: 'var(--radius-sm)', fontSize: '0.78rem', color: 'var(--text-secondary)', fontStyle: 'italic', lineHeight: 1.5 }}>
                💬 {selectedLead.notes}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
