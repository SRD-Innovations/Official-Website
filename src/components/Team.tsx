import Image from 'next/image';
import { Github, Mail } from 'lucide-react';

interface TeamMember {
  name: string;
  role: string;
  email: string;
  github: string;
  image?: string;
  initials: string;
}

export default function Team() {
  const members: TeamMember[] = [
    {
      name: 'Nirmal',
      role: 'Co-Founder & Business Analyst',
      email: 'nirmal.srdinnovations@gmail.com',
      github: 'https://github.com/nirmalsrdinnovations',
      initials: 'NB'
    },
    {
      name: 'Dinuka',
      role: 'Co-Founder & Project Manager',
      email: 'dinuka.srdinnovations@gmail.com',
      github: 'https://github.com/dinukasrd',
      image: '/images/dinuka.jpg',
      initials: 'DP'
    },
    {
      name: 'Rasindu',
      role: 'Co-Founder & Lead Developer',
      email: 'rasindu.srdinnovations@gmail.com',
      github: 'https://github.com/rasindu-srd',
      image: '/images/rasindu.jpg',
      initials: 'RD'
    },
    {
      name: 'Sandaru',
      role: 'Co-Founder & Systems Architect',
      email: 'sandaru.srdinnovations@gmail.com',
      github: 'https://github.com/SRD-Innovations',
      initials: 'SK'
    }
  ];

  return (
    <section id="team" className="section-padding" style={{ background: 'rgba(14, 19, 31, 0.4)' }}>
      <div className="container">
        <div className="section-header">
          <div className="section-tag">Leadership Team</div>
          <h2 className="section-title">Meet the Founders & Leadership</h2>
          <p className="section-subtitle">
            Cross-functional tech leaders ensuring strategic alignment, structured execution, and high-impact engineering delivery.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '30px' }}>
          {members.map((m, i) => (
            <article key={i} className="glass-card" style={{ textAlign: 'center' }}>
              
              {/* Avatar Wrapper */}
              <div style={{ width: '110px', height: '110px', borderRadius: '50%', margin: '0 auto 20px auto', padding: '3px', background: 'var(--gradient-primary)', boxShadow: 'var(--glow-cyan)' }}>
                <div style={{ width: '100%', height: '100%', borderRadius: '50%', overflow: 'hidden', background: 'var(--bg-surface)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {m.image ? (
                    <Image
                      src={m.image}
                      alt={`${m.name} - ${m.role}`}
                      width={110}
                      height={110}
                      style={{ objectFit: 'cover', width: '100%', height: '100%' }}
                    />
                  ) : (
                    <span style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--accent-cyan)' }}>
                      {m.initials}
                    </span>
                  )}
                </div>
              </div>

              <h3 style={{ fontSize: '1.4rem', marginBottom: '4px' }}>{m.name}</h3>
              <div style={{ color: 'var(--accent-cyan)', fontWeight: 600, fontSize: '0.9rem', marginBottom: '12px' }}>{m.role}</div>
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '16px', wordBreak: 'break-all' }}>{m.email}</div>

              <div style={{ display: 'flex', justifyContent: 'center', gap: '12px' }}>
                <a href={m.github} target="_blank" rel="noopener noreferrer" style={{ width: '38px', height: '38px', borderRadius: '50%', background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-secondary)', border: '1px solid var(--border-subtle)' }} aria-label={`${m.name} GitHub`}>
                  <Github size={18} />
                </a>
                <a href={`mailto:${m.email}`} style={{ width: '38px', height: '38px', borderRadius: '50%', background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-secondary)', border: '1px solid var(--border-subtle)' }} aria-label={`Email ${m.name}`}>
                  <Mail size={18} />
                </a>
              </div>

            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
