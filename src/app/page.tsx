'use client';
import {
  mockLeads, mockDeals, mockProperties, mockActivities,
  mockRevenueData, mockLeadSources, mockAgents, mockTasks, formatAED,
} from '@/lib/data';
import {
  AreaChart, Area, PieChart, Pie, Cell, BarChart, Bar,
  XAxis, YAxis, Tooltip, ResponsiveContainer,
} from 'recharts';
import { Users, TrendingUp, Building2, DollarSign, Target, ArrowUpRight, Clock, Mail } from 'lucide-react';

function KpiCard({ label, value, sub, icon: Icon, color, trend }: {
  label: string; value: string; sub: string; icon: React.ElementType; color: string; trend?: string;
}) {
  return (
    <div className="glass-card" style={{ padding: '1.25rem 1.5rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.85rem' }}>
        <div style={{ fontSize: '0.65rem', fontWeight: 500, letterSpacing: '0.07em', textTransform: 'uppercase', color: 'var(--text-tertiary)' }}>{label}</div>
        <div style={{ width: 32, height: 32, borderRadius: 'var(--radius-sm)', background: color + '18', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Icon size={15} color={color} strokeWidth={1.5} />
        </div>
      </div>
      <div style={{ fontSize: '1.75rem', fontWeight: 200, letterSpacing: '-0.03em', color: 'var(--text-primary)', lineHeight: 1.1 }}>{value}</div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '0.5rem' }}>
        <div style={{ fontSize: '0.72rem', color: 'var(--text-tertiary)' }}>{sub}</div>
        {trend && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 2, fontSize: '0.7rem', color: 'var(--accent-green)' }}>
            <ArrowUpRight size={11} />
            {trend}
          </div>
        )}
      </div>
    </div>
  );
}

const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: { value: number }[]; label?: string }) => {
  if (active && payload?.length) {
    return (
      <div style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-medium)', borderRadius: 'var(--radius-sm)', padding: '0.6rem 0.9rem', fontSize: '0.78rem' }}>
        <div style={{ color: 'var(--text-tertiary)', marginBottom: 3 }}>{label}</div>
        <div style={{ color: 'var(--accent-gold)', fontWeight: 400 }}>{formatAED(payload[0].value)}</div>
      </div>
    );
  }
  return null;
};

