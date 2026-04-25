'use client';
import { Zap, Plus, ToggleRight } from 'lucide-react';
import { useState } from 'react';

const AUTOMATIONS = [
  { name:'New Lead Welcome Email', trigger:'New Lead Created', action:'Send Email', status:true, runs:1248, lastRun:'2 min ago', color:'#6c5ce7' },
  { name:'Follow-up Reminder (3 days)', trigger:'No Contact after 3 days', action:'Create Task + SMS', status:true, runs:342, lastRun:'1 hr ago', color:'#00b894' },
  { name:'Deal Stage Change Notification', trigger:'Deal Stage Updated', action:'Notify Agent + Email', status:true, runs:890, lastRun:'15 min ago', color:'#74b9ff' },
  { name:'Monthly Payment Reminder', trigger:'Payment Due in 7 days', action:'Send Email + WhatsApp', status:false, runs:120, lastRun:'3 days ago', color:'#fdcb6e' },
  { name:'Lead Score Update', trigger:'Lead Views Property 3x', action:'Update Score + Alert Agent', status:true, runs:67, lastRun:'4 hrs ago', color:'#a29bfe' },
  { name:'SPA Document Request', trigger:'Deal moves to Contract', action:'Send DocuSign Request', status:false, runs:34, lastRun:'1 week ago', color:'#e17055' },
];

function Toggle({ on, onToggle }: { on: boolean; onToggle: () => void }) {
  return (
    <button onClick={onToggle} className={`toggle ${on ? 'on' : ''}`}>
      <div className="toggle-thumb" />
    </button>
  );
}

export default function AutomationPage() {
  const [autos, setAutos] = useState(AUTOMATIONS);
  const toggle = (i: number) => setAutos(prev => prev.map((a,idx) => idx===i ? {...a, status:!a.status} : a));

  return (
    <div className="animate-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Automation</h1>
          <p className="page-breadcrumb">Dashboard › <span>Automation</span></p>
        </div>
        <button className="btn btn-primary btn-sm"><Plus size={13}/> New Automation</button>
      </div>

      {/* Stats */}
      <div className="grid grid-4 mb-6">
        {[
          { label:'Active Automations', value:`${autos.filter(a=>a.status).length}`, color:'var(--accent)' },
          { label:'Total Runs This Month', value:'2,701', color:'var(--success)' },
          { label:'Time Saved', value:'142 hrs', color:'#74b9ff' },
          { label:'Emails Sent', value:'1,248', color:'#fdcb6e' },
        ].map(s=>(
          <div key={s.label} className="kpi-card">
            <div style={{ fontSize:'0.75rem', color:'var(--text-secondary)' }}>{s.label}</div>
            <div style={{ fontSize:'1.6rem', fontWeight:700, color:s.color, letterSpacing:'-0.02em', margin:'0.25rem 0' }}>{s.value}</div>
          </div>
        ))}
      </div>

      {/* Automation List */}
      <div className="card" style={{ overflow:'hidden' }}>
        <div style={{ padding:'1rem 1.25rem', borderBottom:'1px solid var(--border)', display:'flex', justifyContent:'space-between', alignItems:'center' }}>
          <div className="section-title">Automation Rules</div>
          <span style={{ fontSize:'0.75rem', color:'var(--text-tertiary)' }}>{autos.filter(a=>a.status).length} active of {autos.length} total</span>
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>Automation Name</th><th>Trigger</th><th>Action</th>
              <th>Runs</th><th>Last Run</th><th>Status</th><th></th>
            </tr>
          </thead>
          <tbody>
            {autos.map((a,i)=>(
              <tr key={a.name}>
                <td>
                  <div style={{ display:'flex', alignItems:'center', gap:'0.6rem' }}>
                    <div style={{ width:32, height:32, borderRadius:8, background:`${a.color}18`, display:'flex', alignItems:'center', justifyContent:'center' }}>
                      <Zap size={14} color={a.color}/>
                    </div>
                    <span className="td-primary" style={{ fontSize:'0.82rem' }}>{a.name}</span>
                  </div>
                </td>
                <td style={{ fontSize:'0.78rem' }}>
                  <span style={{ background:'var(--purple-dim)', color:'var(--accent)', padding:'2px 8px', borderRadius:4, fontSize:'0.7rem' }}>{a.trigger}</span>
                </td>
                <td style={{ fontSize:'0.78rem', color:'var(--text-secondary)' }}>{a.action}</td>
                <td style={{ fontWeight:600, color:'var(--text-primary)' }}>{a.runs.toLocaleString()}</td>
                <td style={{ fontSize:'0.75rem', color:'var(--text-tertiary)' }}>{a.lastRun}</td>
                <td>
                  <Toggle on={a.status} onToggle={()=>toggle(i)}/>
                </td>
                <td>
                  <div style={{ display:'flex', gap:'0.3rem' }}>
                    <button className="btn btn-ghost btn-sm">Edit</button>
                    <button className="btn btn-ghost btn-sm" style={{ color:'var(--danger)' }}>Delete</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
