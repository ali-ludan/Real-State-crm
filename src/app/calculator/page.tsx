'use client';
import { useState, useCallback } from 'react';
import { Printer } from 'lucide-react';

const PROJECT_START = new Date(2026, 0, 1);
const HANDOVER_DATE = new Date(2028, 11, 31);
const TOTAL_PRE_HANDOVER_MONTHLY = 35;
const MONTH12_PCT = 10;
const MONTHLY_PCT = 1;
const POST_MONTHS = 40;

const fmt = (v: number) => Math.round(v).toLocaleString('en-US');
const fmtPct = (v: number) => v.toFixed(1) + '%';
const fmtDate = (d: Date) => {
  return `${d.getDate()} ${d.toLocaleString('en-US', { month: 'short' })} ${d.getFullYear()}`;
};

function calcPreBookingMonths(bookingDate: string) {
  const book = new Date(bookingDate);
  const months = (book.getFullYear() - PROJECT_START.getFullYear()) * 12 + (book.getMonth() - PROJECT_START.getMonth());
  return Math.min(Math.max(0, months), TOTAL_PRE_HANDOVER_MONTHLY);
}

function SliderRow({ label, value, min, max, step, onChange }: {
  label: string; value: number; min: number; max: number; step: number;
  onChange: (v: number) => void;
}) {
  return (
    <div style={{ minWidth: 200 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
        <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', fontWeight: 300 }}>{label}</span>
        <span style={{ fontSize: '0.78rem', color: 'var(--accent-gold)', fontWeight: 400 }}>{fmtPct(value)}</span>
      </div>
      <input type="range" className="slider" min={min} max={max} step={step} value={value}
        onChange={e => onChange(parseFloat(e.target.value))} />
    </div>
  );
}

function StatCard({ label, value, sub, highlight }: { label: string; value: string; sub: string; highlight?: boolean }) {
  return (
    <div style={{
      background: highlight ? 'var(--accent-gold-dim)' : 'var(--bg-glass)',
      border: `1px solid ${highlight ? 'var(--border-gold)' : 'var(--border-subtle)'}`,
      borderRadius: 'var(--radius-sm)',
      padding: '1rem 1.25rem',
    }}>
      <div style={{ fontSize: '0.6rem', fontWeight: 500, letterSpacing: '0.07em', textTransform: 'uppercase', color: 'var(--text-tertiary)', marginBottom: 6 }}>{label}</div>
      <div style={{ fontSize: '1.5rem', fontWeight: 200, letterSpacing: '-0.02em', color: highlight ? 'var(--accent-gold)' : 'var(--text-primary)' }}>{value}</div>
      <div style={{ fontSize: '0.68rem', color: 'var(--text-tertiary)', marginTop: 4 }}>{sub}</div>
    </div>
  );
}

export default function CalculatorPage() {
  const [unitNumber, setUnitNumber] = useState('BP-2405');
  const [unitPrice, setUnitPrice] = useState(3200000);
  const [sqft, setSqft] = useState(2100);
  const [bookingDate, setBookingDate] = useState('2026-05-15');
  const [manualDiscount, setManualDiscount] = useState(0);
  const [dld, setDld] = useState(3.0);
  const [admin, setAdmin] = useState(1.0);
  const [downPct, setDownPct] = useState(15);

  const autoSteps = Math.floor((downPct - 15) / 5);
  const autoDiscount = Math.max(0, autoSteps * 0.5);
  const totalDiscount = manualDiscount + autoDiscount;
  const netPrice = unitPrice * (1 - totalDiscount / 100);
  const dldFee = netPrice * dld / 100;
  const adminFee = netPrice * admin / 100;
  const totalFees = dldFee + adminFee;
  const totalOutflow = netPrice + totalFees;
  const downPayment = netPrice * downPct / 100;
  const totalDueToday = downPayment + dldFee + adminFee;
  const elapsedMonths = calcPreBookingMonths(bookingDate);
  const collectibleMonths = TOTAL_PRE_HANDOVER_MONTHLY - elapsedMonths;
  const preHandoverSum = downPct + MONTH12_PCT + (collectibleMonths * MONTHLY_PCT);
  const handoverPct = 60 - preHandoverSum;
  const handoverAmt = netPrice * handoverPct / 100;
  const month12Amt = netPrice * MONTH12_PCT / 100;
  const postAmt = netPrice * 0.4;
  const monthlySingleAmt = netPrice * MONTHLY_PCT / 100;
  const extraFlex = Math.max(0, (downPct - 15) * 0.3);
  const totalCap = 10 + extraFlex;
  const usedCap = totalDiscount + dld;
  const withinPolicy = usedCap <= totalCap;

  // Build payment rows
  const book = new Date(bookingDate);
  const month12Date = new Date(2027, 0, 1);
  const payments: { date: Date; desc: string; amount: number }[] = [];
  payments.push({ date: new Date(book), desc: 'Down payment', amount: downPayment });
  payments.push({ date: new Date(book), desc: 'DLD / Oqood fee', amount: dldFee });
  payments.push({ date: new Date(book), desc: 'Admin fee', amount: adminFee });
  if (month12Date >= book) payments.push({ date: month12Date, desc: 'Month 12 installment', amount: month12Amt });
  const firstMonthly = new Date(book.getFullYear(), book.getMonth() + 1, 1);
  let cur = new Date(firstMonthly);
  const lastPreHandover = new Date(2028, 11, 1);
  let cnt = 0;
  while (cur <= lastPreHandover && cnt < collectibleMonths) {
    payments.push({ date: new Date(cur), desc: 'Monthly 1%', amount: monthlySingleAmt });
    cur.setMonth(cur.getMonth() + 1); cnt++;
  }
  payments.push({ date: new Date(HANDOVER_DATE), desc: 'Handover (balance to 60%)', amount: handoverAmt });
  const postStart = new Date(2029, 0, 1);
  for (let i = 0; i < 40; i++) {
    const d = new Date(postStart); d.setMonth(d.getMonth() + i);
    payments.push({ date: d, desc: 'Post-handover 1%', amount: monthlySingleAmt });
  }
  const filtered = payments.filter(p => p.date >= book).sort((a, b) => a.date.getTime() - b.date.getTime());

  const yearlyMap = new Map<number, number>();
  filtered.forEach(p => { const y = p.date.getFullYear(); yearlyMap.set(y, (yearlyMap.get(y) || 0) + p.amount); });

  let cumulative = 0;

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Payment Calculator</h1>
          <p className="page-subtitle">Barari Palace · Real-time deal structuring · 75-month plan</p>
        </div>
        <button className="btn btn-ghost btn-sm" onClick={() => window.print()}><Printer size={13} /> Print / PDF</button>
      </div>

      {/* Inputs */}
      <div className="glass-card" style={{ padding: '1.5rem', marginBottom: '1rem' }}>
        <div style={{ fontSize: '0.65rem', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-tertiary)', marginBottom: '1rem' }}>Unit Configuration</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.25rem 2rem', marginBottom: '1.5rem' }}>
          {[
            { label: 'Unit Number', type: 'text', value: unitNumber, onChange: (v: string) => setUnitNumber(v) },
          ].map(({ label, type, value, onChange }) => (
            <div key={label} style={{ minWidth: 140 }}>
              <label className="form-label">{label}</label>
              <input className="form-input" type={type} value={value} onChange={e => onChange(e.target.value)} style={{ width: 140 }} />
            </div>
          ))}
          <div style={{ minWidth: 180 }}>
            <label className="form-label">Unit Price (AED)</label>
            <input className="form-input" type="number" value={unitPrice} min={500000} step={1000}
              onChange={e => setUnitPrice(Number(e.target.value))} style={{ width: 180 }} />
          </div>
          <div style={{ minWidth: 140 }}>
            <label className="form-label">Area (sqft)</label>
            <input className="form-input" type="number" value={sqft} min={200} step={10}
              onChange={e => setSqft(Number(e.target.value))} style={{ width: 140 }} />
          </div>
          <div style={{ minWidth: 160 }}>
            <label className="form-label">Booking Date</label>
            <input className="form-input" type="date" value={bookingDate}
              onChange={e => setBookingDate(e.target.value)} style={{ width: 160 }} />
          </div>
        </div>

        {/* Sliders */}
        <div style={{ fontSize: '0.65rem', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-tertiary)', marginBottom: '1rem' }}>Negotiation Controls</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.25rem 2.5rem' }}>
          <SliderRow label={`Discount (auto ${fmtPct(autoDiscount)})`} value={manualDiscount} min={0} max={10} step={0.1} onChange={setManualDiscount} />
          <SliderRow label="DLD / Oqood fee (max 4%)" value={dld} min={0} max={4} step={0.1} onChange={setDld} />
          <SliderRow label="Admin fee (max 1%)" value={admin} min={0} max={1} step={0.1} onChange={setAdmin} />
          <SliderRow label="Down payment" value={downPct} min={0} max={50} step={0.5} onChange={setDownPct} />
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid bento-4 mb-6" style={{ gap: '0.75rem' }}>
        <StatCard label="Original Price" value={fmt(unitPrice)} sub={`${fmt(Math.round(unitPrice / sqft))} / sqft`} />
        <StatCard label="Net Sale Price" value={fmt(netPrice)} sub={`${fmt(Math.round(netPrice / sqft))} / sqft`} />
        <StatCard label="DLD + Admin Fees" value={fmt(totalFees)} sub={`${fmtPct(dld + admin)} (${fmtPct(dld)} + ${fmtPct(admin)})`} />
        <StatCard label="Total Outflow" value={fmt(totalOutflow)} sub={`${fmt(Math.round(totalOutflow / sqft))} / sqft`} highlight />
        <StatCard label="Total Discount" value={fmt(unitPrice * totalDiscount / 100)} sub={`${fmtPct(totalDiscount)} (${fmtPct(manualDiscount)} manual + ${fmtPct(autoDiscount)} auto)`} />
        <StatCard label="Down Payment" value={fmt(downPayment)} sub={`${fmtPct(downPct)} of net price`} />
        <StatCard label="Due Today" value={fmt(totalDueToday)} sub={`Down ${fmt(downPayment)} + DLD ${fmt(dldFee)} + Admin ${fmt(adminFee)}`} highlight />
        <StatCard label="Monthly (1%)" value={fmt(monthlySingleAmt)} sub="Per month pre-handover" />
      </div>

      {/* Policy Panel + Immediate Payment */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
        <div className="glass-card" style={{ padding: '1.25rem' }}>
          <div style={{ fontSize: '0.75rem', fontWeight: 400, marginBottom: '0.85rem', color: 'var(--text-primary)' }}>💼 Support Cap</div>
          {[
            { l: 'Total cap', v: fmtPct(totalCap) },
            { l: 'Direct discount', v: fmtPct(totalDiscount) },
            { l: 'DLD / Oqood support', v: fmtPct(dld) },
            { l: 'Remaining support', v: fmtPct(Math.max(0, totalCap - usedCap)) },
            { l: 'Extra flexibility', v: fmtPct(extraFlex) },
          ].map(({ l, v }) => (
            <div key={l} className="stat-row">
              <span className="stat-row-label">{l}</span>
              <span className="stat-row-value">{v}</span>
            </div>
          ))}
          <div style={{ marginTop: '0.85rem' }}>
            <span className={`badge ${withinPolicy ? 'badge-green' : 'badge-orange'}`}>
              {withinPolicy ? '✅ Within policy' : '⚠️ Manager approval required'}
            </span>
          </div>
        </div>

        <div className="glass-card-gold" style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <div style={{ fontSize: '0.75rem', fontWeight: 400, marginBottom: '0.5rem', color: 'var(--text-primary)' }}>💰 Immediate Payment</div>
          <div style={{ fontSize: '2rem', fontWeight: 200, letterSpacing: '-0.03em', color: 'var(--accent-gold)', lineHeight: 1.1, marginBottom: '0.5rem' }}>
            {fmt(totalDueToday)} AED
          </div>
          <div style={{ fontSize: '0.72rem', color: 'var(--text-tertiary)' }}>
            Down {fmt(downPayment)} · DLD {fmt(dldFee)} · Admin {fmt(adminFee)}
          </div>
        </div>

        <div className="glass-card" style={{ padding: '1.25rem' }}>
          <div style={{ fontSize: '0.75rem', fontWeight: 400, marginBottom: '0.85rem', color: 'var(--text-primary)' }}>📊 Standard vs Adjusted</div>
          <table style={{ width: '100%', fontSize: '0.73rem', borderCollapse: 'collapse' }}>
            <tbody>
              {[
                ['Down payment %', '15%', fmtPct(downPct)],
                ['Discount % (total)', '0%', fmtPct(totalDiscount)],
                ['DLD %', '4%', fmtPct(dld)],
                ['Due today', '—', `${fmt(totalDueToday)}`],
                ['Handover payment', '0', `${fmt(handoverAmt)}`],
                ['Monthly (1%)', '—', `${fmt(monthlySingleAmt)}`],
              ].map(([label, std, adj]) => (
                <tr key={label} style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                  <td style={{ padding: '0.35rem 0.25rem', color: 'var(--text-secondary)', fontWeight: 300 }}>{label}</td>
                  <td style={{ padding: '0.35rem 0.25rem', color: 'var(--text-tertiary)', textAlign: 'right' }}>{std}</td>
                  <td style={{ padding: '0.35rem 0.25rem', color: 'var(--accent-gold)', textAlign: 'right', fontWeight: 400 }}>{adj}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Timeline */}
      <div className="glass-card" style={{ padding: '1rem 1.5rem', marginBottom: '1rem' }}>
        <div className="timeline-track">
          {[
            { label: 'Jan 2026', sub: 'Project Start', state: 'done' },
            { label: 'Booking', sub: fmtDate(book), state: 'active' },
            { label: 'Month 12', sub: 'Jan 2027', state: '' },
            { label: 'Handover', sub: '31 Dec 2028', state: '' },
            { label: 'Post 40m', sub: '2029–2032', state: '' },
          ].map(({ label, sub, state }) => (
            <div key={label} className="timeline-node">
              <div className={`timeline-dot ${state}`} />
              <span className="timeline-label">{label}</span>
              <span style={{ fontSize: '0.58rem', color: 'var(--text-tertiary)' }}>{sub}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Payment Schedule */}
      <div className="glass-card" style={{ padding: '1.5rem', marginBottom: '1rem' }}>
        <div className="heading-md mb-4">Payment Schedule · 75 months</div>
        <div style={{ overflowX: 'auto' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Stage</th><th>Due Date</th><th>%</th>
                <th style={{ textAlign: 'right' }}>Amount (AED)</th><th>Note</th>
              </tr>
            </thead>
            <tbody>
              {[
                { stage: 'Down payment', date: fmtDate(book), pct: fmtPct(downPct), amt: downPayment, note: downPct > 15 ? '⬆️ custom' : 'standard' },
                { stage: 'DLD / Oqood fee', date: fmtDate(book), pct: fmtPct(dld), amt: dldFee, note: '' },
                { stage: 'Admin fee', date: fmtDate(book), pct: fmtPct(admin), amt: adminFee, note: '' },
                { stage: 'Month 12', date: fmtDate(month12Date), pct: '10.0%', amt: month12Amt, note: '' },
                { stage: `Monthly 1% (${collectibleMonths} months)`, date: 'pre-handover', pct: fmtPct(collectibleMonths), amt: netPrice * collectibleMonths / 100, note: 'collectible' },
                { stage: 'Handover', date: '31 Dec 2028', pct: fmtPct(handoverPct), amt: handoverAmt, note: 'balances to 60%' },
                { stage: 'Post-handover (40 × 1%)', date: '2029–2032', pct: '40.0%', amt: postAmt, note: '1% monthly' },
              ].map((row, i) => (
                <tr key={i}>
                  <td className="td-primary" style={{ fontSize: '0.8rem' }}>{row.stage}</td>
                  <td style={{ fontSize: '0.75rem' }}>{row.date}</td>
                  <td style={{ color: 'var(--accent-gold)', fontWeight: 400 }}>{row.pct}</td>
                  <td style={{ textAlign: 'right', fontWeight: 400, color: 'var(--text-primary)', fontFamily: 'monospace' }}>{fmt(row.amt)}</td>
                  <td style={{ fontSize: '0.72rem', color: 'var(--text-tertiary)' }}>{row.note}</td>
                </tr>
              ))}
              <tr style={{ borderTop: '1px solid var(--border-medium)' }}>
                <td colSpan={2} className="td-primary" style={{ fontWeight: 500 }}>Net price total</td>
                <td style={{ fontWeight: 500, color: 'var(--accent-gold)' }}>100.0%</td>
                <td style={{ textAlign: 'right', fontWeight: 500, color: 'var(--text-primary)', fontFamily: 'monospace' }}>{fmt(netPrice)}</td>
                <td />
              </tr>
              <tr>
                <td colSpan={2} className="td-primary" style={{ fontWeight: 500 }}>Total outflow</td>
                <td />
                <td style={{ textAlign: 'right', fontWeight: 500, color: 'var(--accent-gold)', fontFamily: 'monospace' }}>{fmt(totalOutflow)}</td>
                <td style={{ fontSize: '0.72rem', color: 'var(--text-tertiary)' }}>incl. fees</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Annual Outflow */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
        <div className="glass-card" style={{ padding: '1.5rem' }}>
          <div className="heading-md mb-4">Annual Cash Outflow · Booking to 2032</div>
          <table className="data-table">
            <thead><tr><th>Year</th><th style={{ textAlign: 'right' }}>Total Outflow (AED)</th></tr></thead>
            <tbody>
              {Array.from(yearlyMap.entries()).map(([year, total]) => (
                <tr key={year}>
                  <td className="td-primary">{year}</td>
                  <td style={{ textAlign: 'right', color: 'var(--accent-gold)', fontWeight: 400, fontFamily: 'monospace' }}>{fmt(total)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="glass-card" style={{ padding: '1.5rem' }}>
          <div className="heading-md mb-4">Month-by-Month Plan</div>
          <div style={{ maxHeight: 340, overflowY: 'auto' }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Date</th><th>Description</th>
                  <th style={{ textAlign: 'right' }}>Amount</th>
                  <th style={{ textAlign: 'right' }}>Cumulative</th>
                </tr>
              </thead>
              <tbody>
                {(() => { cumulative = 0; return filtered.map((p, i) => { cumulative += p.amount; return (
                  <tr key={i}>
                    <td style={{ fontSize: '0.72rem', whiteSpace: 'nowrap' }}>{fmtDate(p.date)}</td>
                    <td style={{ fontSize: '0.72rem' }}>{p.desc}</td>
                    <td style={{ textAlign: 'right', fontFamily: 'monospace', fontSize: '0.72rem', color: 'var(--accent-gold)' }}>{fmt(p.amount)}</td>
                    <td style={{ textAlign: 'right', fontFamily: 'monospace', fontSize: '0.72rem' }}>{fmt(cumulative)}</td>
                  </tr>
                ); }); })()}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div style={{ fontSize: '0.7rem', color: 'var(--text-tertiary)', marginTop: '0.75rem', fontStyle: 'italic' }}>
        * Handover is 31 Dec 2028. The sum of net-price payments (down + month12 + monthly) reaches exactly 60% by handover. DLD and admin fees are additional.
      </div>
    </div>
  );
}
