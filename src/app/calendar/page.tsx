'use client';
import { useState } from 'react';
import { Plus, ChevronLeft, ChevronRight } from 'lucide-react';

const DAYS = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
const EVENTS: Record<number, { text: string; color: string }[]> = {
  1: [{ text:'Team Meeting', color:'#6c5ce7' }],
  5: [{ text:'Property Viewing – Palm Villa', color:'#00b894' }],
  8: [{ text:'Client Call – Mohammed Ali', color:'#74b9ff' }],
  12: [{ text:'SPA Signing – Fatima Al Zaabi', color:'#e17055' }],
  15: [{ text:'Site Visit – Marina Heights', color:'#00b894' }, { text:'Lead Follow-up', color:'#fdcb6e' }],
  20: [{ text:'Deal Review Meeting', color:'#6c5ce7' }],
  25: [{ text:'New Lead: Karim Mansour', color:'#a29bfe' }, { text:'Monthly Report Due', color:'#e17055' }],
  28: [{ text:'Property Handover', color:'#00b894' }],
};

const UPCOMING = [
  { time:'09:00 AM', text:'Team standup meeting', color:'#6c5ce7' },
  { time:'11:30 AM', text:'Property viewing – Palm Jumeirah', color:'#00b894' },
  { time:'02:00 PM', text:'Client call – Alexei Volkov', color:'#74b9ff' },
  { time:'04:30 PM', text:'SPA document review', color:'#e17055' },
];

export default function CalendarPage() {
  const [today] = useState(25);

  return (
    <div className="animate-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Calendar</h1>
          <p className="page-breadcrumb">Dashboard › <span>Calendar</span></p>
        </div>
        <div style={{ display:'flex', gap:'0.5rem' }}>
          <div style={{ display:'flex', gap:'0.25rem', background:'var(--bg-input)', borderRadius:8, padding:3, border:'1px solid var(--border)' }}>
            {['Month','Week','Day'].map(v=>(
              <button key={v} style={{ padding:'0.3rem 0.75rem', borderRadius:6, fontSize:'0.75rem', background:v==='Month'?'var(--accent)':'transparent', color:v==='Month'?'#fff':'var(--text-secondary)', fontWeight:v==='Month'?600:400, border:'none', cursor:'pointer' }}>{v}</button>
            ))}
          </div>
          <button className="btn btn-primary btn-sm"><Plus size={13}/> Add Event</button>
        </div>
      </div>

      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(300px,1fr))', gap:'1rem' }}>
        {/* Main Calendar */}
        <div className="card" style={{ overflow:'hidden' }}>
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'1rem 1.25rem', borderBottom:'1px solid var(--border)' }}>
            <div style={{ fontWeight:600, fontSize:'1rem', color:'var(--text-primary)' }}>May 2024</div>
            <div style={{ display:'flex', gap:'0.25rem' }}>
              <button className="btn btn-ghost btn-sm btn-icon"><ChevronLeft size={15}/></button>
              <button className="btn btn-ghost btn-sm btn-icon"><ChevronRight size={15}/></button>
            </div>
          </div>

          <div style={{ display:'grid', gridTemplateColumns:'repeat(7,1fr)', borderBottom:'1px solid var(--border)' }}>
            {DAYS.map(d=>(
              <div key={d} style={{ padding:'0.6rem 0.5rem', textAlign:'center', fontSize:'0.68rem', fontWeight:600, color:'var(--text-tertiary)', letterSpacing:'0.04em', textTransform:'uppercase' }}>{d}</div>
            ))}
          </div>

          <div style={{ display:'grid', gridTemplateColumns:'repeat(7,1fr)' }}>
            {/* 3 empty cells for May 1 = Wednesday */}
            {[0,1,2].map(i=><div key={`e${i}`} style={{ minHeight:80, borderRight:'1px solid var(--border)', borderBottom:'1px solid var(--border)' }}/>)}
            {Array.from({length:31},(_,i)=>i+1).map(day=>(
              <div key={day} style={{ minHeight:80, padding:'0.4rem', borderRight:'1px solid var(--border)', borderBottom:'1px solid var(--border)', background:day===today?'#f0edff':undefined, position:'relative' }}>
                <div style={{ fontSize:'0.78rem', fontWeight:day===today?700:400, color:day===today?'var(--accent)':'var(--text-secondary)', width:22, height:22, borderRadius:'50%', background:day===today?'var(--accent)':'transparent', color:day===today?'#fff':'var(--text-secondary)', display:'flex', alignItems:'center', justifyContent:'center', marginBottom:3 }}>{day}</div>
                {EVENTS[day]?.map((ev,i)=>(
                  <div key={i} style={{ fontSize:'0.6rem', background:ev.color, color:'#fff', padding:'1px 5px', borderRadius:3, marginBottom:2, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap', fontWeight:500 }}>{ev.text}</div>
                ))}
              </div>
            ))}
            {[0,1].map(i=><div key={`t${i}`} style={{ minHeight:80, borderRight:'1px solid var(--border)' }}/>)}
          </div>
        </div>

        {/* Upcoming Events */}
        <div style={{ display:'flex', flexDirection:'column', gap:'1rem' }}>
          <div className="card p-5">
            <div className="section-title mb-4">Today — May 25</div>
            <div style={{ display:'flex', flexDirection:'column', gap:'0.6rem' }}>
              {UPCOMING.map((ev,i)=>(
                <div key={i} style={{ display:'flex', gap:'0.65rem', alignItems:'flex-start' }}>
                  <div style={{ width:3, borderRadius:3, background:ev.color, alignSelf:'stretch', minHeight:36, flexShrink:0 }}/>
                  <div>
                    <div style={{ fontSize:'0.78rem', fontWeight:500, color:'var(--text-primary)' }}>{ev.text}</div>
                    <div style={{ fontSize:'0.68rem', color:'var(--text-tertiary)', marginTop:2 }}>{ev.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card p-5">
            <div className="section-title mb-4">This Week</div>
            {[
              { day:'Mon', count:2 },{ day:'Tue', count:1 },{ day:'Wed', count:3 },
              { day:'Thu', count:0 },{ day:'Fri', count:2 },
            ].map(d=>(
              <div key={d.day} style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'0.45rem 0', borderBottom:'1px solid var(--border)' }}>
                <span style={{ fontSize:'0.78rem', color:'var(--text-secondary)' }}>{d.day}</span>
                <span style={{ fontSize:'0.72rem', fontWeight:600, color:d.count>0?'var(--accent)':'var(--text-tertiary)', background:d.count>0?'var(--accent-dim)':'transparent', padding:'1px 8px', borderRadius:10 }}>
                  {d.count > 0 ? `${d.count} events` : 'Free'}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
