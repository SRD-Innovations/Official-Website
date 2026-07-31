'use client';

import Image from 'next/image';
import { ArrowRight, Zap, Code, ShieldCheck, Github } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" style={{ paddingTop: 'calc(var(--header-height) + 60px)', paddingBottom: '100px', position: 'relative', overflow: 'hidden' }}>
      <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '60px', alignItems: 'center' }}>
        
        {/* Left Column: Headline & Value Prop */}
        <div>
          <div className="section-tag">
            <Zap size={16} />
            Next-Gen Enterprise Engineering
          </div>

          <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 3.8rem)', fontWeight: 800, lineHeight: 1.1, marginBottom: '24px' }}>
            Engineering Intelligent <span className="text-gradient">Digital Systems</span>
          </h1>

          <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', marginBottom: '36px', maxWidth: '540px' }}>
            SRD Innovations crafts high-throughput enterprise software, cross-platform mobile apps, custom AI/ML agents, and zero-cost cloud architectures.
          </p>

          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginBottom: '48px' }}>
            <a href="#services" className="btn btn-primary">
              Explore Our Services <ArrowRight size={18} />
            </a>
            <a href="#contact" className="btn btn-secondary">
              Schedule Consultation
            </a>
          </div>

          <div style={{ display: 'flex', gap: '36px', paddingTop: '32px', borderTop: '1px solid var(--border-subtle)' }}>
            <div>
              <h3 style={{ fontSize: '2rem', color: 'var(--accent-cyan)' }}>100%</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>Free Tier Cloud Stack</p>
            </div>
            <div>
              <h3 style={{ fontSize: '2rem', color: 'var(--accent-cyan)' }}>99.9%</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>Performance Uptime</p>
            </div>
            <div>
              <h3 style={{ fontSize: '2rem', color: 'var(--accent-cyan)' }}>Open</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>GitHub Culture</p>
            </div>
          </div>
        </div>

        {/* Right Column: Hero Graphic Preview */}
        <div style={{ position: 'relative' }}>
          <div style={{ borderRadius: '24px', overflow: 'hidden', border: '1px solid var(--border-bright)', boxShadow: 'var(--shadow-lg), var(--glow-purple)' }}>
            <Image
              src="/images/hero_graphic.jpg"
              alt="SRD Innovations High Tech Dashboard Graphic"
              width={800}
              height={450}
              style={{ width: '100%', height: 'auto', display: 'block' }}
              priority
            />
          </div>
        </div>

      </div>
    </section>
  );
}
