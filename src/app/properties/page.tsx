'use client';
import { useState } from 'react';
import { mockProperties } from '@/lib/data';
import { Search, Filter, Download, Plus, MapPin, Bed, Bath, Maximize } from 'lucide-react';

const STATUS_BADGE: Record<string, string> = { Available:'badge-green', Reserved:'badge-orange', Sold:'badge-gray' };

const PROP_IMGS = ['🏙️','🏢','🌊','🌴','🏗️','🌃','🏖️','🏛️'];

export default function PropertiesPage() {
  const [search, setSearch] = useState('');
  const [typeF, setTypeF] = useState('All Type');
  const [locF, setLocF] = useState('All Locations');
  const [statusF, setStatusF] = useState('All Status');

  const filtered = mockProperties.filter(p => {
    const ms = search==='' || p.name.toLowerCase().includes(search.toLowerCase()) || p.location.toLowerCase().includes(search.toLowerCase());
    const mst = statusF==='All Status' || p.status===statusF;
    return ms && mst;
  });

  return (
    <div className="animate-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Properties</h1>
          <p className="page-breadcrumb">Dashboard › <span>Properties</span></p>
        </div>
        <div style={{ display:'flex', gap:'0.5rem' }}>
          <button className="btn btn-ghost btn-sm"><Download size={13}/> Export</button>
          <button className="btn btn-primary btn-sm"><Plus size={13}/> Add Property</button>
        </div>
      </div>

      <div className="card" style={{ overflow:'hidden' }}>
        <div className="filter-bar">
          <div className="search-bar">
            <Search size={13} color="var(--text-tertiary)" strokeWidth={1.5}/>
            <input placeholder="Search properties..." value={search} onChange={e=>setSearch(e.target.value)}/>
          </div>
          {['All Type','Apartment','Villa','Penthouse','Studio'].map(t=>(
            <button key={t} onClick={()=>setTypeF(t)} className={`btn btn-sm ${typeF===t?'btn-primary':'btn-ghost'}`}>{t}</button>
          ))}
          <select className="form-select" style={{fontSize:'0.78rem'}} value={statusF} onChange={e=>setStatusF(e.target.value)}>
            {['All Status','Available','Reserved','Sold'].map(s=><option key={s}>{s}</option>)}
          </select>
          <button className="btn btn-ghost btn-sm"><Filter size={12}/> More Filters</button>
        </div>

        <div style={{overflowX:'auto'}}>
          <table className="data-table">
            <thead>
              <tr>
                <th><input type="checkbox"/></th>
                <th>Property</th><th>Type</th><th>Location</th>
                <th>Price</th><th>Status</th><th>Added On</th><th></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p,i)=>(
                <tr key={p.id}>
                  <td><input type="checkbox"/></td>
                  <td>
                    <div style={{display:'flex',alignItems:'center',gap:'0.75rem'}}>
                      <div style={{width:52,height:40,borderRadius:8,background:`linear-gradient(135deg,${['#ede9fe','#d1fae5','#dbeafe','#fef3c7','#fee2e2'][i%5]},#f8fafc)`,display:'flex',alignItems:'center',justifyContent:'center',fontSize:'1.4rem',flexShrink:0}}>
                        {PROP_IMGS[i%8]}
                      </div>
                      <div>
                        <div className="td-primary" style={{fontSize:'0.82rem'}}>{p.unit}</div>
                        <div style={{fontSize:'0.68rem',color:'var(--text-tertiary)'}}>{p.developer}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{fontSize:'0.78rem'}}>{p.type}</td>
                  <td>
                    <div style={{display:'flex',alignItems:'center',gap:3,fontSize:'0.78rem',color:'var(--text-secondary)'}}>
                      <MapPin size={11}/>{p.location}
                    </div>
                  </td>
                  <td style={{fontWeight:600,color:'var(--accent)',fontSize:'0.82rem'}}>
                    AED {(p.price/1000000).toFixed(2)}M
                    <div style={{fontSize:'0.65rem',color:'var(--text-tertiary)',fontWeight:400}}>{p.pricePerSqft.toLocaleString()}/sqft</div>
                  </td>
                  <td><span className={`badge ${STATUS_BADGE[p.status]}`}>{p.status}</span></td>
                  <td style={{fontSize:'0.75rem',color:'var(--text-tertiary)'}}>01 May 2024</td>
                  <td>
                    <div style={{display:'flex',gap:'0.3rem'}}>
                      <button className="btn btn-ghost btn-sm">View</button>
                      <button className="btn btn-ghost btn-sm">Edit</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'0.75rem 1rem',borderTop:'1px solid var(--border)',fontSize:'0.78rem',color:'var(--text-secondary)'}}>
          <span>Showing 1–{filtered.length} of {mockProperties.length} results</span>
          <div style={{display:'flex',gap:'0.25rem'}}>
            {[1,2,3].map(p=>(
              <button key={p} style={{width:28,height:28,borderRadius:6,fontSize:'0.75rem',fontWeight:p===1?600:400,background:p===1?'var(--accent)':'transparent',color:p===1?'#fff':'var(--text-secondary)',border:'1px solid',borderColor:p===1?'var(--accent)':'var(--border)'}}>{p}</button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
