'use client';
import { Users, TrendingUp, DollarSign, Trophy, ArrowUpRight, ArrowDownRight, Eye, Plus } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, FunnelChart, Funnel, LabelList } from 'recharts';
import { mockLeads, mockDeals, mockActivities, mockRevenueData, mockLeadSources, mockAgents, formatAED } from '@/lib/data';

const revenueData = [
  { month:'Jan', value:28 },{ month:'Feb', value:35 },{ month:'Mar', value:29 },
  { month:'Apr', value:42 },{ month:'May', value:46 },{ month:'Jun', value:38 },
  { month:'Jul', value:52 },
];

const funnelData = [
  { name:'New Lead', value:480, fill:'#6c5ce7' },
  { name:'Contacted', value:380, fill:'#a29bfe' },
  { name:'Qualified', value:210, fill:'#74b9ff' },
  { name:'Proposal Sent', value:140, fill:'#55efc4' },
  { name:'Negotiation', value:95, fill:'#fdcb6e' },
  { name:'Closed Won', value:78, fill:'#00b894' },
];

const AGENTS = [
  { name:'Mohammed Ali', avatar:'MA', color:'#6c5ce7', value:'AED 8.6M', deals:24 },
  { name:'Sara Khalid', avatar:'SK', color:'#00b894', value:'AED 8.4M', deals:19 },
  { name:'Omar Farooq', avatar:'OF', color:'#e17055', value:'AED 5.7M', deals:16 },
  { name:'Fatima Zahra', avatar:'FZ', color:'#fdcb6e', value:'AED 4.9M', deals:13 },
  { name:'Bilal Ahmed', avatar:'BA', color:'#74b9ff', value:'AED 4.1M', deals:11 },
];

const sourceData = [
  { name:'Website', pct:30, count:430, color:'#6c5ce7' },
  { name:'Property Portal', pct:38, count:549, color:'#a29bfe' },
  { name:'Social Media', pct:15, count:210, color:'#74b9ff' },
  { name:'Referral', pct:10, count:123, color:'#00b894' },
  { name:'Others', pct:7, count:98, color:'#fdcb6e' },
];

const RECENT = [
  { icon:'🟢', text:'New lead from Bayut', time:'2 min ago' },
  { icon:'📞', text:'Follow up call with John Smith', time:'15 min ago' },
  { icon:'📁', text:'Deal closed – Palm Jumeirah Villa', time:'1 hour ago' },
  { icon:'🤝', text:'Meeting with client at Downtown', time:'3 hours ago' },
  { icon:'🏠', text:'New property added', time:'5 hours ago' },
];

function KpiCard({ label, value, sub, icon: Icon, iconBg, trend, trendUp }: { label:string; value:string; sub:string; icon:React.ElementType; iconBg:string; trend:string; trendUp:boolean }) {
  return (
    <div className="kpi-card">
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start' }}>
        <div style={{ fontSize:'0.8rem', color:'var(--text-secondary)', fontWeight:400 }}>{label}</div>
        <div className="icon-box" style={{ background:iconBg, borderRadius:10 }}>
          <Icon size={18} color={iconBg === 'var(--purple-dim)' ? 'var(--accent)' : iconBg === 'var(--success-dim)' ? 'var(--success)' : iconBg === 'var(--warning-dim)' ? '#b7791f' : '#2563eb'} strokeWidth={1.8} />
        </div>
      </div>
      <div className="kpi-value">{value}</div>
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
        <div className={`kpi-trend ${trendUp ? 'up' : 'down'}`}>
          {trendUp ? <ArrowUpRight size={13}/> : <ArrowDownRight size={13}/>} {trend} vs last month
        </div>
      </div>
      <div style={{ fontSize:'0.72rem', color:'var(--text-tertiary)', marginTop:3 }}>{sub}</div>
    </div>
  );
}

const TT = ({ active, payload, label }: { active?:boolean; payload?:{value:number}[]; label?:string }) => {
  if (active && payload?.length) return (
    <div style={{ background:'#fff', border:'1px solid var(--border)', borderRadius:8, padding:'0.5rem 0.75rem', fontSize:'0.78rem', boxShadow:'var(--shadow-md)' }}>
      <div style={{ color:'var(--text-tertiary)' }}>{label}</div>
      <div style={{ color:'var(--accent)', fontWeight:600 }}>AED {payload[0].value}M</div>
    </div>
  );
  return null;
};

