'use client';
import { mockRevenueData, mockLeadSources, mockAgents, formatAED } from '@/lib/data';
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend,
} from 'recharts';
import { Download, TrendingUp } from 'lucide-react';

const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: { value: number; name?: string }[]; label?: string }) => {
  if (active && payload?.length) {
    return (
      <div style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-medium)', borderRadius: 'var(--radius-sm)', padding: '0.6rem 0.9rem', fontSize: '0.78rem' }}>
        <div style={{ color: 'var(--text-tertiary)', marginBottom: 3 }}>{label}</div>
        {payload.map((p, i) => (
          <div key={i} style={{ color: 'var(--accent-gold)', fontWeight: 400 }}>
            {p.name ? `${p.name}: ` : ''}{typeof p.value === 'number' && p.value > 10000 ? formatAED(p.value) : p.value}
          </div>
        ))}
      </div>
    );
  }
  return null;
};

const conversionData = [
  { stage: 'Leads', count: 64 },
  { stage: 'Contacted', count: 48 },
  { stage: 'Qualified', count: 32 },
  { stage: 'Viewing', count: 20 },
  { stage: 'Proposal', count: 14 },
  { stage: 'Closed', count: 8 },
];

export default function ReportsPage() {
  const totalRevenue = mockRevenueData.reduce((s, d) => s + d.revenue, 0);
  const totalDeals = mockRevenueData.reduce((s, d) => s + d.deals, 0);

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Reports & Analytics</h1>
          <p className="page-subtitle">Nov 2025 – Apr 2026 · 6-month overview</p>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button className="btn btn-ghost btn-sm"><Download size={13} /> Export CSV</button>
          <button className="btn btn-primary btn-sm"><TrendingUp size={13} /> Generate Report</button>
        </div>
      </div>

      {/* Summary KPIs */}
      <div className="grid bento-4 mb-6" style={{ gap: '0.75rem' }}>
        {[
          { label: 'Total Revenue', value: formatAED(totalRevenue), sub: '6 months', color: 'var(--accent-gold)' },
          { label: 'Deals Closed', value: `${totalDeals}`, sub: '6 months', color: 'var(--accent-green)' },
          { label: 'Avg Deal Size', value: formatAED(totalRevenue / totalDeals), sub: 'Per closed deal', color: 'var(--accent-cyan)' },
          { label: 'Conversion Rate', value: '48%', sub: 'Lead → Closed', color: 'var(--accent-purple)' },
        ].map(({ label, value, sub, color }) => (
          <div key={label} className="glass-card" style={{ padding: '1.25rem 1.5rem' }}>
            <div style={{ fontSize: '0.6rem', fontWeight: 500, letterSpacing: '0.07em', textTransform: 'uppercase', color: 'var(--text-tertiary)', marginBottom: 6 }}>{label}</div>
            <div style={{ fontSize: '1.6rem', fontWeight: 200, letterSpacing: '-0.03em', color }}>{value}</div>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-tertiary)', marginTop: 4 }}>{sub}</div>
          </div>
        ))}
      </div>

      {/* Charts Row 1 */}
      <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
        <div className="glass-card" style={{ padding: '1.5rem' }}>
          <div className="heading-md mb-4">Revenue by Month (AED)</div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={mockRevenueData}>
              <defs>
                <linearGradient id="rGold" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--accent-gold)" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="var(--accent-gold)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" />
              <XAxis dataKey="month" tick={{ fill: 'var(--text-tertiary)', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: 'var(--text-tertiary)', fontSize: 10 }} axisLine={false} tickLine={false}
                tickFormatter={v => `${(v / 1000000).toFixed(0)}M`} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="revenue" name="Revenue" stroke="var(--accent-gold)" strokeWidth={1.5} fill="url(#rGold)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="glass-card" style={{ padding: '1.5rem' }}>
          <div className="heading-md mb-4">Lead Conversion Funnel</div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={conversionData} layout="vertical">
              <XAxis type="number" tick={{ fill: 'var(--text-tertiary)', fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis type="category" dataKey="stage" tick={{ fill: 'var(--text-tertiary)', fontSize: 11 }} axisLine={false} tickLine={false} width={70} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="count" name="Leads" fill="var(--accent-cyan)" radius={4} opacity={0.85} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
        <div className="glass-card" style={{ padding: '1.5rem' }}>
          <div className="heading-md mb-4">Deals per Month</div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={mockRevenueData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" />
              <XAxis dataKey="month" tick={{ fill: 'var(--text-tertiary)', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: 'var(--text-tertiary)', fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="deals" name="Deals" fill="var(--accent-purple)" radius={4} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="glass-card" style={{ padding: '1.5rem' }}>
          <div className="heading-md mb-4">Lead Source Distribution</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            <ResponsiveContainer width={180} height={180}>
              <PieChart>
                <Pie data={mockLeadSources} cx="50%" cy="50%" innerRadius={45} outerRadius={75} paddingAngle={3} dataKey="value">
                  {mockLeadSources.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {mockLeadSources.map(s => (
                <div key={s.name} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.78rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <div style={{ width: 8, height: 8, borderRadius: '50%', background: s.color }} />
                    <span style={{ color: 'var(--text-secondary)' }}>{s.name}</span>
                  </div>
                  <span style={{ color: 'var(--text-primary)', fontWeight: 400 }}>{s.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Agent Leaderboard */}
      <div className="glass-card" style={{ padding: '1.5rem' }}>
        <div className="heading-md mb-4">Agent Performance Leaderboard</div>
        <table className="data-table">
          <thead>
            <tr>
              <th>#</th><th>Agent</th><th>Role</th>
              <th>Deals</th><th>Revenue</th><th>Leads</th>
              <th>Conversion</th><th>Performance</th>
            </tr>
          </thead>
          <tbody>
            {[...mockAgents].sort((a, b) => b.revenue - a.revenue).map((agent, i) => (
              <tr key={agent.id}>
                <td style={{ color: i === 0 ? 'var(--accent-gold)' : 'var(--text-tertiary)', fontWeight: 600, width: 32 }}>
                  {i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : `#${i + 1}`}
                </td>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                    <div className="avatar" style={{ background: 'var(--accent-gold-dim)', color: 'var(--accent-gold)', fontWeight: 700, fontSize: '0.65rem' }}>{agent.avatar}</div>
                    <span className="td-primary">{agent.name}</span>
                  </div>
                </td>
                <td style={{ fontSize: '0.75rem' }}>{agent.role}</td>
                <td style={{ fontWeight: 400, color: 'var(--text-primary)' }}>{agent.deals}</td>
                <td style={{ fontWeight: 400, color: 'var(--accent-gold)' }}>{formatAED(agent.revenue)}</td>
                <td>{agent.leads}</td>
                <td>
                  <span className={`badge ${agent.conversion >= 45 ? 'badge-green' : agent.conversion >= 35 ? 'badge-gold' : 'badge-neutral'}`}>
                    {agent.conversion}%
                  </span>
                </td>
                <td style={{ width: 120 }}>
                  <div className="progress-bar">
                    <div className="progress-fill progress-gold" style={{ width: `${(agent.revenue / 10000000) * 100}%` }} />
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
