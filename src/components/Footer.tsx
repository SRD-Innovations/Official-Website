import Image from 'next/image';

export default function Footer() {
  return (
    <footer style={{ borderTop: '1px solid var(--border-subtle)', background: '#040609', padding: '60px 0 30px 0', color: 'var(--text-secondary)' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '40px', marginBottom: '50px' }}>
          <div>
            <a href="#home" style={{ display: 'flex', alignItems: 'center', gap: '12px', fontWeight: 800, fontSize: '1.35rem', marginBottom: '16px' }}>
              <div style={{ width: '36px', height: '36px', borderRadius: '10px', overflow: 'hidden', border: '1px solid rgba(0, 242, 254, 0.4)' }}>
                <Image src="/images/logo.jpg" alt="Logo" width={36} height={36} style={{ objectFit: 'cover' }} />
              </div>
              <span className="font-heading">SRD <span className="text-cyan">Innovations</span></span>
            </a>
            <p style={{ fontSize: '0.95rem', maxWidth: '360px' }}>
              Building high-performance, resilient enterprise software and AI solutions.
            </p>
          </div>

          <div>
            <h4 style={{ color: 'var(--text-primary)', marginBottom: '16px' }}>Quick Navigation</h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.9rem', listStyle: 'none' }}>
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About Us</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#projects">Showcase</a></li>
              <li><a href="#team">Founders & Team</a></li>
            </ul>
          </div>

          <div>
            <h4 style={{ color: 'var(--text-primary)', marginBottom: '16px' }}>Project Governance</h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.9rem', listStyle: 'none' }}>
              <li><a href="docs/SRS.md" target="_blank">SRS Document</a></li>
              <li><a href="docs/PROJECT_PLAN.md" target="_blank">Master Roadmap</a></li>
              <li><a href="docs/BRANCHING_STRATEGY.md" target="_blank">Git Strategy</a></li>
              <li><a href="docs/ARCHITECTURE.md" target="_blank">Architecture Spec</a></li>
            </ul>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '30px', borderTop: '1px solid var(--border-subtle)', fontSize: '0.9rem', flexWrap: 'wrap', gap: '16px' }}>
          <p>&copy; {new Date().getFullYear()} SRD Innovations. All rights reserved.</p>
          <p style={{ color: 'var(--text-muted)' }}>Built with Next.js & React • Free Open-Source Architecture</p>
        </div>
      </div>
    </footer>
  );
}
