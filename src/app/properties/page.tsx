'use client';
import { useState } from 'react';
import { mockProperties } from '@/lib/data';
import { Search, Grid3X3, List, Filter, Bed, Bath, Maximize, MapPin } from 'lucide-react';

const STATUS_STYLE: Record<string, string> = {
  Available: 'badge-green',
  Reserved: 'badge-gold',
  Sold: 'badge-neutral',
};

export default function PropertiesPage() {
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [typeFilter, setTypeFilter] = useState('All');

  const filtered = mockProperties.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.location.toLowerCase().includes(search.toLowerCase()) ||
      p.unit.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'All' || p.status === statusFilter;
    const matchType = typeFilter === 'All' || p.type.includes(typeFilter);
    return matchSearch && matchStatus && matchType;
  });

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Properties</h1>
          <p className="page-subtitle">{mockProperties.length} units · {mockProperties.filter(p=>p.status==='Available').length} available</p>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button onClick={() => setView('grid')} className={`btn btn-sm ${view==='grid' ? 'btn-primary' : 'btn-ghost'}`}><Grid3X3 size={13} /></button>
          <button onClick={() => setView('list')} className={`btn btn-sm ${view==='list' ? 'btn-primary' : 'btn-ghost'}`}><List size={13} /></button>
          <button className="btn btn-ghost btn-sm"><Filter size={13} /> Filter</button>
        </div>
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1.25rem', flexWrap: 'wrap', alignItems: 'center' }}>
        <div className="search-bar">
          <Search size={14} color="var(--text-tertiary)" strokeWidth={1.5} />
          <input placeholder="Search properties…" value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        {(['All','Available','Reserved','Sold'] as const).map(s => (
          <button key={s} onClick={() => setStatusFilter(s)} className={`btn btn-sm ${statusFilter === s ? 'btn-primary' : 'btn-ghost'}`}>{s}</button>
        ))}
        <select className="form-select" style={{ fontSize: '0.8rem' }} value={typeFilter} onChange={e => setTypeFilter(e.target.value)}>
          {['All','Studio','1BR','2BR','3BR','4BR','5BR','Villa','Penthouse'].map(t => <option key={t} value={t}>{t}</option>)}
        </select>
      </div>

      {view === 'grid' ? (
        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1rem' }}>
          {filtered.map(prop => (
            <div key={prop.id} className="glass-card" style={{ overflow: 'hidden', cursor: 'pointer' }}>
              {/* Property image placeholder */}
              <div style={{
                height: 160,
                background: `linear-gradient(135deg, ${
                  prop.status === 'Available' ? 'rgba(48,209,88,0.06)' :
                  prop.status === 'Reserved' ? 'rgba(178,153,122,0.08)' : 'rgba(99,99,102,0.08)'
                }, var(--bg-glass))`,
                display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                fontSize: '2.5rem',
                borderBottom: '1px solid var(--border-subtle)',
                position: 'relative',
              }}>
                🏢
                <div style={{ position: 'absolute', top: 10, right: 10 }}>
                  <span className={`badge ${STATUS_STYLE[prop.status]}`}>{prop.status}</span>
                </div>
                <div style={{ position: 'absolute', bottom: 10, left: 10, fontSize: '0.7rem', fontWeight: 600, background: 'rgba(0,0,0,0.5)', color: '#fff', padding: '3px 8px', borderRadius: 6 }}>
                  Floor {prop.floor}
                </div>
              </div>

              <div style={{ padding: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                  <div>
                    <div style={{ fontWeight: 400, fontSize: '0.88rem', color: 'var(--text-primary)' }}>{prop.unit}</div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-tertiary)', marginTop: 2 }}>{prop.type}</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontWeight: 300, fontSize: '0.95rem', color: 'var(--accent-gold)', letterSpacing: '-0.02em' }}>AED {(prop.price/1000000).toFixed(2)}M</div>
                    <div style={{ fontSize: '0.65rem', color: 'var(--text-tertiary)' }}>{prop.pricePerSqft.toLocaleString()} / sqft</div>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: 'var(--text-tertiary)', fontSize: '0.7rem', marginBottom: '0.75rem' }}>
                  <MapPin size={10} /> {prop.location}
                </div>

                <div style={{ display: 'flex', gap: '0.75rem', color: 'var(--text-secondary)', fontSize: '0.72rem', marginBottom: '0.75rem' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 3 }}><Bed size={11} /> {prop.bedrooms}</span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 3 }}><Bath size={11} /> {prop.bathrooms}</span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 3 }}><Maximize size={11} /> {prop.sqft.toLocaleString()} sqft</span>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '0.75rem', borderTop: '1px solid var(--border-subtle)' }}>
                  <span style={{ fontSize: '0.65rem', color: 'var(--text-tertiary)' }}>Handover: <span style={{ color: 'var(--text-secondary)' }}>{prop.handover}</span></span>
                  <button className="btn btn-ghost btn-sm">View</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="glass-card" style={{ overflow: 'hidden' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Unit</th>
                <th>Type</th>
                <th>Location</th>
                <th>Price</th>
                <th>Sqft</th>
                <th>Price/Sqft</th>
                <th>Beds</th>
                <th>Handover</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(prop => (
                <tr key={prop.id} style={{ cursor: 'pointer' }}>
                  <td className="td-primary">{prop.unit}</td>
                  <td style={{ fontSize: '0.78rem' }}>{prop.type}</td>
                  <td style={{ fontSize: '0.75rem' }}><div style={{ display: 'flex', alignItems: 'center', gap: 4 }}><MapPin size={10} />{prop.location}</div></td>
                  <td style={{ fontWeight: 400, color: 'var(--accent-gold)' }}>AED {(prop.price/1000000).toFixed(2)}M</td>
                  <td>{prop.sqft.toLocaleString()}</td>
                  <td>{prop.pricePerSqft.toLocaleString()}</td>
                  <td>{prop.bedrooms || 'Studio'}</td>
                  <td style={{ fontSize: '0.75rem' }}>{prop.handover}</td>
                  <td><span className={`badge ${STATUS_STYLE[prop.status]}`}>{prop.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
