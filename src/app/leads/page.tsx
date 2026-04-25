'use client';
import { useState } from 'react';
import { mockLeads } from '@/lib/data';
import { Search, Filter, Download, Plus, Phone, Mail, RefreshCw } from 'lucide-react';

const STAGE_BADGE: Record<string, string> = {
  New:'badge-new', Contacted:'badge-contacted', Qualified:'badge-qualified',
  Viewing:'badge-blue', Proposal:'badge-proposal', Negotiation:'badge-negotiation',
  Won:'badge-closed', Lost:'badge-gray',
};
const STATUS_BADGE: Record<string, string> = {
  Hot:'badge-red', Warm:'badge-orange', Cold:'badge-gray',
};

export default function LeadsPage() {
  const [search, setSearch] = useState('');
  const [agentF, setAgentF] = useState('All Agents');
  const [statusF, setStatusF] = useState('All Status');
  const [selected, setSelected] = useState<string[]>([]);
  
  // API Integration State
  const [apiLeads, setApiLeads] = useState<any[]>([]);
  const [isSyncing, setIsSyncing] = useState(false);

  const handleSync = async () => {
    setIsSyncing(true);
    try {
      const [zohoRes, sfRes] = await Promise.all([
        fetch('/api/integrations/zoho').then(r => r.json()).catch(() => ({ data: [] })),
        fetch('/api/integrations/salesforce').then(r => r.json()).catch(() => ({ data: [] }))
      ]);
      
      const newLeads = [];
      if (zohoRes.success && zohoRes.data) {
        newLeads.push(...zohoRes.data.map((l: any) => ({
          id: l.id, name: l.name, email: l.email, source: l.source,
          agent: 'Unassigned', stage: 'New', status: 'Hot', date: new Date().toLocaleDateString('en-US', { day: '2-digit', month: 'short', year: 'numeric' })
        })));
      }
      if (sfRes.success && sfRes.data) {
        newLeads.push(...sfRes.data.map((l: any) => ({
          id: l.id, name: l.name, email: l.email, source: l.source,
          agent: 'Unassigned', stage: 'New', status: 'Warm', date: new Date().toLocaleDateString('en-US', { day: '2-digit', month: 'short', year: 'numeric' })
        })));
      }
      
      if (newLeads.length > 0) {
        setApiLeads(newLeads);
      } else {
        alert("No API credentials found. Please check Settings > Integrations to configure Zoho and Salesforce.");
      }
    } finally {
      setIsSyncing(false);
    }
  };

  const allLeads = [...mockLeads, ...apiLeads];

  const filtered = allLeads.filter(l => {
    const ms = search === '' || l.name.toLowerCase().includes(search.toLowerCase()) || l.email.toLowerCase().includes(search.toLowerCase());
    const ma = agentF === 'All Agents' || l.agent === agentF;
    const mst = statusF === 'All Status' || l.status === statusF;
    return ms && ma && mst;
  });

  const toggleSelect = (id: string) => setSelected(p => p.includes(id) ? p.filter(x => x !== id) : [...p, id]);

  return (
    <div className="animate-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Leads</h1>
          <p className="page-breadcrumb">Dashboard › <span>Leads</span></p>
        </div>
        <div style={{ display:'flex', gap:'0.5rem' }}>
          <button className="btn btn-ghost btn-sm" onClick={handleSync} disabled={isSyncing}>
            <RefreshCw size={13} className={isSyncing ? "animate-spin" : ""} /> 
            {isSyncing ? 'Syncing...' : 'Sync API Leads'}
          </button>
          <button className="btn btn-ghost btn-sm"><Download size={13}/> Export</button>
          <button className="btn btn-primary btn-sm"><Plus size={13}/> Add Lead</button>
        </div>
      </div>

      <div className="card" style={{ overflow:'hidden' }}>
        {/* Filter Bar */}
        <div className="filter-bar">
          <div className="search-bar">
            <Search size={13} color="var(--text-tertiary)" strokeWidth={1.5} />
            <input placeholder="Search leads..." value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          <select className="form-select" value={agentF} onChange={e => setAgentF(e.target.value)} style={{ fontSize:'0.78rem' }}>
            {['All Agents','Sarah Chen','James Wright','Aisha Al Mansoori','Ravi Kumar'].map(a => <option key={a}>{a}</option>)}
          </select>
          <select className="form-select" value={statusF} onChange={e => setStatusF(e.target.value)} style={{ fontSize:'0.78rem' }}>
            {['All Status','Hot','Warm','Cold'].map(s => <option key={s}>{s}</option>)}
          </select>
          <button className="btn btn-ghost btn-sm"><Filter size={12}/> More Filters</button>
          <div style={{ marginLeft:'auto', fontSize:'0.75rem', color:'var(--text-tertiary)' }}>
            Showing 1 to {filtered.length} of {allLeads.length} results
          </div>
        </div>

        {/* Table */}
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th><input type="checkbox" onChange={e => setSelected(e.target.checked ? filtered.map(l=>l.id) : [])} /></th>
                <th>Lead Name</th><th>Source</th><th>Agent</th>
                <th>Status</th><th>Last Contact</th><th>Created On</th><th></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(lead => (
                <tr key={lead.id}>
                  <td><input type="checkbox" checked={selected.includes(lead.id)} onChange={() => toggleSelect(lead.id)} /></td>
                  <td>
                    <div style={{ display:'flex', alignItems:'center', gap:'0.6rem' }}>
                      <div className="avatar avatar-sm" style={{ background:'linear-gradient(135deg,#6c5ce7,#a29bfe)', color:'#fff', fontWeight:700, fontSize:'0.6rem' }}>
                        {lead.name.split(' ').map((n: string)=>n[0]).join('').slice(0,2)}
                      </div>
                      <div>
                        <div className="td-primary" style={{ fontSize:'0.82rem' }}>{lead.name}</div>
                        <div style={{ fontSize:'0.68rem', color:'var(--text-tertiary)' }}>{lead.email}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ fontSize:'0.78rem' }}>{lead.source}</td>
                  <td>
                    <div style={{ display:'flex', alignItems:'center', gap:'0.5rem' }}>
                      <div className="avatar avatar-sm" style={{ background:'#6c5ce7', color:'#fff', fontSize:'0.55rem', fontWeight:700 }}>
                        {lead.agent.split(' ').map((n: string)=>n[0]).join('')}
                      </div>
                      <span style={{ fontSize:'0.78rem' }}>{lead.agent}</span>
                    </div>
                  </td>
                  <td><span className={`badge ${STAGE_BADGE[lead.stage] || 'badge-gray'}`}>{lead.stage}</span></td>
                  <td style={{ fontSize:'0.75rem', color:'var(--text-tertiary)' }}>{lead.date}</td>
                  <td style={{ fontSize:'0.75rem', color:'var(--text-tertiary)' }}>{lead.date}</td>
                  <td>
                    <div style={{ display:'flex', gap:'0.3rem' }}>
                      <button className="btn-icon btn btn-ghost btn-sm"><Phone size={12}/></button>
                      <button className="btn-icon btn btn-ghost btn-sm"><Mail size={12}/></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'0.75rem 1rem', borderTop:'1px solid var(--border)', fontSize:'0.78rem', color:'var(--text-secondary)' }}>
          <span>Showing 1–{filtered.length} of {allLeads.length} results</span>
          <div style={{ display:'flex', gap:'0.25rem' }}>
            {[1,2,3,'...',18].map((p,i) => (
              <button key={i} style={{ width:28, height:28, borderRadius:6, fontSize:'0.75rem', fontWeight:p===1?600:400, background:p===1?'var(--accent)':'transparent', color:p===1?'#fff':'var(--text-secondary)', border:'1px solid', borderColor:p===1?'var(--accent)':'var(--border)' }}>{p}</button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
