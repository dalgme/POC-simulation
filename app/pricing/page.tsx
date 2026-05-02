'use client';
import { useState } from 'react';

export default function PricingPage() {
  const [plan, setPlan] = useState('free');
  return <main className="grid" style={{ gap: 16 }}>
    <section className="card"><h2>Pricing</h2><p>Free / Trial / Paid</p>
      <div style={{display:'flex', gap:8}}>
        <button onClick={()=>setPlan('free')}>Free</button>
        <button onClick={()=>setPlan('trial')}>Trial (Dev)</button>
        <button onClick={()=>setPlan('paid')}>Paid (Dev)</button>
      </div>
      <p className="small">개발용 paid toggle: 현재 <b>{plan}</b></p>
    </section>
  </main>;
}
