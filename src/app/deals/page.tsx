'use client';
import { useState } from 'react';
import { mockDeals, formatAED, PIPELINE_STAGES } from '@/lib/data';
import { Plus, Download, Filter } from 'lucide-react';

const STAGE_COLOR: Record<string, string> = {
  New:'#6c5ce7', Viewing:'#74b9ff', Proposal:'#a29bfe',
  Negotiation:'#fdcb6e', Contract:'#00b894', Closed:'#10b981',
};
const STAGE_BG: Record<string, string> = {
  New:'#ede9fe', Viewing:'#dbeafe', Proposal:'#ede9fe',
  Negotiation:'#fef3c7', Contract:'#d1fae5', Closed:'#d1fae5',
};

export default function DealsPage() {
  const [deals] = useState(mockDeals);
  const getDeals = (stage: string) => deals.filter(d => d.stage === stage);
  const getTotal = (stage: string) => getDeals(stage).reduce((s,d)=>s+d.value,0);

  return (
    <div className="animate-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Deals</h1>
          <p className="page-breadcrumb">Dashboard › <span>Deals</span></p>
        </div>
        <div style={{ display:'flex', gap:'0.5rem' }}>
          <button className="btn btn-ghost btn-sm"><Download size={13}/> Export</button>
          <button className="btn btn-primary btn-sm"><Plus size={13}/> Add Deal</button>
        </div>
      </div>

      {/* Filter bar */}
      <div className="card mb-4" style={{ padding:'0.6rem 1rem', display:'flex', gap:'0.5rem', alignItems:'center', flexWrap:'wrap' }}>
        {['All Pipelines','All Agents','All Status'].map(f => (
          <select key={f} className="form-select" style={{ fontSize:'0.78rem' }}><option>{f}</option></select>
        ))}
        <button className="btn btn-ghost btn-sm"><Filter size={12}/> More Filters</button>
      </div>

      {/* Kanban Board */}
      <div style={{ display:'flex', gap:'0.75rem', overflowX:'auto', paddingBottom:'1rem', minHeight:'calc(100vh - 280px)' }}>
        {PIPELINE_STAGES.map(stage => {
          const stageDeals = getDeals(stage);
          const total = getTotal(stage);
          return (
            <div key={stage} style={{ minWidth:220, flex:'0 0 220px', display:'flex', flexDirection:'column' }}>
              {/* Column header */}
              <div style={{ background:STAGE_BG[stage]||'#f1f5f9', borderRadius:'var(--radius-sm)', padding:'0.65rem 0.85rem', marginBottom:'0.5rem', display:'flex', justifyContent:'space-between', alignItems:'center' }}>
                <div>
                  <div style={{ fontSize:'0.72rem', fontWeight:700, color:STAGE_COLOR[stage]||'#6c5ce7', textTransform:'uppercase', letterSpacing:'0.04em' }}>{stage}</div>
                  <div style={{ fontSize:'0.65rem', color:'var(--text-tertiary)', marginTop:1 }}>
                    {stageDeals.length} leads | AED {(total/1000000).toFixed(1)}M
                  </div>
                </div>
                <div style={{ width:22, height:22, borderRadius:'50%', background:STAGE_COLOR[stage], color:'#fff', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'0.65rem', fontWeight:700 }}>
                  {stageDeals.length}
                </div>
              </div>

              {/* Cards */}
              <div style={{ flex:1, overflowY:'auto', maxHeight:'calc(100vh - 340px)', display:'flex', flexDirection:'column', gap:'0.5rem' }}>
                {stageDeals.map(deal => (
                  <div key={deal.id} className="card" style={{ padding:'0.85rem', cursor:'pointer', borderLeft:`3px solid ${STAGE_COLOR[deal.stage]||'#6c5ce7'}` }}>
                    <div style={{ fontSize:'0.8rem', fontWeight:600, color:'var(--text-primary)', marginBottom:3 }}>{deal.property}</div>
                    <div style={{ fontSize:'0.68rem', color:'var(--text-tertiary)', marginBottom:'0.5rem' }}>{deal.client}</div>
                    <div style={{ fontSize:'0.88rem', fontWeight:700, color:STAGE_COLOR[deal.stage]||'var(--accent)', marginBottom:'0.5rem' }}>
                      AED {(deal.value/1000000).toFixed(1)}M
                    </div>
                    <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
                      <div style={{ fontSize:'0.65rem', color:'var(--text-tertiary)' }}>{deal.daysInStage}d in stage</div>
                      <div className="avatar avatar-sm" style={{ background:'#6c5ce7', color:'#fff', fontSize:'0.55rem', fontWeight:700 }}>
                        {deal.agent.split(' ').map((n:string)=>n[0]).join('')}
                      </div>
                    </div>
                    <div className="progress-bar" style={{ marginTop:'0.5rem' }}>
                      <div className="progress-fill" style={{ width:`${deal.progress}%`, background:STAGE_COLOR[deal.stage] }} />
                    </div>
                    <button style={{ width:'100%', marginTop:'0.5rem', padding:'0.3rem', fontSize:'0.7rem', color:'var(--accent)', background:'var(--accent-dim)', border:'none', borderRadius:6, cursor:'pointer', fontWeight:500 }}>
                      + Add Deal
                    </button>
                  </div>
                ))}
                {stageDeals.length === 0 && (
                  <div style={{ border:'2px dashed var(--border)', borderRadius:'var(--radius-sm)', padding:'1.5rem', textAlign:'center', color:'var(--text-tertiary)', fontSize:'0.75rem' }}>
                    No deals
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