export default function DashboardPage() {
  const totalRevenue = mockDeals.reduce((s, d) => s + d.value, 0);
  const activeDeals = mockDeals.filter(d => !['Closed'].includes(d.stage)).length;
  const hotLeads = mockLeads.filter(l => l.status === 'Hot').length;
  const availableProps = mockProperties.filter(p => p.status === 'Available').length;
  const tasksDue = mockTasks.filter(t => !t.done).length;
  const newLeads = mockLeads.filter(l => l.stage === 'New').length;

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Dashboard</h1>
          <p className="page-subtitle">Good afternoon — here's your pipeline overview · Apr 25, 2026</p>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button className="btn btn-ghost btn-sm">Export</button>
          <button className="btn btn-primary btn-sm">+ Add Lead</button>
        </div>
      </div>

      {/* KPI Cards — Bento Grid */}
      <div className="grid bento-4 mb-6">
        <KpiCard label="Active Deals" value={`${activeDeals}`} sub="In pipeline" icon={TrendingUp} color="var(--accent-gold)" trend="+2 this week" />
        <KpiCard label="Total Pipeline" value={formatAED(totalRevenue)} sub={`${activeDeals} active deals`} icon={DollarSign} color="var(--accent-cyan)" trend="+18%" />
        <KpiCard label="Hot Leads" value={`${hotLeads}`} sub="Require immediate action" icon={Users} color="var(--accent-red)" trend="↑ 3 new" />
        <KpiCard label="Available Units" value={`${availableProps}`} sub="Ready to sell" icon={Building2} color="var(--accent-green)" />
        <KpiCard label="Conversion Rate" value="48%" sub="Lead → Deal" icon={Target} color="var(--accent-purple)" trend="+4%" />
        <KpiCard label="Avg Deal Size" value="AED 3.7M" sub="This month" icon={DollarSign} color="var(--accent-gold)" trend="+12%" />
        <KpiCard label="Tasks Due" value={`${tasksDue}`} sub="Open action items" icon={Clock} color="var(--accent-orange)" />
        <KpiCard label="New Inquiries" value={`${newLeads}`} sub="Uncontacted leads" icon={Mail} color="var(--accent-cyan)" />
      </div>

      {/* Charts Row */}
      <div className="grid" style={{ gridTemplateColumns: '1fr 320px', gap: '1rem', marginBottom: '1rem' }}>
        {/* Revenue Chart */}
        <div className="glass-card" style={{ padding: '1.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
            <div>
              <div className="heading-md">Revenue Trend</div>
              <div className="label-sm mt-1">Last 6 months · AED</div>
            </div>
            <div className="badge badge-green">↑ 18% MoM</div>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={mockRevenueData}>
              <defs>
                <linearGradient id="goldGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--accent-gold)" stopOpacity={0.25} />
                  <stop offset="100%" stopColor="var(--accent-gold)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="month" tick={{ fill: 'var(--text-tertiary)', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis hide />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="revenue" stroke="var(--accent-gold)" strokeWidth={1.5} fill="url(#goldGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Lead Sources */}
        <div className="glass-card" style={{ padding: '1.5rem' }}>
          <div className="heading-md mb-4">Lead Sources</div>
          <ResponsiveContainer width="100%" height={140}>
            <PieChart>
              <Pie data={mockLeadSources} cx="50%" cy="50%" innerRadius={40} outerRadius={65} paddingAngle={3} dataKey="value">
                {mockLeadSources.map((entry, index) => (
                  <Cell key={index} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(v) => [`${v}%`, '']} contentStyle={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-medium)', borderRadius: 8, fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', marginTop: '0.5rem' }}>
            {mockLeadSources.map((s) => (
              <div key={s.name} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.75rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <div style={{ width: 7, height: 7, borderRadius: '50%', background: s.color }} />
                  <span style={{ color: 'var(--text-secondary)' }}>{s.name}</span>
                </div>
                <span style={{ color: 'var(--text-primary)', fontWeight: 400 }}>{s.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Agent Performance + Activity Feed */}
      <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
        {/* Agent Bar Chart */}
        <div className="glass-card" style={{ padding: '1.5rem' }}>
          <div className="heading-md mb-4">Agent Performance</div>
          <ResponsiveContainer width="100%" height={160}>
            <BarChart data={mockAgents} layout="vertical" margin={{ left: 0, right: 16 }}>
              <XAxis type="number" hide />
              <YAxis type="category" dataKey="name" tick={{ fill: 'var(--text-tertiary)', fontSize: 11 }} axisLine={false} tickLine={false} width={90} />
              <Tooltip formatter={(v) => [`${v} deals`]} contentStyle={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-medium)', borderRadius: 8, fontSize: 12 }} />
              <Bar dataKey="deals" fill="var(--accent-gold)" radius={4} opacity={0.85} />
            </BarChart>
          </ResponsiveContainer>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '0.75rem', marginTop: '1rem' }}>
            {mockAgents.map(a => (
              <div key={a.id} style={{ textAlign: 'center' }}>
                <div className="avatar" style={{ margin: '0 auto 4px', background: 'var(--accent-gold-dim)', color: 'var(--accent-gold)', fontWeight: 600 }}>{a.avatar}</div>
                <div style={{ fontSize: '0.62rem', color: 'var(--text-tertiary)' }}>{a.name.split(' ')[0]}</div>
                <div style={{ fontSize: '0.7rem', color: 'var(--accent-gold)', fontWeight: 500 }}>{a.conversion}%</div>
              </div>
            ))}
          </div>
        </div>

        {/* Activity Feed */}
        <div className="glass-card" style={{ padding: '1.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
            <div className="heading-md">Activity Feed</div>
            <span className="badge badge-gold">Live</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
            {mockActivities.map((a) => (
              <div key={a.id} style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start', padding: '0.6rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-glass)' }}>
                <div style={{ fontSize: '1rem', flexShrink: 0 }}>{a.icon}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.4, fontWeight: 300 }}>{a.text}</div>
                  <div style={{ fontSize: '0.65rem', color: 'var(--text-tertiary)', marginTop: 2 }}>{a.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Deals Pipeline Summary */}
      <div className="glass-card" style={{ padding: '1.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
          <div className="heading-md">Active Pipeline</div>
          <a href="/deals" className="btn btn-ghost btn-sm">View Kanban →</a>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Deal</th>
                <th>Client</th>
                <th>Agent</th>
                <th>Stage</th>
                <th>Value</th>
                <th>Progress</th>
              </tr>
            </thead>
            <tbody>
              {mockDeals.slice(0, 6).map(deal => (
                <tr key={deal.id}>
                  <td className="td-primary" style={{ fontSize: '0.8rem' }}>{deal.unit}</td>
                  <td>{deal.client}</td>
                  <td style={{ fontSize: '0.75rem' }}>{deal.agent}</td>
                  <td>
                    <span className={`badge ${
                      deal.stage === 'Contract' ? 'badge-green' :
                      deal.stage === 'Negotiation' ? 'badge-gold' :
                      deal.stage === 'Proposal' ? 'badge-cyan' :
                      deal.stage === 'Viewing' ? 'badge-purple' : 'badge-neutral'
                    }`}>{deal.stage}</span>
                  </td>
                  <td className="td-amount">{formatAED(deal.value)}</td>
                  <td style={{ width: 120 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <div className="progress-bar" style={{ flex: 1 }}>
                        <div className="progress-fill progress-gold" style={{ width: `${deal.progress}%` }} />
                      </div>
                      <span style={{ fontSize: '0.65rem', color: 'var(--text-tertiary)', width: 28 }}>{deal.progress}%</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
