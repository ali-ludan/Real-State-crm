'use client';
import { Download, Plus, Phone, Mail, Star } from 'lucide-react';

const AGENTS = [
  { name:'Mohammed Ali', role:'Senior Property Consultant', avatar:'MA', color:'#6c5ce7', deals:34, revenue:'8.6M', conversion:'65%', phone:'+971 50 123 4567', email:'m.ali@dw.ae' },
  { name:'Sara Khalid', role:'Property Consultant', avatar:'SK', color:'#00b894', deals:28, revenue:'8.4M', conversion:'58%', phone:'+971 55 987 6543', email:'s.khalid@dw.ae' },
  { name:'Omar Farooq', role:'Property Consultant', avatar:'OF', color:'#e17055', deals:26, revenue:'5.7M', conversion:'71%', phone:'+971 54 345 6789', email:'o.farooq@dw.ae' },
  { name:'Fatima Zahra', role:'Property Consultant', avatar:'FZ', color:'#fdcb6e', deals:22, revenue:'4.9M', conversion:'68%', phone:'+971 50 456 7890', email:'f.zahra@dw.ae' },
  { name:'Bilal Ahmed', role:'Junior Property Consultant', avatar:'BA', color:'#74b9ff', deals:11, revenue:'4.1M', conversion:'72%', phone:'+971 55 234 5678', email:'b.ahmed@dw.ae' },
  { name:'Linda Thompson', role:'Property Consultant', avatar:'LT', color:'#a29bfe', deals:9, revenue:'3.6M', conversion:'78%', phone:'+971 54 567 8901', email:'l.thompson@dw.ae' },
];

export default function AgentsPage() {
  return (
    <div className="animate-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Agents</h1>
          <p className="page-breadcrumb">Dashboard › <span>Agents</span></p>
        </div>
        <div style={{ display:'flex', gap:'0.5rem' }}>
          <button className="btn btn-ghost btn-sm"><Download size={13}/> Export</button>
          <button className="btn btn-primary btn-sm"><Plus size={13}/> Add Agent</button>
        </div>
      </div>

      <div className="grid" style={{ gridTemplateColumns:'repeat(auto-fill,minmax(280px,1fr))', gap:'1rem' }}>
        {AGENTS.map(agent => (
          <div key={agent.name} className="card p-5">
            <div style={{ display:'flex', gap:'0.85rem', alignItems:'flex-start', marginBottom:'1rem' }}>
              <div className="avatar avatar-lg" style={{ background:`linear-gradient(135deg,${agent.color},${agent.color}99)`, color:'#fff', fontWeight:700, fontSize:'1rem', flexShrink:0 }}>
                {agent.avatar}
              </div>
              <div style={{ flex:1, minWidth:0 }}>
                <div style={{ fontWeight:600, fontSize:'0.92rem', color:'var(--text-primary)' }}>{agent.name}</div>
                <div style={{ fontSize:'0.72rem', color:'var(--text-secondary)', marginTop:2 }}>{agent.role}</div>
                <div style={{ display:'flex', gap:2, marginTop:4 }}>
                  {[1,2,3,4,5].map(s=><Star key={s} size={11} fill={s<=4?agent.color:'none'} color={agent.color} />)}
                </div>
              </div>
            </div>

            <div style={{ display:'flex', gap:'0.4rem', marginBottom:'1rem' }}>
              <div style={{ flex:1, textAlign:'center', padding:'0.5rem', background:'var(--bg-input)', borderRadius:8 }}>
                <div style={{ fontSize:'1rem', fontWeight:700, color:agent.color }}>{agent.deals}</div>
                <div style={{ fontSize:'0.65rem', color:'var(--text-tertiary)' }}>Deals</div>
              </div>
              <div style={{ flex:1, textAlign:'center', padding:'0.5rem', background:'var(--bg-input)', borderRadius:8 }}>
                <div style={{ fontSize:'1rem', fontWeight:700, color:agent.color }}>{agent.revenue}</div>
                <div style={{ fontSize:'0.65rem', color:'var(--text-tertiary)' }}>AED Value</div>
              </div>
              <div style={{ flex:1, textAlign:'center', padding:'0.5rem', background:'var(--bg-input)', borderRadius:8 }}>
                <div style={{ fontSize:'1rem', fontWeight:700, color:agent.color }}>{agent.conversion}</div>
                <div style={{ fontSize:'0.65rem', color:'var(--text-tertiary)' }}>Conversion</div>
              </div>
            </div>

            <div style={{ fontSize:'0.73rem', color:'var(--text-secondary)', display:'flex', flexDirection:'column', gap:'0.35rem', marginBottom:'1rem' }}>
              <div style={{ display:'flex', alignItems:'center', gap:'0.4rem' }}><Phone size={11} color={agent.color}/>{agent.phone}</div>
              <div style={{ display:'flex', alignItems:'center', gap:'0.4rem' }}><Mail size={11} color={agent.color}/>{agent.email}</div>
            </div>

            <div style={{ display:'flex', gap:'0.5rem' }}>
              <button className="btn btn-ghost btn-sm" style={{ flex:1, justifyContent:'center' }}><Phone size={12}/> Call</button>
              <button className="btn btn-primary btn-sm" style={{ flex:1, justifyContent:'center' }}><Mail size={12}/> Message</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
