'use client';
import { useState } from 'react';
import { mockMessages } from '@/lib/data';
import { Mail, MessageSquare, Search, Reply, Forward, Trash2, Star } from 'lucide-react';

const TABS = ['Email', 'SMS', 'WhatsApp'];

export default function CommunicationsPage() {
  const [tab, setTab] = useState('Email');
  const [selected, setSelected] = useState<string | null>('M001');
  const [reply, setReply] = useState('');

  const selectedMsg = mockMessages.find(m => m.id === selected);

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Communications</h1>
          <p className="page-subtitle">Unified inbox · {mockMessages.filter(m => m.unread).length} unread messages</p>
        </div>
        <button className="btn btn-primary btn-sm"><Mail size={13} /> Compose</button>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '0.35rem', marginBottom: '1.25rem', background: 'var(--bg-glass)', padding: '0.3rem', borderRadius: 100, width: 'fit-content', border: '1px solid var(--border-subtle)' }}>
        {TABS.map(t => (
          <button key={t} onClick={() => setTab(t)} style={{
            padding: '0.4rem 1.2rem', borderRadius: 100, fontSize: '0.78rem', fontWeight: tab === t ? 500 : 300,
            background: tab === t ? 'var(--accent-gold)' : 'transparent',
            color: tab === t ? '#0a0a0f' : 'var(--text-secondary)',
            border: 'none', cursor: 'pointer', transition: 'var(--transition-fast)',
          }}>{t}</button>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '320px 1fr', gap: '1rem', height: 'calc(100vh - 240px)' }}>
        {/* Message List */}
        <div className="glass-card" style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
          <div style={{ padding: '0.75rem', borderBottom: '1px solid var(--border-subtle)' }}>
            <div className="search-bar" style={{ width: '100%' }}>
              <Search size={13} color="var(--text-tertiary)" strokeWidth={1.5} />
              <input placeholder="Search messages…" style={{ width: '100%' }} />
            </div>
          </div>
          <div style={{ overflowY: 'auto', flex: 1 }}>
            {mockMessages.map(msg => (
              <div key={msg.id} onClick={() => setSelected(msg.id)} style={{
                padding: '0.85rem 1rem', borderBottom: '1px solid var(--border-subtle)',
                cursor: 'pointer', background: selected === msg.id ? 'var(--accent-gold-dim)' : msg.unread ? 'var(--bg-glass)' : 'transparent',
                transition: 'var(--transition-fast)',
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 4 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    {msg.unread && <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--accent-cyan)', flexShrink: 0 }} />}
                    <span style={{ fontSize: '0.8rem', fontWeight: msg.unread ? 500 : 300, color: 'var(--text-primary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: 160 }}>{msg.from}</span>
                  </div>
                  <span style={{ fontSize: '0.65rem', color: 'var(--text-tertiary)', flexShrink: 0 }}>{msg.time}</span>
                </div>
                <div style={{ fontSize: '0.75rem', fontWeight: 400, color: 'var(--text-secondary)', marginBottom: 3, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{msg.subject}</div>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-tertiary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{msg.preview}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Message Detail */}
        <div className="glass-card" style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
          {selectedMsg ? (
            <>
              <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid var(--border-subtle)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                  <div>
                    <h2 style={{ fontSize: '1rem', fontWeight: 400, color: 'var(--text-primary)', letterSpacing: '-0.01em', marginBottom: 4 }}>{selectedMsg.subject}</h2>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>
                      From: <span style={{ color: 'var(--text-secondary)' }}>{selectedMsg.from}</span> · {selectedMsg.email}
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '0.4rem' }}>
                    <button className="btn btn-ghost btn-sm btn-icon"><Star size={13} /></button>
                    <button className="btn btn-ghost btn-sm btn-icon"><Trash2 size={13} /></button>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button className="btn btn-primary btn-sm"><Reply size={12} /> Reply</button>
                  <button className="btn btn-ghost btn-sm"><Forward size={12} /> Forward</button>
                </div>
              </div>

              <div style={{ flex: 1, padding: '1.5rem', overflowY: 'auto' }}>
                {/* Thread simulation */}
                <div style={{ background: 'var(--bg-glass)', borderRadius: 'var(--radius-sm)', padding: '1.25rem', marginBottom: '1rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                    <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center' }}>
                      <div className="avatar" style={{ background: 'var(--accent-cyan-dim)', color: 'var(--accent-cyan)', fontWeight: 700, fontSize: '0.65rem' }}>
                        {selectedMsg.from.split(' ').map(n => n[0]).join('').slice(0, 2)}
                      </div>
                      <div>
                        <div style={{ fontSize: '0.82rem', fontWeight: 400, color: 'var(--text-primary)' }}>{selectedMsg.from}</div>
                        <div style={{ fontSize: '0.65rem', color: 'var(--text-tertiary)' }}>{selectedMsg.email}</div>
                      </div>
                    </div>
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-tertiary)' }}>{selectedMsg.time}</span>
                  </div>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.6, fontWeight: 300 }}>{selectedMsg.preview}</p>
                </div>
                <div style={{ padding: '0.85rem 1.25rem', background: 'var(--bg-glass)', borderRadius: 'var(--radius-sm)', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.6, fontWeight: 300 }}>
                  Please review the attached payment plan document and let us know if you would like to proceed. Our team is available for a call at your convenience to discuss any adjustments to the terms.
                </div>
              </div>

              {/* Reply box */}
              <div style={{ padding: '1rem 1.5rem', borderTop: '1px solid var(--border-subtle)' }}>
                <textarea value={reply} onChange={e => setReply(e.target.value)}
                  placeholder="Type your reply…"
                  style={{ width: '100%', background: 'var(--bg-glass)', border: '1px solid var(--border-medium)', borderRadius: 'var(--radius-sm)', padding: '0.75rem', color: 'var(--text-primary)', fontSize: '0.82rem', fontWeight: 300, resize: 'none', outline: 'none', height: 80, fontFamily: 'inherit' }} />
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.5rem' }}>
                  <button className="btn btn-ghost btn-sm">📎 Attach</button>
                  <button className="btn btn-primary btn-sm"><Reply size={12} /> Send Reply</button>
                </div>
              </div>
            </>
          ) : (
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-tertiary)', fontSize: '0.85rem' }}>
              Select a message to read
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
