import Image from 'next/image';
import { Github, Mail, Facebook, Linkedin } from 'lucide-react';

interface TeamMember {
  name: string;
  role: string;
  email: string;
  github: string;
  facebook?: string;
  linkedinStatus?: string;
  image?: string;
}

export default function Team() {
  const founders: TeamMember[] = [
    {
      name: 'Nirmal Sandaru',
      role: 'Co-Founder & Business Analyst',
      email: 'nirmal.srdinnovations@gmail.com',
      github: 'https://github.com/nirmalsrdinnovations',
      facebook: 'https://www.facebook.com/share/1EKbnNxBNa/',
      linkedinStatus: 'Coming Soon',
      image: '/images/logo.jpg'
    },
    {
      name: 'Dinuka',
      role: 'Co-Founder & Project Manager',
      email: 'dinuka.srdinnovations@gmail.com',
      github: 'https://github.com/dinukasrd',
      facebook: 'https://www.facebook.com/share/1EKbnNxBNa/',
      linkedinStatus: 'Coming Soon',
      image: '/images/dinuka.jpg'
    },
    {
      name: 'Rasindu',
      role: 'Co-Founder & Lead Developer',
      email: 'rasindu.srdinnovations@gmail.com',
      github: 'https://github.com/rasindu-srd',
      facebook: 'https://www.facebook.com/share/1EKbnNxBNa/',
      linkedinStatus: 'Coming Soon',
      image: '/images/rasindu.jpg'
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
            <article key={i} className="glass-card" style={{ textAlign: 'center' }}>
              
              {/* Avatar Image Wrapper */}
              <div style={{ width: '120px', height: '120px', borderRadius: '50%', margin: '0 auto 20px auto', padding: '3px', background: 'var(--gradient-primary)', boxShadow: 'var(--glow-cyan)' }}>
                <div style={{ width: '100%', height: '100%', borderRadius: '50%', overflow: 'hidden', background: 'var(--bg-surface)', position: 'relative' }}>
                  <Image
                    src={m.image || '/images/logo.jpg'}
                    alt={`${m.name} - ${m.role}`}
                    width={120}
                    height={120}
                    style={{ objectFit: 'cover', width: '100%', height: '100%' }}
                  />
                </div>
              </div>

              <h3 style={{ fontSize: '1.45rem', marginBottom: '4px' }}>{m.name}</h3>
              <div style={{ color: 'var(--accent-cyan)', fontWeight: 600, fontSize: '0.92rem', marginBottom: '12px' }}>{m.role}</div>
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', marginBottom: '16px', wordBreak: 'break-all' }}>{m.email}</div>

              {/* Social Links */}
              <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
                <a
                  href={m.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ width: '38px', height: '38px', borderRadius: '50%', background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-secondary)', border: '1px solid var(--border-subtle)', transition: 'all 0.2s ease' }}
                  aria-label={`${m.name} GitHub`}
                  title="GitHub Profile"
                >
                  <Github size={18} />
                </a>

                {m.facebook && (
                  <a
                    href={m.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ width: '38px', height: '38px', borderRadius: '50%', background: 'rgba(24,119,242,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#1877F2', border: '1px solid rgba(24,119,242,0.4)', transition: 'all 0.2s ease' }}
                    aria-label={`${m.name} Facebook`}
                    title="Facebook Page"
                  >
                    <Facebook size={18} />
                  </a>
                )}

                <a
                  href={`mailto:${m.email}`}
                  style={{ width: '38px', height: '38px', borderRadius: '50%', background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-secondary)', border: '1px solid var(--border-subtle)' }}
                  aria-label={`Email ${m.name}`}
                  title="Direct Email"
                >
                  <Mail size={18} />
                </a>
              </div>

              {/* LinkedIn Status Badge */}
              <div style={{ marginTop: '16px', fontSize: '0.78rem', color: 'var(--text-muted)', display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '3px 10px', borderRadius: '9999px', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-subtle)' }}>
                <Linkedin size={12} color="#0A66C2" /> LinkedIn: {m.linkedinStatus}
              </div>

            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