export default function DashboardPage() {
  const today = new Date().toLocaleDateString('en-US',{ day:'2-digit', month:'short', year:'numeric' });
  return (
    <div className="animate-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Dashboard</h1>
          <p className="page-subtitle">Overview of your real estate business</p>
        </div>
        <div style={{ fontSize:'0.8rem', color:'var(--text-secondary)', display:'flex', alignItems:'center', gap:'0.4rem' }}>
          📅 01 May 2024 – 31 May 2024
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid grid-4 mb-6">
        <KpiCard label="Total Leads" value="1,248" sub="Active leads this month" icon={Users} iconBg="var(--purple-dim)" trend="18.6%" trendUp={true} />
        <KpiCard label="Total Deals" value="320" sub="Deals in pipeline" icon={TrendingUp} iconBg="var(--success-dim)" trend="12.4%" trendUp={true} />
        <KpiCard label="Deals Value" value="AED 45.6M" sub="Total pipeline value" icon={DollarSign} iconBg="var(--warning-dim)" trend="24.8%" trendUp={true} />
        <KpiCard label="Won Deals" value="78" sub="Closed this month" icon={Trophy} iconBg="var(--info-dim)" trend="15.3%" trendUp={true} />
      </div>

      {/* Charts Row */}
      <div className="grid mb-4" style={{ gridTemplateColumns:'repeat(auto-fit,minmax(320px,1fr))', gap:'1rem' }}>
        {/* Sales Pipeline Funnel */}
        <div className="card p-5">
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'1rem' }}>
            <div className="section-title">Sales Pipeline</div>
            <span style={{ fontSize:'0.75rem', color:'var(--accent)', fontWeight:600 }}>Total Conversion Rate: 12.5%</span>
          </div>
          <div style={{ display:'flex', gap:'1rem', alignItems:'flex-start' }}>
            {/* Manual funnel bars */}
            <div style={{ flex:1, display:'flex', flexDirection:'column', gap:'5px' }}>
              {funnelData.map((f,i) => (
                <div key={f.name} style={{ display:'flex', alignItems:'center', gap:'0.5rem' }}>
                  <div style={{ height:28, background:f.fill, borderRadius:4, opacity:0.9, transition:'width 0.5s', width:`${100 - i*12}%`, display:'flex', alignItems:'center', paddingLeft:'0.5rem' }}>
                    <span style={{ fontSize:'0.7rem', color:'#fff', fontWeight:600 }}>{f.value}</span>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ display:'flex', flexDirection:'column', gap:'8px', minWidth:110 }}>
              {funnelData.map(f => (
                <div key={f.name} style={{ display:'flex', alignItems:'center', gap:'0.4rem', fontSize:'0.72rem', color:'var(--text-secondary)', height:28, alignItems:'center' }}>
                  <div style={{ width:8, height:8, borderRadius:2, background:f.fill, flexShrink:0 }} />
                  {f.name}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Deals Value Over Time */}
        <div className="card p-5">
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'1rem' }}>
            <div className="section-title">Deals Value Over Time</div>
            <select className="form-select" style={{ fontSize:'0.72rem', padding:'0.25rem 0.6rem' }}>
              <option>Monthly</option><option>Weekly</option><option>Yearly</option>
            </select>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={revenueData}>
              <defs>
                <linearGradient id="aGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6c5ce7" stopOpacity={0.2} />
                  <stop offset="100%" stopColor="#6c5ce7" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
              <XAxis dataKey="month" tick={{ fill:'var(--text-tertiary)', fontSize:11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill:'var(--text-tertiary)', fontSize:10 }} axisLine={false} tickLine={false} tickFormatter={v=>`${v}M`} />
              <Tooltip content={<TT />} />
              <Area type="monotone" dataKey="value" stroke="#6c5ce7" strokeWidth={2} fill="url(#aGrad)" dot={{ fill:'#6c5ce7', r:3 }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid mb-4" style={{ gridTemplateColumns:'repeat(auto-fit,minmax(280px,1fr))', gap:'1rem' }}>
        {/* Top Performing Agents */}
        <div className="card p-5">
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'1rem' }}>
            <div className="section-title">Top Performing Agents</div>
            <a href="/agents" style={{ fontSize:'0.75rem', color:'var(--accent)', fontWeight:500 }}>View All</a>
          </div>
          <div style={{ display:'flex', flexDirection:'column', gap:'0.75rem' }}>
            {AGENTS.map(a => (
              <div key={a.name} style={{ display:'flex', alignItems:'center', gap:'0.65rem' }}>
                <div className="avatar avatar-sm" style={{ background:a.color, color:'#fff', fontSize:'0.6rem', fontWeight:700, flexShrink:0 }}>{a.avatar}</div>
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ fontSize:'0.8rem', fontWeight:500, color:'var(--text-primary)', whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>{a.name}</div>
                  <div style={{ marginTop:3 }}>
                    <div className="progress-bar">
                      <div className="progress-fill" style={{ width:`${(a.deals/24)*100}%`, background:a.color }} />
                    </div>
                  </div>
                </div>
                <div style={{ textAlign:'right', flexShrink:0 }}>
                  <div style={{ fontSize:'0.78rem', fontWeight:600, color:a.color }}>{a.value}</div>
                  <div style={{ fontSize:'0.65rem', color:'var(--text-tertiary)' }}>{a.deals} Deals</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Leads by Source */}
        <div className="card p-5">
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'1rem' }}>
            <div className="section-title">Leads by Source</div>
          </div>
          {/* Donut visual */}
          <div style={{ display:'flex', flexDirection:'column', alignItems:'center', marginBottom:'0.75rem' }}>
            <div style={{ position:'relative', width:100, height:100 }}>
              <svg width={100} height={100} viewBox="0 0 100 100">
                {(() => {
                  let offset = 0;
                  const circ = 2 * Math.PI * 32;
                  return sourceData.map(s => {
                    const dash = (s.pct / 100) * circ;
                    const el = (
                      <circle key={s.name} cx={50} cy={50} r={32}
                        fill="none" stroke={s.color} strokeWidth={14}
                        strokeDasharray={`${dash} ${circ - dash}`}
                        strokeDashoffset={-offset}
                        style={{ transform:'rotate(-90deg)', transformOrigin:'50% 50%' }} />
                    );
                    offset += dash;
                    return el;
                  });
                })()}
                <text x={50} y={46} textAnchor="middle" fontSize={14} fontWeight={700} fill="var(--text-primary)">1,248</text>
                <text x={50} y={60} textAnchor="middle" fontSize={8} fill="var(--text-tertiary)">Total</text>
              </svg>
            </div>
          </div>
          <div style={{ display:'flex', flexDirection:'column', gap:'0.5rem' }}>
            {sourceData.map(s => (
              <div key={s.name} style={{ display:'flex', alignItems:'center', justifyContent:'space-between', fontSize:'0.75rem' }}>
                <div style={{ display:'flex', alignItems:'center', gap:'0.4rem' }}>
                  <div style={{ width:8, height:8, borderRadius:'50%', background:s.color }} />
                  <span style={{ color:'var(--text-secondary)' }}>{s.name}</span>
                </div>
                <div style={{ display:'flex', gap:'0.5rem' }}>
                  <span style={{ color:'var(--text-tertiary)' }}>{s.pct}%</span>
                  <span style={{ color:'var(--text-primary)', fontWeight:500 }}>({s.count})</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activities */}
        <div className="card p-5">
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'1rem' }}>
            <div className="section-title">Recent Activities</div>
            <a href="/tasks" style={{ fontSize:'0.75rem', color:'var(--accent)', fontWeight:500 }}>View All</a>
          </div>
          <div style={{ display:'flex', flexDirection:'column', gap:'0.6rem' }}>
            {RECENT.map((r,i) => (
              <div key={i} style={{ display:'flex', gap:'0.6rem', alignItems:'flex-start', padding:'0.5rem', borderRadius:8, background:'var(--bg-input)' }}>
                <span style={{ fontSize:'1rem', flexShrink:0 }}>{r.icon}</span>
                <div>
                  <div style={{ fontSize:'0.78rem', color:'var(--text-secondary)' }}>{r.text}</div>
                  <div style={{ fontSize:'0.65rem', color:'var(--text-tertiary)', marginTop:2 }}>{r.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
