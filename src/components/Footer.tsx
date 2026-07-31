import Image from 'next/image';
import { Facebook, Linkedin, Github, Mail } from 'lucide-react';

const TikTokIcon = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="#00f2fe">
    <path d="M19.589 6.686a4.793 4.793 0 0 1-3.77-4.245V2h-3.445v13.672a2.896 2.896 0 0 1-5.201 1.743l-.002-.001.002.001a2.895 2.895 0 0 1 3.183-4.51v-3.5a6.329 6.329 0 0 0-5.394 2.441 6.338 6.338 0 0 0-1.077 3.655 6.39 6.39 0 0 0 6.388 6.388c3.528 0 6.389-2.861 6.389-6.389V7.99a8.214 8.214 0 0 0 4.928 1.62V6.166a4.78 4.78 0 0 1-2.001-.48z"/>
  </svg>
);

export default function Footer() {
  return (
    <footer style={{ borderTop: '1px solid var(--border-subtle)', background: '#040609', padding: '60px 0 30px 0', color: 'var(--text-secondary)' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '40px', marginBottom: '50px' }}>
          
          {/* Company Branding & Official Social Channels */}
          <div>
            <a href="#home" style={{ display: 'flex', alignItems: 'center', gap: '12px', fontWeight: 800, fontSize: '1.35rem', marginBottom: '16px' }}>
              <div style={{ width: '36px', height: '36px', borderRadius: '10px', overflow: 'hidden', border: '1px solid rgba(0, 242, 254, 0.4)' }}>
                <Image src="/images/logo.jpg" alt="SRD Innovations Logo" width={36} height={36} style={{ objectFit: 'cover' }} />
              </div>
              <span className="font-heading">SRD <span className="text-cyan">Innovations</span></span>
            </a>
            <p style={{ fontSize: '0.95rem', maxWidth: '400px', marginBottom: '20px' }}>
              Building high-performance software systems, enterprise mobile apps, and custom AI solutions.
            </p>

            {/* Email Contact */}
            <div style={{ marginBottom: '16px', fontSize: '0.9rem' }}>
              <a href="mailto:info.srdinnovations@proton.me" style={{ color: 'var(--accent-cyan)', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                <Mail size={16} /> info.srdinnovations@proton.me
              </a>
            </div>

            {/* Social Icons */}
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap' }}>
              <a
                href="https://www.tiktok.com/@srdinnovation?is_from_webapp=1&sender_device=pc"
                target="_blank"
                rel="noopener noreferrer"
                style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'rgba(0,242,254,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--border-bright)' }}
                aria-label="TikTok Account"
                title="TikTok Account"
              >
                <TikTokIcon size={18} />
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
            <h4 style={{ color: 'var(--text-primary)', marginBottom: '16px' }}>Navigation</h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.95rem', listStyle: 'none' }}>
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About Us</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#team">Founders & Team</a></li>
              <li><a href="#contact">Contact Us</a></li>
            </ul>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '30px', borderTop: '1px solid var(--border-subtle)', fontSize: '0.9rem', flexWrap: 'wrap', gap: '16px' }}>
          <p>&copy; {new Date().getFullYear()} SRD Innovations. All rights reserved.</p>
          <p style={{ color: 'var(--text-muted)' }}>Built with Next.js 14 & React</p>
        </div>
      </div>
    </footer>
  );
}
