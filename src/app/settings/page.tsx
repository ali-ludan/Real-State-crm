'use client';
import { useState } from 'react';
import { mockAgents } from '@/lib/data';
import { Building2, Users, Bell, Zap, Shield, Globe } from 'lucide-react';

function SettingsSection({ title, icon: Icon, children }: { title: string; icon: React.ElementType; children: React.ReactNode }) {
  return (
    <div className="glass-card" style={{ padding: '1.5rem', marginBottom: '1rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1.25rem', paddingBottom: '1rem', borderBottom: '1px solid var(--border-subtle)' }}>
        <div style={{ width: 28, height: 28, borderRadius: 8, background: 'var(--accent-gold-dim)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Icon size={14} color="var(--accent-gold)" />
        </div>
        <span className="heading-md">{title}</span>
      </div>
      {children}
    </div>
  );
}

function Field({ label, type = 'text', defaultValue, hint }: { label: string; type?: string; defaultValue?: string; hint?: string }) {
  return (
    <div style={{ marginBottom: '1rem' }}>
      <label className="form-label">{label}</label>
      <input className="form-input" type={type} defaultValue={defaultValue} />
      {hint && <div style={{ fontSize: '0.65rem', color: 'var(--text-tertiary)', marginTop: 4 }}>{hint}</div>}
    </div>
  );
}

function Toggle({ label, desc, defaultOn = false }: { label: string; desc?: string; defaultOn?: boolean }) {
  const [on, setOn] = useState(defaultOn);
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem 0', borderBottom: '1px solid var(--border-subtle)' }}>
      <div>
        <div style={{ fontSize: '0.85rem', fontWeight: 400, color: 'var(--text-primary)' }}>{label}</div>
        {desc && <div style={{ fontSize: '0.7rem', color: 'var(--text-tertiary)', marginTop: 2 }}>{desc}</div>}
      </div>
      <button onClick={() => setOn(!on)} style={{
        width: 42, height: 24, borderRadius: 100, position: 'relative', border: 'none', cursor: 'pointer',
        background: on ? 'var(--accent-gold)' : 'var(--border-medium)', transition: 'var(--transition-fast)',
      }}>
        <div style={{
          position: 'absolute', top: 3, left: on ? 21 : 3, width: 18, height: 18, borderRadius: '50%',
          background: on ? '#0a0a0f' : 'var(--text-tertiary)', transition: 'var(--transition-fast)',
        }} />
      </button>
    </div>
  );
}

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('Agency');
  const tabs = ['Agency', 'Agents', 'Notifications', 'Integrations', 'Security'];

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Settings</h1>
          <p className="page-subtitle">Manage your CRM configuration and preferences</p>
        </div>
        <button className="btn btn-primary btn-sm">Save Changes</button>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '0.35rem', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '0' }}>
        {tabs.map(t => (
          <button key={t} onClick={() => setActiveTab(t)} style={{
            padding: '0.5rem 1.25rem', fontSize: '0.82rem', fontWeight: activeTab === t ? 500 : 300,
            color: activeTab === t ? 'var(--accent-gold)' : 'var(--text-secondary)',
            background: 'none', border: 'none', cursor: 'pointer',
            borderBottom: activeTab === t ? '2px solid var(--accent-gold)' : '2px solid transparent',
            marginBottom: -1, transition: 'var(--transition-fast)',
          }}>{t}</button>
        ))}
      </div>

      {activeTab === 'Agency' && (
        <SettingsSection title="Agency Profile" icon={Building2}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 2rem' }}>
            <Field label="Agency Name" defaultValue="Barari Real Estate" />
            <Field label="License Number" defaultValue="ORN-12345-2024" />
            <Field label="Primary Email" type="email" defaultValue="info@barari-re.ae" />
            <Field label="Phone Number" defaultValue="+971 4 123 4567" />
            <Field label="Website" type="url" defaultValue="https://barari-re.ae" />
            <Field label="RERA Registration" defaultValue="RERA-DXB-2024-001" />
          </div>
          <Field label="Office Address" defaultValue="Level 10, Emaar Square, Downtown Dubai, UAE" hint="Main office location displayed on proposals" />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 2rem' }}>
            <Field label="Default Currency" defaultValue="AED" />
            <Field label="Handover Deadline" type="date" defaultValue="2028-12-31" />
          </div>
        </SettingsSection>
      )}

      {activeTab === 'Agents' && (
        <SettingsSection title="Agent Management" icon={Users}>
          <table className="data-table">
            <thead>
              <tr><th>Agent</th><th>Role</th><th>Email</th><th>Deals</th><th>Status</th><th></th></tr>
            </thead>
            <tbody>
              {mockAgents.map(agent => (
                <tr key={agent.id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                      <div className="avatar" style={{ background: 'var(--accent-gold-dim)', color: 'var(--accent-gold)', fontWeight: 700, fontSize: '0.65rem' }}>{agent.avatar}</div>
                      <span className="td-primary">{agent.name}</span>
                    </div>
                  </td>
                  <td style={{ fontSize: '0.78rem' }}>{agent.role}</td>
                  <td style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>{agent.name.split(' ')[0].toLowerCase()}.{agent.name.split(' ')[1]?.toLowerCase() || ''}@barari-re.ae</td>
                  <td>{agent.deals}</td>
                  <td><span className="badge badge-green">Active</span></td>
                  <td><button className="btn btn-ghost btn-sm">Edit</button></td>
                </tr>
              ))}
            </tbody>
          </table>
          <button className="btn btn-ghost btn-sm" style={{ marginTop: '1rem' }}>+ Invite Agent</button>
        </SettingsSection>
      )}

      {activeTab === 'Notifications' && (
        <SettingsSection title="Notification Preferences" icon={Bell}>
          <Toggle label="New lead notification" desc="Get notified when a new lead is added" defaultOn={true} />
          <Toggle label="Deal stage change" desc="Alert when a deal moves to a new stage" defaultOn={true} />
          <Toggle label="Payment reminders" desc="Automatic reminders for upcoming payments" defaultOn={true} />
          <Toggle label="Email digests" desc="Daily summary email of pipeline activity" defaultOn={false} />
          <Toggle label="WhatsApp alerts" desc="Send key alerts to WhatsApp" defaultOn={false} />
          <Toggle label="Manager approval alerts" desc="Notify when support cap is exceeded" defaultOn={true} />
        </SettingsSection>
      )}

      {activeTab === 'Integrations' && (
        <SettingsSection title="Integrations & Connections" icon={Zap}>
          {[
            { name: 'Zoho Creator', desc: 'Sync deals and leads with Zoho Creator CRM', status: 'Connected', color: 'badge-green' },
            { name: 'Bayut / Property Finder', desc: 'Auto-import leads from portal listings', status: 'Not connected', color: 'badge-neutral' },
            { name: 'WhatsApp Business API', desc: 'Send automated messages to leads', status: 'Not connected', color: 'badge-neutral' },
            { name: 'AI Agent (Coming Soon)', desc: 'Automated email replies, lead scoring & deal processing', status: 'Beta', color: 'badge-purple' },
            { name: 'Gmail / Outlook', desc: 'Sync email threads with contacts', status: 'Connected', color: 'badge-green' },
            { name: 'DocuSign', desc: 'Send SPAs and contracts for e-signature', status: 'Not connected', color: 'badge-neutral' },
          ].map(({ name, desc, status, color }) => (
            <div key={name} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', background: 'var(--bg-glass)', borderRadius: 'var(--radius-sm)', marginBottom: '0.5rem' }}>
              <div>
                <div style={{ fontSize: '0.88rem', fontWeight: 400, color: 'var(--text-primary)', marginBottom: 3 }}>{name}</div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-tertiary)' }}>{desc}</div>
              </div>
              <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                <span className={`badge ${color}`}>{status}</span>
                <button className="btn btn-ghost btn-sm">{status === 'Connected' ? 'Manage' : 'Connect'}</button>
              </div>
            </div>
          ))}
        </SettingsSection>
      )}

      {activeTab === 'Security' && (
        <SettingsSection title="Security & Access" icon={Shield}>
          <Toggle label="Two-factor authentication" desc="Require 2FA for all agents" defaultOn={true} />
          <Toggle label="IP whitelist" desc="Restrict access to approved IP addresses only" defaultOn={false} />
          <Toggle label="Audit log" desc="Record all CRM actions for compliance" defaultOn={true} />
          <Toggle label="Auto-logout after 30 min" desc="Protect sessions from idle access" defaultOn={true} />
          <div style={{ marginTop: '1.25rem' }}>
            <Field label="Current Password" type="password" />
            <Field label="New Password" type="password" hint="Minimum 12 characters with uppercase, number, and symbol" />
          </div>
          <button className="btn btn-danger btn-sm" style={{ marginTop: '0.5rem' }}>Update Password</button>
        </SettingsSection>
      )}
    </div>
  );
}
