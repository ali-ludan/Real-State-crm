'use client';
import { useState } from 'react';
import { mockDeals, PIPELINE_STAGES } from '@/lib/data';
import { Plus, Download, Filter, ChevronDown } from 'lucide-react';

const STAGE_COLOR: Record<string, string> = {
  New: '#6c5ce7', Viewing: '#74b9ff', Proposal: '#a29bfe',
  Negotiation: '#fdcb6e', Contract: '#00b894', Closed: '#10b981',
};
const STAGE_BG: Record<string, string> = {
  New: '#ede9fe', Viewing: '#dbeafe', Proposal: '#ede9fe',
  Negotiation: '#fef3c7', Contract: '#d1fae5', Closed: '#d1fae5',
};

export default function DealsPage() {
  const [deals] = useState(mockDeals);
  const [activeTab, setActiveTab] = useState('New'); // mobile tab
  const [isMobile, setIsMobile] = useState(false);

  // Detect mobile
  if (typeof window !== 'undefined') {
    const check = () => setIsMobile(window.innerWidth < 768);
    if (isMobile !== (window.innerWidth < 768)) setIsMobile(window.innerWidth < 768);
  }

  const getDeals = (stage: string) => deals.filter(d => d.stage === stage);
  const getTotal = (stage: string) => getDeals(stage).reduce((s, d) => s + d.value, 0);

  const DealCard = ({ deal }: { deal: typeof deals[0] }) => (
    <div className="card" style={{
      padding: '0.75rem',
      cursor: 'pointer',
      borderLeft: `3px solid ${STAGE_COLOR[deal.stage] || '#6c5ce7'}`,
      marginBottom: '0.5rem',
    }}>
      <div style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: 2, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
        {deal.property}
      </div>
      <div style={{ fontSize: '0.65rem', color: 'var(--text-tertiary)', marginBottom: '0.4rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
        {deal.client}
      </div>
      <div style={{ fontSize: '0.82rem', fontWeight: 700, color: STAGE_COLOR[deal.stage] || 'var(--accent)', marginBottom: '0.4rem' }}>
        AED {(deal.value / 1000000).toFixed(1)}M
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ fontSize: '0.62rem', color: 'var(--text-tertiary)' }}>{deal.daysInStage}d in stage</div>
        <div className="avatar" style={{ width: 22, height: 22, background: '#6c5ce7', color: '#fff', fontSize: '0.5rem', fontWeight: 700 }}>
          {deal.agent.split(' ').map((n: string) => n[0]).join('')}
        </div>
      </div>
      <div className="progress-bar" style={{ marginTop: '0.4rem' }}>
        <div className="progress-fill" style={{ width: `${deal.progress}%`, background: STAGE_COLOR[deal.stage] }} />
      </div>
    </div>
  );

  return (
    <div className="animate-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Deals</h1>
          <p className="page-breadcrumb">Dashboard › <span>Deals</span></p>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button className="btn btn-ghost btn-sm"><Download size={13} /> Export</button>
          <button className="btn btn-primary btn-sm"><Plus size={13} /> Add Deal</button>
        </div>
      </div>

      {/* Filter bar */}
      <div className="card mb-4" style={{ padding: '0.6rem 1rem', display: 'flex', gap: '0.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
        {['All Pipelines', 'All Agents', 'All Status'].map(f => (
          <select key={f} className="form-select" style={{ fontSize: '0.75rem' }}><option>{f}</option></select>
        ))}
        <button className="btn btn-ghost btn-sm"><Filter size={12} /> More Filters</button>

        {/* Stage summary chips */}
        <div style={{ marginLeft: 'auto', display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
          {PIPELINE_STAGES.map(stage => (
            <span key={stage} style={{
              fontSize: '0.65rem', fontWeight: 600,
              background: STAGE_BG[stage] || '#f1f5f9',
              color: STAGE_COLOR[stage] || '#64748b',
              padding: '2px 8px', borderRadius: 6,
            }}>
              {stage}: {getDeals(stage).length}
            </span>
          ))}
        </div>
      </div>

      {/* ── MOBILE: Stage tab picker + vertical list ── */}
      <div style={{ display: 'none' }} className="mobile-kanban">
        <div style={{ display: 'flex', gap: '0.35rem', overflowX: 'auto', paddingBottom: '0.5rem', marginBottom: '0.75rem' }}>
          {PIPELINE_STAGES.map(stage => (
            <button key={stage} onClick={() => setActiveTab(stage)} style={{
              padding: '0.4rem 0.85rem', borderRadius: 20, fontSize: '0.72rem', fontWeight: 600,
              whiteSpace: 'nowrap', flexShrink: 0, border: 'none', cursor: 'pointer',
              background: activeTab === stage ? STAGE_COLOR[stage] : STAGE_BG[stage],
              color: activeTab === stage ? '#fff' : STAGE_COLOR[stage],
            }}>
              {stage} ({getDeals(stage).length})
            </button>
          ))}
        </div>
        {getDeals(activeTab).map(deal => <DealCard key={deal.id} deal={deal} />)}
        {getDeals(activeTab).length === 0 && (
          <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-tertiary)', fontSize: '0.85rem' }}>
            No deals in this stage
          </div>
        )}
      </div>

      {/* ── DESKTOP: Horizontal Kanban ── */}
      <div className="desktop-kanban" style={{
        display: 'flex', gap: '0.65rem',
        overflowX: 'auto', paddingBottom: '1rem',
        minHeight: 'calc(100vh - 300px)',
        WebkitOverflowScrolling: 'touch' as const,
      }}>
        {PIPELINE_STAGES.map(stage => {
          const stageDeals = getDeals(stage);
          const total = getTotal(stage);
          return (
            <div key={stage} style={{ minWidth: 185, flex: '0 0 185px', display: 'flex', flexDirection: 'column' }}>
              {/* Column header */}
              <div style={{
                background: STAGE_BG[stage] || '#f1f5f9',
                borderRadius: 'var(--radius-sm)',
                padding: '0.55rem 0.75rem',
                marginBottom: '0.5rem',
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              }}>
                <div>
                  <div style={{ fontSize: '0.68rem', fontWeight: 700, color: STAGE_COLOR[stage] || '#6c5ce7', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                    {stage}
                  </div>
                  <div style={{ fontSize: '0.6rem', color: 'var(--text-tertiary)', marginTop: 1 }}>
                    {stageDeals.length} · AED {(total / 1000000).toFixed(1)}M
                  </div>
                </div>
                <div style={{
                  width: 20, height: 20, borderRadius: '50%',
                  background: STAGE_COLOR[stage], color: '#fff',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '0.6rem', fontWeight: 700,
                }}>
                  {stageDeals.length}
                </div>
              </div>

              {/* Cards */}
              <div style={{ flex: 1, overflowY: 'auto', maxHeight: 'calc(100vh - 360px)' }}>
                {stageDeals.map(deal => <DealCard key={deal.id} deal={deal} />)}
                {stageDeals.length === 0 && (
                  <div style={{ border: '2px dashed var(--border)', borderRadius: 'var(--radius-sm)', padding: '1.25rem 0.75rem', textAlign: 'center', color: 'var(--text-tertiary)', fontSize: '0.72rem' }}>
                    No deals
                  </div>
                )}
                <button style={{ width: '100%', padding: '0.3rem', fontSize: '0.68rem', color: STAGE_COLOR[stage], background: STAGE_BG[stage], border: 'none', borderRadius: 6, cursor: 'pointer', fontWeight: 500 }}>
                  + Add Deal
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Responsive style block */}
      <style jsx>{`
        @media(max-width:767px) {
          .mobile-kanban { display:block !important; }
          .desktop-kanban { display:none !important; }
        }
      `}</style>
    </div>
  );
}
