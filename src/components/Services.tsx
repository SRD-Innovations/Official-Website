'use client';

import { useState } from 'react';
import { ChevronRight, X } from 'lucide-react';

interface ServiceItem {
  key: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
}

export default function Services() {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  const services: ServiceItem[] = [
    {
      key: 'custom',
      title: 'Custom Enterprise Software',
      subtitle: 'Tailor-Made SaaS Systems & High-Throughput Engines',
      description: 'We design and build custom enterprise platforms engineered for high concurrency, low latency, and zero legacy technical debt. From backend microservices to distributed database architectures.',
      tags: ['React / Next.js', 'Node.js', 'Python', 'PostgreSQL', 'Docker']
    },
    {
      key: 'mobile',
      title: 'Web & Mobile App Engineering',
      subtitle: 'Cross-Platform Native Experience & Progressive Web Apps',
      description: 'Delivering fluid 60fps applications across iOS, Android, and Web using Flutter and modern web technology. Unified codebase execution with native hardware integration.',
      tags: ['Flutter / Dart', 'HTML5/CSS3', 'PWA', 'REST / GraphQL', 'Firebase']
    },
    {
      key: 'ai',
      title: 'AI & Machine Learning Integration',
      subtitle: 'Intelligent Autonomous Agents, LLMs & Vector Search',
      description: 'Transform enterprise data into actionable intelligence. We build custom LLM agent systems, semantic vector search pipelines, and predictive ML models seamlessly integrated into your workflows.',
      tags: ['Gemini API', 'PyTorch', 'LangChain', 'BigQuery ML', 'Python']
    },
    {
      key: 'cloud',
      title: 'Cloud Architecture & DevOps',
      subtitle: 'Automated CI/CD Pipelines & Serverless Deployments',
      description: 'Build resilient, self-healing cloud setups with automated zero-downtime deployment pipelines. Infrastructure as Code (IaC) optimized for maximum performance and $0.00 infrastructure cost.',
      tags: ['Google Cloud', 'GitHub Actions', 'Docker', 'Terraform', 'Serverless']
    }
  ];

  return (
    <section id="services" className="section-padding" style={{ background: 'rgba(14, 19, 31, 0.4)' }}>
      <div className="container">
        <div className="section-header">
          <div className="section-tag">Our Capabilities</div>
          <h2 className="section-title">End-to-End Technology Solutions</h2>
          <p className="section-subtitle">
            From initial business requirements analysis to final cloud deployment, we deliver high-impact engineering services.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '30px' }}>
          {services.map((s) => (
            <article key={s.key} className="glass-card" style={{ display: 'flex', flexDirection: 'column' }}>
              <h3 style={{ fontSize: '1.4rem', marginBottom: '14px' }}>{s.title}</h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '24px', flexGrow: 1 }}>{s.description}</p>
              
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '24px' }}>
                {s.tags.map((t, idx) => (
                  <span key={idx} style={{ fontSize: '0.75rem', padding: '4px 10px', borderRadius: '6px', background: 'rgba(255,255,255,0.05)', color: 'var(--accent-cyan)', border: '1px solid rgba(255,255,255,0.08)' }}>
                    {t}
                  </span>
                ))}
              </div>

              <button
                onClick={() => setSelectedService(s)}
                style={{ background: 'transparent', border: 'none', color: 'var(--accent-cyan)', fontWeight: 600, fontSize: '0.9rem', display: 'inline-flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}
              >
                Explore Details <ChevronRight size={16} />
              </button>
            </article>
          ))}
        </div>
      </div>

      {/* Modal Dialog */}
      {selectedService && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(4,6,9,0.85)', backdropFilter: 'blur(10px)', zIndex: 2000, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div className="glass-card" style={{ maxWidth: '600px', width: '90%', position: 'relative', background: 'var(--bg-surface-elevated)', border: '1px solid var(--border-bright)' }}>
            <button
              onClick={() => setSelectedService(null)}
              style={{ position: 'absolute', top: '20px', right: '20px', background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
            >
              <X size={24} />
            </button>

            <div className="section-tag" style={{ marginBottom: '12px' }}>Service Details</div>
            <h3 style={{ fontSize: '1.6rem', marginBottom: '6px' }}>{selectedService.title}</h3>
            <h4 style={{ fontSize: '1rem', color: 'var(--accent-cyan)', marginBottom: '16px' }}>{selectedService.subtitle}</h4>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '24px', lineHeight: 1.6 }}>{selectedService.description}</p>

            <h4 style={{ fontSize: '0.85rem', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '10px' }}>Technology Stack</h4>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {selectedService.tags.map((t, idx) => (
                <span key={idx} style={{ fontSize: '0.8rem', padding: '4px 12px', borderRadius: '6px', background: 'rgba(0,242,254,0.1)', color: 'var(--accent-cyan)', border: '1px solid var(--border-bright)' }}>
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
