'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Menu, X, Cpu } from 'lucide-react';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full h-[80px] z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[rgba(14,19,31,0.85)] backdrop-blur-md border-b border-[rgba(255,255,255,0.08)]'
          : 'bg-transparent'
      }`}
    >
      <div className="container h-full flex items-center justify-between" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '100%' }}>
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

        {/* Desktop Navigation */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: '32px' }} className="hidden-mobile">
          <a href="#home" style={{ color: 'var(--text-secondary)', fontWeight: 500, fontSize: '0.95rem' }}>Home</a>
          <a href="#about" style={{ color: 'var(--text-secondary)', fontWeight: 500, fontSize: '0.95rem' }}>About Us</a>
          <a href="#services" style={{ color: 'var(--text-secondary)', fontWeight: 500, fontSize: '0.95rem' }}>Services</a>
          <a href="#projects" style={{ color: 'var(--text-secondary)', fontWeight: 500, fontSize: '0.95rem' }}>Showcase</a>
          <a href="#team" style={{ color: 'var(--text-secondary)', fontWeight: 500, fontSize: '0.95rem' }}>Founders & Team</a>
          <a href="#contact" className="btn btn-primary" style={{ padding: '8px 20px' }}>Get In Touch</a>
        </nav>

        {/* Mobile Toggle Button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
          style={{ background: 'transparent', border: 'none', color: 'var(--text-primary)', cursor: 'pointer' }}
        >
          {mobileOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>
    </header>
  );
}
