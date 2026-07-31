import Image from 'next/image';

interface TeamMember {
  name: string;
  role: string;
  image: string;
}

export default function Team() {
  const founders: TeamMember[] = [
    {
      name: 'Nirmal Sandaru',
      role: 'Co-Founder & Business Analyst',
      image: '/images/nirmal.png'
    },
    {
      name: 'Dinuka',
      role: 'Co-Founder & Project Manager',
      image: '/images/dinuka.jpg'
    },
    {
      name: 'Rasindu',
      role: 'Co-Founder & Lead Developer',
      image: '/images/rasindu.png'
    }
  ];

  return (
    <section id="team" className="section-padding" style={{ background: 'rgba(14, 19, 31, 0.4)' }}>
      <div className="container">
        <div className="section-header">
          <div className="section-tag">Leadership</div>
          <h2 className="section-title">Meet the Founders of SRD Innovations</h2>
          <p className="section-subtitle">
            Cross-functional leadership ensuring business value, structured project management, and high-caliber software execution.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '30px' }}>
          {founders.map((m, i) => (
            <article key={i} className="glass-card" style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              
              {/* Founder Portrait Wrapper */}
              <div style={{ width: '140px', height: '140px', borderRadius: '50%', margin: '0 auto 20px auto', padding: '4px', background: 'var(--gradient-primary)', boxShadow: 'var(--glow-cyan)' }}>
                <div style={{ width: '100%', height: '100%', borderRadius: '50%', overflow: 'hidden', background: 'var(--bg-surface)', position: 'relative' }}>
                  <Image
                    src={m.image}
                    alt={`${m.name} - ${m.role}`}
                    width={140}
                    height={140}
                    style={{ objectFit: 'cover', width: '100%', height: '100%' }}
                  />
                </div>
              </div>

              <h3 style={{ fontSize: '1.45rem', marginBottom: '6px' }}>{m.name}</h3>
              <div style={{ color: 'var(--accent-cyan)', fontWeight: 600, fontSize: '0.95rem' }}>{m.role}</div>

            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
