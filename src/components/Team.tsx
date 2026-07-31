import Image from 'next/image';
import { Github, ExternalLink } from 'lucide-react';

interface TeamMember {
  name: string;
  role: string;
  github: string;
  image: string;
}

export default function Team() {
  const founders: TeamMember[] = [
    {
      name: 'Nirmal Sandaru',
      role: 'Co-Founder & Business Analyst',
      github: 'https://github.com/nirmalsrdinnovations',
      image: '/images/nirmal.png'
    },
    {
      name: 'Dinuka',
      role: 'Co-Founder & Project Manager',
      github: 'https://github.com/dinukasrd',
      image: '/images/dinuka.jpg'
    },
    {
      name: 'Rasindu',
      role: 'Co-Founder & Lead Developer',
      github: 'https://github.com/rasindu-srd',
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

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '30px' }}>
          {founders.map((m, i) => (
            <article key={i} className="glass-card" style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              
              {/* Founder Image Wrapper */}
              <div style={{ width: '130px', height: '130px', borderRadius: '50%', margin: '0 auto 20px auto', padding: '4px', background: 'var(--gradient-primary)', boxShadow: 'var(--glow-cyan)' }}>
                <div style={{ width: '100%', height: '100%', borderRadius: '50%', overflow: 'hidden', background: 'var(--bg-surface)', position: 'relative' }}>
                  <Image
                    src={m.image}
                    alt={`${m.name} - ${m.role}`}
                    width={130}
                    height={130}
                    style={{ objectFit: 'cover', width: '100%', height: '100%' }}
                  />
                </div>
              </div>

              <h3 style={{ fontSize: '1.45rem', marginBottom: '6px' }}>{m.name}</h3>
              <div style={{ color: 'var(--accent-cyan)', fontWeight: 600, fontSize: '0.92rem', marginBottom: '20px' }}>{m.role}</div>

              {/* GitHub Profile Button */}
              <a
                href={m.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
                style={{ padding: '8px 18px', fontSize: '0.85rem', width: 'fit-content' }}
              >
                <Github size={16} /> GitHub Profile <ExternalLink size={14} />
              </a>

            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
