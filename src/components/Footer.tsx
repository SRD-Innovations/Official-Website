import Image from 'next/image';
import { Facebook, Linkedin, Github, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer style={{ borderTop: '1px solid var(--border-subtle)', background: '#040609', padding: '60px 0 30px 0', color: 'var(--text-secondary)' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '40px', marginBottom: '50px' }}>
          
          {/* Company Branding & Official Social Channels */}
          <div>
            <a href="#home" style={{ display: 'flex', alignItems: 'center', gap: '12px', fontWeight: 800, fontSize: '1.35rem', marginBottom: '16px' }}>
              <div style={{ width: '36px', height: '36px', borderRadius: '10px', overflow: 'hidden', border: '1px solid rgba(0, 242, 254, 0.4)' }}>
                <Image src="/images/logo.jpg" alt="SRD Innovations Logo" width={36} height={36} style={{ objectFit: 'cover' }} />
              </div>
              <span className="font-heading">SRD <span className="text-cyan">Innovations</span></span>
            </a>
            <p style={{ fontSize: '0.95rem', maxWidth: '360px', marginBottom: '20px' }}>
              Building high-performance software systems, enterprise mobile apps, and custom AI solutions.
            </p>

            {/* Email & Channels */}
            <div style={{ marginBottom: '16px', fontSize: '0.9rem' }}>
              <a href="mailto:info.srdinnovations@proton.me" style={{ color: 'var(--accent-cyan)', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                <Mail size={16} /> info.srdinnovations@proton.me
              </a>
            </div>

            <div style={{ display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap' }}>
              <a
                href="https://www.tiktok.com/@srdinnovation?is_from_webapp=1&sender_device=pc"
                target="_blank"
                rel="noopener noreferrer"
                style={{ padding: '6px 14px', borderRadius: '9999px', background: 'rgba(255,255,255,0.08)', color: '#fff', fontSize: '0.8rem', fontWeight: 600 }}
                title="TikTok Account"
              >
                TikTok @srdinnovation
              </a>

              <a
                href="https://www.facebook.com/share/1EKbnNxBNa/"
                target="_blank"
                rel="noopener noreferrer"
                style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'rgba(24,119,242,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#1877F2', border: '1px solid rgba(24,119,242,0.4)' }}
                aria-label="Facebook Page"
                title="Facebook Page"
              >
                <Facebook size={18} />
              </a>

              <a
                href="https://www.linkedin.com/company/srd-innovation"
                target="_blank"
                rel="noopener noreferrer"
                style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'rgba(10,102,194,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#0A66C2', border: '1px solid rgba(10,102,194,0.4)' }}
                aria-label="LinkedIn Page"
                title="LinkedIn Page"
              >
                <Linkedin size={18} />
              </a>

              <a
                href="https://github.com/SRD-Innovations"
                target="_blank"
                rel="noopener noreferrer"
                style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-secondary)', border: '1px solid var(--border-subtle)' }}
                aria-label="GitHub Organization"
                title="GitHub Organization"
              >
                <Github size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ color: 'var(--text-primary)', marginBottom: '16px' }}>Quick Links</h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.9rem', listStyle: 'none' }}>
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About Us</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#team">Founders & Leadership</a></li>
              <li><a href="#contact">Contact Us</a></li>
            </ul>
          </div>

          {/* Governance & Specs */}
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
          <p style={{ color: 'var(--text-muted)' }}>Built with Next.js 14 & React • Free Open-Source Architecture</p>
        </div>
      </div>
    </footer>
  );
}
