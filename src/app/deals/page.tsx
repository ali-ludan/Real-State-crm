'use client';
import { useState } from 'react';
import { mockDeals, formatAED, PIPELINE_STAGES } from '@/lib/data';
import { Plus, Clock } from 'lucide-react';

type Deal = typeof mockDeals[0];

const STAGE_COLORS: Record<string, string> = {
  New: 'var(--text-tertiary)',
  Viewing: 'var(--accent-purple)',
  Proposal: 'var(--accent-cyan)',
  Negotiation: 'var(--accent-gold)',
  Contract: 'var(--accent-green)',
  Closed: 'var(--accent-green)',
};

function DealCard({ deal }: { deal: Deal }) {
  return (
    <div className="glass-card" style={{
      padding: '1rem',
      marginBottom: '0.5rem',
      cursor: 'pointer',
      transition: 'var(--transition-fast)',
      borderLeft: `2px solid ${STAGE_COLORS[deal.stage]}`,
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.6rem' }}>
        <div style={{ fontSize: '0.75rem', fontWeight: 400, color: 'var(--text-primary)' }}>{deal.unit}</div>
        <span style={{ fontSize: '0.6rem', fontWeight: 500, letterSpacing: '0.05em', textTransform: 'uppercase', color: 'var(--text-tertiary)', background: 'var(--bg-glass)', padding: '2px 6px', borderRadius: 4 }}>
          {deal.property.split(' ')[0]}
        </span>
      </div>
      <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', marginBottom: '0.75rem' }}>{deal.client}</div>
      <div style={{ fontSize: '1rem', fontWeight: 300, letterSpacing: '-0.02em', color: deal.stage === 'Contract' ? 'var(--accent-green)' : 'var(--accent-gold)', marginBottom: '0.75rem' }}>
        {formatAED(deal.value)}
      </div>
      <div className="progress-bar" style={{ marginBottom: '0.5rem' }}>
        <div className="progress-fill progress-gold" style={{ width: `${deal.progress}%` }} />
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.65rem', color: 'var(--text-tertiary)' }}>
          <Clock size={10} />
          {deal.daysInStage}d in stage
        </div>
        <div className="avatar" style={{ width: 20, height: 20, fontSize: '0.55rem', fontWeight: 700, background: 'var(--accent-gold-dim)', color: 'var(--accent-gold)' }}>
          {deal.agent.split(' ').map(n => n[0]).join('')}
        </div>
      </div>
    </div>
  );
}

export default function DealsPage() {
  const [deals, setDeals] = useState(mockDeals);

  const getDealsForStage = (stage: string) => deals.filter(d => d.stage === stage);
  const getTotalForStage = (stage: string) => getDealsForStage(stage).reduce((s, d) => s + d.value, 0);

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Pipeline</h1>
          <p className="page-subtitle">{deals.length} active deals · AED {(deals.reduce((s,d)=>s+d.value,0)/1000000).toFixed(1)}M total value</p>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button className="btn btn-ghost btn-sm">Board View</button>
          <button className="btn btn-primary btn-sm"><Plus size={13} /> New Deal</button>
        </div>
      </div>

      {/* Pipeline Summary Bar */}
      <div className="glass-card" style={{ padding: '1rem 1.5rem', marginBottom: '1.25rem', display: 'flex', gap: '0', overflowX: 'auto' }}>
        {PIPELINE_STAGES.map((stage, i) => {
          const count = getDealsForStage(stage).length;
          const total = getTotalForStage(stage);
          return (
            <div key={stage} style={{ flex: 1, minWidth: 100, padding: '0 1rem', borderRight: i < PIPELINE_STAGES.length - 1 ? '1px solid var(--border-subtle)' : 'none', textAlign: 'center' }}>
              <div style={{ fontSize: '0.6rem', fontWeight: 500, letterSpacing: '0.07em', textTransform: 'uppercase', color: STAGE_COLORS[stage], marginBottom: 4 }}>{stage}</div>
              <div style={{ fontSize: '1.1rem', fontWeight: 200, color: 'var(--text-primary)' }}>{count}</div>
              <div style={{ fontSize: '0.65rem', color: 'var(--text-tertiary)' }}>{total > 0 ? `${(total/1000000).toFixed(1)}M` : '—'}</div>
            </div>
          );
        })}
      </div>

      {/* Kanban Board */}
      <div style={{ display: 'flex', gap: '0.75rem', overflowX: 'auto', paddingBottom: '1rem', minHeight: 'calc(100vh - 280px)' }}>
        {PIPELINE_STAGES.map(stage => {
          const stageDeals = getDealsForStage(stage);
          return (
            <div key={stage} style={{
              minWidth: 240,
              flex: '0 0 240px',
              display: 'flex',
              flexDirection: 'column',
            }}>
              {/* Column Header */}
              <div style={{
                padding: '0.75rem 1rem',
                marginBottom: '0.5rem',
                borderRadius: 'var(--radius-sm)',
                background: 'var(--bg-glass)',
                border: '1px solid var(--border-subtle)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <div style={{ width: 7, height: 7, borderRadius: '50%', background: STAGE_COLORS[stage] }} />
                  <span style={{ fontSize: '0.75rem', fontWeight: 500, color: 'var(--text-primary)', letterSpacing: '-0.01em' }}>{stage}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{ fontSize: '0.65rem', fontWeight: 600, background: 'var(--bg-glass)', color: 'var(--text-secondary)', padding: '1px 7px', borderRadius: 10 }}>{stageDeals.length}</span>
                  <button className="btn btn-ghost btn-sm btn-icon" style={{ padding: '2px', borderRadius: 4 }}><Plus size={11} /></button>
                </div>
              </div>

              {/* Cards */}
              <div style={{ flex: 1, overflowY: 'auto', maxHeight: 'calc(100vh - 320px)' }}>
                {stageDeals.map(deal => (
                  <DealCard key={deal.id} deal={deal} />
                ))}
                {stageDeals.length === 0 && (
                  <div style={{
                    border: '2px dashed var(--border-subtle)',
                    borderRadius: 'var(--radius-sm)',
                    padding: '2rem',
                    textAlign: 'center',
                    color: 'var(--text-tertiary)',
                    fontSize: '0.75rem',
                  }}>
                    No deals
                  </div>
                )}
              </div>

              {/* Stage total */}
              {stageDeals.length > 0 && (
                <div style={{ padding: '0.5rem 0.75rem', fontSize: '0.68rem', color: 'var(--text-tertiary)', textAlign: 'center', marginTop: '0.25rem' }}>
                  Total: <span style={{ color: STAGE_COLORS[stage], fontWeight: 500 }}>AED {(getTotalForStage(stage)/1000000).toFixed(1)}M</span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
