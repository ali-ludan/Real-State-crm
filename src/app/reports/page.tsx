'use client';
import { useState } from 'react';
import { mockRevenueData, mockLeadSources, formatAED } from '@/lib/data';
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip,
  ResponsiveContainer, CartesianGrid, PieChart, Pie, Cell, Legend,
} from 'recharts';
import { Download, TrendingUp } from 'lucide-react';

const statusData = [
  { name:'New Lead', value:480, fill:'#6c5ce7' },
  { name:'Contacted', value:380, fill:'#a29bfe' },
  { name:'Qualified', value:210, fill:'#74b9ff' },
  { name:'Proposal Sent', value:140, fill:'#00b894' },
  { name:'Negotiation', value:95, fill:'#fdcb6e' },
  { name:'Closed Won', value:78, fill:'#e17055' },
];

const TT = ({ active, payload, label }: { active?:boolean; payload?:{value:number;name?:string}[]; label?:string }) => {
  if (active && payload?.length) return (
    <div style={{ background:'#fff', border:'1px solid var(--border)', borderRadius:8, padding:'0.5rem 0.75rem', fontSize:'0.78rem', boxShadow:'var(--shadow-md)' }}>
      <div style={{ color:'var(--text-tertiary)' }}>{label}</div>
      {payload.map((p,i)=>(
        <div key={i} style={{ color:'var(--accent)', fontWeight:600 }}>{p.name?`${p.name}: `:''}AED {p.value}M</div>
      ))}
    </div>
  );
  return null;
};

export default function ReportsPage() {
  const [range, setRange] = useState('Monthly');
  const total = mockRevenueData.reduce((s,d)=>s+d.revenue,0);
  const deals = mockRevenueData.reduce((s,d)=>s+d.deals,0);

  return (
    <div className="animate-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Reports</h1>
          <p className="page-breadcrumb">Dashboard › <span>Reports</span></p>
        </div>
        <div style={{ display:'flex', gap:'0.5rem', alignItems:'center' }}>
          <span style={{ fontSize:'0.8rem', color:'var(--text-secondary)' }}>📅 01 May 2024 – 31 May 2024</span>
          <button className="btn btn-primary btn-sm"><Download size={13}/> Sales Overview</button>
        </div>
      </div>

      {/* KPI */}
      <div className="grid grid-4 mb-4">
        {[
          { label:'Total Deals Value', value:'AED 45.6M', trend:'+24.8%', up:true },
          { label:'Total Deals', value:'320', trend:'+12.4%', up:true },
          { label:'Won Deals', value:'78', trend:'+15.3%', up:true },
          { label:'Avg Deal Time', value:'AED 584K', trend:'+10.2%', up:true },
        ].map(k=>(
          <div key={k.label} className="kpi-card">
            <div style={{ fontSize:'0.75rem', color:'var(--text-secondary)' }}>{k.label}</div>
            <div className="kpi-value" style={{ fontSize:'1.4rem' }}>{k.value}</div>
            <div className={`kpi-trend ${k.up?'up':'down'}`} style={{ fontSize:'0.7rem' }}>↑ {k.trend} vs last month</div>
          </div>
        ))}
      </div>

      {/* Revenue + Deals by Status */}
      <div className="grid mb-4" style={{ gridTemplateColumns:'repeat(auto-fit,minmax(300px,1fr))', gap:'1rem' }}>
        <div className="card p-5">
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'1rem' }}>
            <div className="section-title">Revenue Over Time</div>
            <div style={{ display:'flex', gap:'0.25rem' }}>
              {['Monthly','Weekly','Yearly'].map(r=>(
                <button key={r} onClick={()=>setRange(r)} style={{ padding:'0.25rem 0.65rem', fontSize:'0.7rem', borderRadius:6, fontWeight:r===range?600:400, background:r===range?'var(--accent)':'transparent', color:r===range?'#fff':'var(--text-secondary)', border:'1px solid', borderColor:r===range?'var(--accent)':'var(--border)' }}>{r}</button>
              ))}
            </div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={mockRevenueData}>
              <defs>
                <linearGradient id="rg" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6c5ce7" stopOpacity={0.18}/>
                  <stop offset="100%" stopColor="#6c5ce7" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false}/>
              <XAxis dataKey="month" tick={{ fill:'var(--text-tertiary)', fontSize:11 }} axisLine={false} tickLine={false}/>
              <YAxis tick={{ fill:'var(--text-tertiary)', fontSize:10 }} axisLine={false} tickLine={false} tickFormatter={v=>`${(v/1000000).toFixed(0)}M`}/>
              <Tooltip content={<TT />}/>
              <Area type="monotone" dataKey="revenue" stroke="#6c5ce7" strokeWidth={2} fill="url(#rg)"/>
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="card p-5">
          <div className="section-title mb-4">Deals by Status</div>
          <div style={{ display:'flex', gap:'1rem', alignItems:'center' }}>
            <ResponsiveContainer width={160} height={160}>
              <PieChart>
                <Pie data={statusData} cx="50%" cy="50%" innerRadius={42} outerRadius={70} paddingAngle={2} dataKey="value">
                  {statusData.map((e,i)=><Cell key={i} fill={e.fill}/>)}
                </Pie>
                <text x={80} y={76} textAnchor="middle" fontSize={13} fontWeight={700} fill="var(--text-primary)">1,323</text>
                <text x={80} y={90} textAnchor="middle" fontSize={9} fill="var(--text-tertiary)">Total</text>
              </PieChart>
            </ResponsiveContainer>
            <div style={{ flex:1, display:'flex', flexDirection:'column', gap:'0.4rem' }}>
              {statusData.map(s=>(
                <div key={s.name} style={{ display:'flex', alignItems:'center', justifyContent:'space-between', fontSize:'0.72rem' }}>
                  <div style={{ display:'flex', alignItems:'center', gap:'0.35rem' }}>
                    <div style={{ width:7, height:7, borderRadius:'50%', background:s.fill }}/>
                    <span style={{ color:'var(--text-secondary)' }}>{s.name}</span>
                  </div>
                  <span style={{ color:'var(--text-primary)', fontWeight:600 }}>{s.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Agent + Source bar charts */}
      <div className="grid mb-4" style={{ gridTemplateColumns:'repeat(auto-fit,minmax(280px,1fr))', gap:'1rem' }}>
        <div className="card p-5">
          <div className="section-title mb-4">Agent Performance</div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={[
              {name:'Mohammed Ali',value:34},{name:'Sara Khalid',value:28},
              {name:'Omar Farooq',value:26},{name:'Fatima Zahra',value:22},{name:'Bilal Ahmed',value:11},
            ]} layout="vertical">
              <XAxis type="number" tick={{ fill:'var(--text-tertiary)', fontSize:10 }} axisLine={false} tickLine={false}/>
              <YAxis type="category" dataKey="name" tick={{ fill:'var(--text-tertiary)', fontSize:10 }} axisLine={false} tickLine={false} width={90}/>
              <Tooltip/>
              <Bar dataKey="value" fill="#6c5ce7" radius={4}/>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card p-5">
          <div className="section-title mb-4">Deals by Month</div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={mockRevenueData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false}/>
              <XAxis dataKey="month" tick={{ fill:'var(--text-tertiary)', fontSize:11 }} axisLine={false} tickLine={false}/>
              <YAxis tick={{ fill:'var(--text-tertiary)', fontSize:10 }} axisLine={false} tickLine={false}/>
              <Tooltip/>
              <Bar dataKey="deals" fill="#00b894" radius={4}/>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
