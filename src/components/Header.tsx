'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Menu, X, Facebook, Linkedin } from 'lucide-react';

const TikTokIcon = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="#00f2fe">
    <path d="M19.589 6.686a4.793 4.793 0 0 1-3.77-4.245V2h-3.445v13.672a2.896 2.896 0 0 1-5.201 1.743l-.002-.001.002.001a2.895 2.895 0 0 1 3.183-4.51v-3.5a6.329 6.329 0 0 0-5.394 2.441 6.338 6.338 0 0 0-1.077 3.655 6.39 6.39 0 0 0 6.388 6.388c3.528 0 6.389-2.861 6.389-6.389V7.99a8.214 8.214 0 0 0 4.928 1.62V6.166a4.78 4.78 0 0 1-2.001-.48z"/>
  </svg>
);

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header className={`header-fixed ${scrolled ? 'scrolled' : ''}`}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '100%' }}>
          
          {/* Brand Logo */}
          <a href="#home" style={{ display: 'flex', alignItems: 'center', gap: '12px', fontWeight: 800, fontSize: '1.35rem' }}>
            <div style={{ width: '42px', height: '42px', borderRadius: '12px', overflow: 'hidden', border: '1px solid rgba(0, 242, 254, 0.4)', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(14, 19, 31, 0.8)' }}>
              <Image
                src="/images/logo.jpg"
                alt="SRD Innovations Logo"
                width={42}
                height={42}
                style={{ objectFit: 'cover', width: '100%', height: '100%' }}
              />
            </div>
            <span className="font-heading">
              SRD <span className="text-cyan">Innovations</span>
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="desktop-nav" style={{ display: 'flex', alignItems: 'center', gap: '28px' }}>
            <a href="#home" style={{ color: 'var(--text-secondary)', fontWeight: 500, fontSize: '0.95rem' }}>Home</a>
            <a href="#about" style={{ color: 'var(--text-secondary)', fontWeight: 500, fontSize: '0.95rem' }}>About Us</a>
            <a href="#services" style={{ color: 'var(--text-secondary)', fontWeight: 500, fontSize: '0.95rem' }}>Services</a>
            <a href="#team" style={{ color: 'var(--text-secondary)', fontWeight: 500, fontSize: '0.95rem' }}>Founders & Team</a>
            
            {/* Social Icons */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <a
                href="https://www.tiktok.com/@srdinnovation?is_from_webapp=1&sender_device=pc"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: 'var(--text-secondary)', display: 'flex', alignItems: 'center' }}
                aria-label="Official TikTok"
                title="Official TikTok Account"
              >
                <TikTokIcon size={18} />
              </a>

              <a
                href="https://www.facebook.com/share/1EKbnNxBNa/"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: 'var(--text-secondary)', display: 'flex', alignItems: 'center' }}
                aria-label="Official Facebook Page"
                title="Official Facebook Page"
              >
                <Facebook size={18} color="#1877F2" />
              </a>

              <a
                href="https://www.linkedin.com/company/srd-innovation"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: 'var(--text-secondary)', display: 'flex', alignItems: 'center' }}
                aria-label="Official LinkedIn Page"
                title="Official LinkedIn Page"
              >
                <Linkedin size={18} color="#0A66C2" />
              </a>
            </div>

            <a href="#contact" className="btn btn-primary" style={{ padding: '8px 20px' }}>Get In Touch</a>
          </nav>

          {/* Mobile Toggle Button */}
          <button
            className="mobile-toggle-btn"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation menu"
            style={{ background: 'transparent', border: 'none', color: 'var(--text-primary)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          >
            {mobileOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <div className={`mobile-drawer ${mobileOpen ? 'open' : ''}`}>
        <a href="#home" onClick={() => setMobileOpen(false)} style={{ fontSize: '1.1rem', fontWeight: 600 }}>Home</a>
        <a href="#about" onClick={() => setMobileOpen(false)} style={{ fontSize: '1.1rem', fontWeight: 600 }}>About Us</a>
        <a href="#services" onClick={() => setMobileOpen(false)} style={{ fontSize: '1.1rem', fontWeight: 600 }}>Services</a>
        <a href="#team" onClick={() => setMobileOpen(false)} style={{ fontSize: '1.1rem', fontWeight: 600 }}>Founders & Team</a>
        <a
          href="https://www.tiktok.com/@srdinnovation?is_from_webapp=1&sender_device=pc"
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => setMobileOpen(false)}
          style={{ fontSize: '1.1rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px', color: '#00f2fe' }}
        >
          <TikTokIcon size={20} /> TikTok Account
        </a>
        <a
          href="https://www.facebook.com/share/1EKbnNxBNa/"
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => setMobileOpen(false)}
          style={{ fontSize: '1.1rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px', color: '#1877F2' }}
        >
          <Facebook size={20} /> Facebook Page
        </a>
        <a
          href="https://www.linkedin.com/company/srd-innovation"
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => setMobileOpen(false)}
          style={{ fontSize: '1.1rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px', color: '#0A66C2' }}
        >
          <Linkedin size={20} /> LinkedIn Page
        </a>
        <a href="#contact" onClick={() => setMobileOpen(false)} className="btn btn-primary" style={{ marginTop: '16px', textAlign: 'center' }}>
          Get In Touch
        </a>
      </div>
    </>
  );
}
