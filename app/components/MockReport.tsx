export function MockReport({ title, stage }: { title: string; stage: string }) {
  return (
    <main className="grid" style={{ gap: 20 }}>
      <section className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <h2 style={{ marginTop: 0 }}>{title}</h2>
          <div>
            <span className="badge free">FREE</span>{' '}
            <span className="badge pro">PRO</span>
          </div>
        </div>
        <p className="small">Stage: {stage}</p>
      </section>
      <section className="grid two">
        {['confidence', 'rationale', 'assumptions', 'limitations'].map((k) => (
          <article className="card" key={k}>
            <h3 style={{ textTransform: 'capitalize', marginTop: 0 }}>{k}</h3>
            <p className="small">Mock {k} content. 실제 AI/DB 연동 전 placeholder 화면입니다.</p>
          </article>
        ))}
      </section>
    </main>
  );
}
