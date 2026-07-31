import { Code2, Cpu, Shield, Users } from 'lucide-react';

export default function About() {
  const values = [
    {
      icon: <Code2 size={24} />,
      title: 'Technical Mastery',
      desc: 'Applying modern framework architectures, clean code patterns, and strict code review standards across all repositories.'
    },
    {
      icon: <Cpu size={24} />,
      title: 'Zero Overhead Efficiency',
      desc: 'Leveraging open-source tooling and zero-cost cloud tiers to maximize value for our partners and clients.'
    },
    {
      icon: <Shield size={24} />,
      title: 'Security & Uptime',
      desc: 'Prioritizing data security, privacy compliance, automated vulnerability scanning, and reliable cloud deployments.'
    },
    {
      icon: <Users size={24} />,
      title: 'Agile & Transparent',
      desc: 'Driven by dedicated Business Analysts and Project Managers using continuous GitHub tracking and clear communication.'
    }
  ];

  return (
    <section id="about" className="section-padding">
      <div className="container">
        <div className="section-header">
          <div className="section-tag">Who We Are</div>
          <h2 className="section-title">Driven by Innovation & Engineering Rigor</h2>
          <p className="section-subtitle">
            SRD Innovations bridges business strategy with state-of-the-art software technology to deliver resilient digital platforms.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '30px' }}>
          {values.map((v, i) => (
            <article key={i} className="glass-card">
              <div style={{ width: '52px', height: '52px', borderRadius: '14px', background: 'rgba(0,242,254,0.1)', border: '1px solid var(--border-bright)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-cyan)', marginBottom: '20px' }}>
                {v.icon}
              </div>
              <h3 style={{ fontSize: '1.3rem', marginBottom: '12px' }}>{v.title}</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>{v.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
