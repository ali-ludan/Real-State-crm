'use client';
import { useState, useEffect } from 'react';
import { Building2, Users, Bell, Zap, Shield, RefreshCw, CheckCircle2, XCircle } from 'lucide-react';

function SettingsSection({ title, icon: Icon, children }: { title: string; icon: React.ElementType; children: React.ReactNode }) {
  return (
    <div className="card" style={{ padding: '1.5rem', marginBottom: '1rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1.25rem', paddingBottom: '1rem', borderBottom: '1px solid var(--border)' }}>
        <div className="icon-box icon-box-purple">
          <Icon size={16} />
        </div>
        <span className="section-title">{title}</span>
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
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem 0', borderBottom: '1px solid var(--border)' }}>
      <div>
        <div style={{ fontSize: '0.85rem', fontWeight: 500, color: 'var(--text-primary)' }}>{label}</div>
        {desc && <div style={{ fontSize: '0.7rem', color: 'var(--text-tertiary)', marginTop: 2 }}>{desc}</div>}
      </div>
      <button onClick={() => setOn(!on)} className={`toggle ${on ? 'on' : ''}`}>
        <div className="toggle-thumb" />
      </button>
    </div>
  );
}

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('Integrations');
  const tabs = ['Agency', 'Notifications', 'Integrations', 'Security'];

  // Integration state
  const [zohoStatus, setZohoStatus] = useState<'loading' | 'connected' | 'disconnected'>('loading');
  const [sfStatus, setSfStatus] = useState<'loading' | 'connected' | 'disconnected'>('loading');

  useEffect(() => {
    // Check integration status
    fetch('/api/integrations/zoho').then(res => res.json()).then(data => setZohoStatus(data.status || 'disconnected')).catch(() => setZohoStatus('disconnected'));
    fetch('/api/integrations/salesforce').then(res => res.json()).then(data => setSfStatus(data.status || 'disconnected')).catch(() => setSfStatus('disconnected'));
  }, []);

  return (
    <div className="animate-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Settings</h1>
          <p className="page-breadcrumb">Dashboard › <span>Settings</span></p>
        </div>
        <button className="btn btn-primary btn-sm">Save Changes</button>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '0.35rem', marginBottom: '1.5rem', borderBottom: '1px solid var(--border)', paddingBottom: '0', overflowX: 'auto' }}>
        {tabs.map(t => (
          <button key={t} onClick={() => setActiveTab(t)} style={{
            padding: '0.5rem 1.25rem', fontSize: '0.82rem', fontWeight: activeTab === t ? 600 : 400,
            color: activeTab === t ? 'var(--accent)' : 'var(--text-secondary)',
            background: 'none', border: 'none', cursor: 'pointer',
            borderBottom: activeTab === t ? '2px solid var(--accent)' : '2px solid transparent',
            marginBottom: -1, transition: 'var(--transition)', whiteSpace: 'nowrap',
          }}>{t}</button>
        ))}
      </div>

      {activeTab === 'Agency' && (
        <SettingsSection title="Agency Profile" icon={Building2}>
          <div className="grid grid-2">
            <Field label="Agency Name" defaultValue="Digital World Real Estate" />
            <Field label="License Number" defaultValue="ORN-12345-2024" />
            <Field label="Primary Email" type="email" defaultValue="info@dw.ae" />
            <Field label="Phone Number" defaultValue="+971 4 123 4567" />
          </div>
          <Field label="Office Address" defaultValue="Level 10, Emaar Square, Downtown Dubai, UAE" hint="Main office location displayed on proposals" />
        </SettingsSection>
      )}

      {activeTab === 'Notifications' && (
        <SettingsSection title="Notification Preferences" icon={Bell}>
          <Toggle label="New lead notification" desc="Get notified when a new lead is added" defaultOn={true} />
          <Toggle label="Deal stage change" desc="Alert when a deal moves to a new stage" defaultOn={true} />
          <Toggle label="Payment reminders" desc="Automatic reminders for upcoming payments" defaultOn={true} />
        </SettingsSection>
      )}

      {activeTab === 'Integrations' && (
        <SettingsSection title="Integrations & Connections" icon={Zap}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            
            {/* Zoho Creator Integration */}
            <div style={{ padding: '1.25rem', background: 'var(--bg-input)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <div style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text-primary)' }}>Zoho CRM / Creator</div>
                    {zohoStatus === 'loading' && <RefreshCw size={14} className="animate-spin" color="var(--text-tertiary)" />}
                    {zohoStatus === 'connected' && <span className="badge badge-green"><CheckCircle2 size={12}/> Connected</span>}
                    {zohoStatus === 'disconnected' && <span className="badge badge-gray"><XCircle size={12}/> Not Connected</span>}
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: 4, maxWidth: 400 }}>
                    Sync business emails, CRM leads, and communications securely via Zoho OAuth2.
                  </div>
                </div>
                <button className="btn btn-primary btn-sm" disabled={zohoStatus === 'connected'}>
                  {zohoStatus === 'connected' ? 'Manage Settings' : 'Connect Zoho'}
                </button>
              </div>
              {zohoStatus === 'disconnected' && (
                <div style={{ marginTop: '1rem', padding: '0.75rem', background: 'var(--warning-dim)', borderRadius: 8, fontSize: '0.75rem', color: '#92400e', border: '1px solid #fde68a' }}>
                  <strong>Action Required:</strong> Please configure <code>ZOHO_CLIENT_ID</code> and <code>ZOHO_CLIENT_SECRET</code> in your <code>.env.local</code> file to enable connection.
                </div>
              )}
            </div>

            {/* Salesforce Integration */}
            <div style={{ padding: '1.25rem', background: 'var(--bg-input)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <div style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text-primary)' }}>Salesforce API</div>
                    {sfStatus === 'loading' && <RefreshCw size={14} className="animate-spin" color="var(--text-tertiary)" />}
                    {sfStatus === 'connected' && <span className="badge badge-green"><CheckCircle2 size={12}/> Connected</span>}
                    {sfStatus === 'disconnected' && <span className="badge badge-gray"><XCircle size={12}/> Not Connected</span>}
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: 4, maxWidth: 400 }}>
                    Track lead sources, sync pipeline data, and align Salesforce instances in real-time.
                  </div>
                </div>
                <button className="btn btn-primary btn-sm" disabled={sfStatus === 'connected'}>
                  {sfStatus === 'connected' ? 'Manage Settings' : 'Connect Salesforce'}
                </button>
              </div>
              {sfStatus === 'disconnected' && (
                <div style={{ marginTop: '1rem', padding: '0.75rem', background: 'var(--warning-dim)', borderRadius: 8, fontSize: '0.75rem', color: '#92400e', border: '1px solid #fde68a' }}>
                  <strong>Action Required:</strong> Please configure <code>SALESFORCE_CLIENT_ID</code> and <code>SALESFORCE_USERNAME</code> in your <code>.env.local</code> file to enable connection.
                </div>
              )}
            </div>

          </div>
        </SettingsSection>
      )}

      {activeTab === 'Security' && (
        <SettingsSection title="Security & Access" icon={Shield}>
          <Toggle label="Two-factor authentication" desc="Require 2FA for all agents" defaultOn={true} />
          <div style={{ marginTop: '1.25rem' }}>
            <Field label="Current Password" type="password" />
            <Field label="New Password" type="password" />
          </div>
          <button className="btn btn-ghost btn-sm" style={{ color: 'var(--danger)', borderColor: 'var(--danger-dim)' }}>Update Password</button>
        </SettingsSection>
      )}
    </div>
  );
}
