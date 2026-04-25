'use client';
import { useState } from 'react';
import { mockTasks } from '@/lib/data';
import { CheckSquare, Square, Plus, Calendar, Clock, AlertCircle } from 'lucide-react';

const PRIORITY_COLOR: Record<string, string> = {
  High: 'badge-red', Medium: 'badge-gold', Low: 'badge-neutral',
};

const CALENDAR_DAYS = Array.from({ length: 30 }, (_, i) => i + 1);
const EVENTS: Record<number, string[]> = {
  25: ['📞 Call: Mohammed Al Rashid', '📄 SPA: Fatima Al Zaabi'],
  26: ['🔔 Follow-up: Barari BP-2405'],
  27: ['🏠 Viewing: Marina Heights'],
  28: ['💬 Meeting: Karim Mansour'],
  30: ['📋 Monthly report'],
};

export default function TasksPage() {
  const [tasks, setTasks] = useState(mockTasks);
  const [view, setView] = useState<'list' | 'calendar'>('list');

  const toggleDone = (id: string) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t));
  };

  const open = tasks.filter(t => !t.done);
  const done = tasks.filter(t => t.done);

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Tasks & Calendar</h1>
          <p className="page-subtitle">{open.length} open tasks · {done.length} completed</p>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <div style={{ display: 'flex', gap: '0.35rem', background: 'var(--bg-glass)', padding: '0.3rem', borderRadius: 100, border: '1px solid var(--border-subtle)' }}>
            <button onClick={() => setView('list')} style={{ padding: '0.35rem 1rem', borderRadius: 100, fontSize: '0.75rem', fontWeight: view === 'list' ? 500 : 300, background: view === 'list' ? 'var(--accent-gold)' : 'transparent', color: view === 'list' ? '#0a0a0f' : 'var(--text-secondary)', border: 'none', cursor: 'pointer' }}>
              List
            </button>
            <button onClick={() => setView('calendar')} style={{ padding: '0.35rem 1rem', borderRadius: 100, fontSize: '0.75rem', fontWeight: view === 'calendar' ? 500 : 300, background: view === 'calendar' ? 'var(--accent-gold)' : 'transparent', color: view === 'calendar' ? '#0a0a0f' : 'var(--text-secondary)', border: 'none', cursor: 'pointer' }}>
              Calendar
            </button>
          </div>
          <button className="btn btn-primary btn-sm"><Plus size={13} /> Add Task</button>
        </div>
      </div>

      {view === 'list' ? (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: '1rem' }}>
          <div>
            {/* Open Tasks */}
            <div className="glass-card" style={{ marginBottom: '1rem', overflow: 'hidden' }}>
              <div style={{ padding: '1rem 1.5rem', borderBottom: '1px solid var(--border-subtle)', display: 'flex', justifyContent: 'space-between' }}>
                <div className="heading-md">Open Tasks</div>
                <span className="badge badge-red">{open.length}</span>
              </div>
              <div style={{ padding: '0.5rem 0' }}>
                {open.map(task => (
                  <div key={task.id} style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start', padding: '0.85rem 1.5rem', borderBottom: '1px solid var(--border-subtle)', transition: 'var(--transition-fast)' }}>
                    <button onClick={() => toggleDone(task.id)} style={{ color: 'var(--text-tertiary)', marginTop: 1, flexShrink: 0 }}>
                      <Square size={16} strokeWidth={1.5} />
                    </button>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: '0.85rem', fontWeight: 400, color: 'var(--text-primary)', marginBottom: 4 }}>{task.title}</div>
                      <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
                        <span className={`badge ${PRIORITY_COLOR[task.priority]}`}>{task.priority}</span>
                        <span style={{ display: 'flex', alignItems: 'center', gap: 3, fontSize: '0.68rem', color: 'var(--text-tertiary)' }}>
                          <Clock size={10} /> Due: {task.due}
                        </span>
                        <span style={{ fontSize: '0.68rem', color: 'var(--text-tertiary)' }}>→ {task.assignee}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Completed */}
            <div className="glass-card" style={{ overflow: 'hidden' }}>
              <div style={{ padding: '1rem 1.5rem', borderBottom: '1px solid var(--border-subtle)', display: 'flex', justifyContent: 'space-between' }}>
                <div className="heading-md">Completed</div>
                <span className="badge badge-green">{done.length}</span>
              </div>
              <div style={{ padding: '0.5rem 0' }}>
                {done.map(task => (
                  <div key={task.id} style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', padding: '0.75rem 1.5rem', opacity: 0.5 }}>
                    <button onClick={() => toggleDone(task.id)} style={{ color: 'var(--accent-green)' }}>
                      <CheckSquare size={16} strokeWidth={1.5} />
                    </button>
                    <span style={{ fontSize: '0.82rem', fontWeight: 300, color: 'var(--text-secondary)', textDecoration: 'line-through' }}>{task.title}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar stats */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div className="glass-card" style={{ padding: '1.25rem' }}>
              <div className="heading-md mb-4">Priority Breakdown</div>
              {[
                { label: 'High Priority', count: open.filter(t => t.priority === 'High').length, color: 'var(--accent-red)' },
                { label: 'Medium Priority', count: open.filter(t => t.priority === 'Medium').length, color: 'var(--accent-gold)' },
                { label: 'Low Priority', count: open.filter(t => t.priority === 'Low').length, color: 'var(--text-tertiary)' },
              ].map(({ label, count, color }) => (
                <div key={label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.5rem 0', borderBottom: '1px solid var(--border-subtle)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <div style={{ width: 7, height: 7, borderRadius: '50%', background: color }} />
                    <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>{label}</span>
                  </div>
                  <span style={{ fontSize: '0.9rem', fontWeight: 300, color }}>{count}</span>
                </div>
              ))}
            </div>

            <div className="glass-card" style={{ padding: '1.25rem' }}>
              <div className="heading-md mb-4">Due Today</div>
              {open.filter(t => t.due === '2026-04-25').map(task => (
                <div key={task.id} style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start', padding: '0.5rem 0', borderBottom: '1px solid var(--border-subtle)' }}>
                  <AlertCircle size={13} color="var(--accent-orange)" style={{ marginTop: 2, flexShrink: 0 }} />
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>{task.title}</div>
                </div>
              ))}
              {open.filter(t => t.due === '2026-04-25').length === 0 && (
                <div style={{ fontSize: '0.78rem', color: 'var(--text-tertiary)' }}>All clear for today! ✅</div>
              )}
            </div>
          </div>
        </div>
      ) : (
        /* Calendar View */
        <div className="glass-card" style={{ padding: '1.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
            <div className="heading-md">April 2026</div>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button className="btn btn-ghost btn-sm">← Prev</button>
              <button className="btn btn-ghost btn-sm">Next →</button>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '1px', background: 'var(--border-subtle)' }}>
            {['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(d => (
              <div key={d} style={{ background: 'var(--bg-primary)', padding: '0.5rem', fontSize: '0.65rem', fontWeight: 500, letterSpacing: '0.07em', textTransform: 'uppercase', color: 'var(--text-tertiary)', textAlign: 'center' }}>{d}</div>
            ))}
            {Array.from({ length: 2 }).map((_, i) => (
              <div key={`empty-${i}`} style={{ background: 'var(--bg-primary)', padding: '0.75rem', minHeight: 80 }} />
            ))}
            {CALENDAR_DAYS.map(day => (
              <div key={day} style={{ background: day === 25 ? 'var(--accent-gold-dim)' : 'var(--bg-primary)', padding: '0.6rem', minHeight: 80, border: day === 25 ? '1px solid var(--border-gold)' : 'none', position: 'relative' }}>
                <div style={{ fontSize: '0.8rem', fontWeight: day === 25 ? 500 : 300, color: day === 25 ? 'var(--accent-gold)' : 'var(--text-secondary)', marginBottom: 4 }}>{day}</div>
                {EVENTS[day]?.map((event, i) => (
                  <div key={i} style={{ fontSize: '0.6rem', background: 'var(--bg-glass)', padding: '2px 5px', borderRadius: 4, color: 'var(--text-secondary)', marginBottom: 2, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{event}</div>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
