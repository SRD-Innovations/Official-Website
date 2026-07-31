'use client';

import { useState } from 'react';
import { Mail, Send, CheckCircle2, AlertCircle, Facebook, Linkedin } from 'lucide-react';

const TikTokIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="#00f2fe">
    <path d="M19.589 6.686a4.793 4.793 0 0 1-3.77-4.245V2h-3.445v13.672a2.896 2.896 0 0 1-5.201 1.743l-.002-.001.002.001a2.895 2.895 0 0 1 3.183-4.51v-3.5a6.329 6.329 0 0 0-5.394 2.441 6.338 6.338 0 0 0-1.077 3.655 6.39 6.39 0 0 0 6.388 6.388c3.528 0 6.389-2.861 6.389-6.389V7.99a8.214 8.214 0 0 0 4.928 1.62V6.166a4.78 4.78 0 0 1-2.001-.48z"/>
  </svg>
);

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '', _gotcha: '' });
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setToast(null);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setToast({ message: data.message, type: 'success' });
        setFormData({ name: '', email: '', subject: '', message: '', _gotcha: '' });
      } else {
        setToast({ message: data.error || 'Failed to submit message.', type: 'error' });
      }
    } catch (err) {
      setToast({ message: 'Network error. Please email info.srdinnovations@proton.me directly.', type: 'error' });
    } finally {
      setLoading(false);
      setTimeout(() => setToast(null), 5000);
    }
  };

  return (
    <section id="contact" className="section-padding">
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '50px' }}>
          
          {/* Contact Information */}
          <div>
            <div className="section-tag">Get In Touch</div>
            <h2 className="section-title">Let’s Build Something Exceptional Together</h2>
            <p className="section-subtitle">
              Have a software project, engineering consultation, or partnership inquiry? Submit your project details or contact our official channels.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', marginTop: '32px' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
                <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: 'rgba(0,242,254,0.1)', border: '1px solid var(--border-bright)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-cyan)' }}>
                  <Mail size={20} />
                </div>
                <div>
                  <h4 style={{ fontSize: '1rem', marginBottom: '2px' }}>Official Company Email</h4>
                  <a href="mailto:info.srdinnovations@proton.me" style={{ color: 'var(--accent-cyan)', fontSize: '0.95rem', fontWeight: 600 }}>
                    info.srdinnovations@proton.me
                  </a>
                </div>
              </div>

              {/* TikTok, Facebook & LinkedIn Connections */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '10px', flexWrap: 'wrap' }}>
                <a
                  href="https://www.tiktok.com/@srdinnovation?is_from_webapp=1&sender_device=pc"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                  style={{ padding: '8px 16px', fontSize: '0.85rem' }}
                >
                  <TikTokIcon size={16} /> TikTok @srdinnovation
                </a>
                <a
                  href="https://www.facebook.com/share/1EKbnNxBNa/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                  style={{ padding: '8px 16px', fontSize: '0.85rem' }}
                >
                  <Facebook size={16} color="#1877F2" /> Facebook Page
                </a>
                <a
                  href="https://www.linkedin.com/company/srd-innovation"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                  style={{ padding: '8px 16px', fontSize: '0.85rem' }}
                >
                  <Linkedin size={16} color="#0A66C2" /> LinkedIn Page
                </a>
              </div>
            </div>
          </div>

          {/* Form Card */}
          <div className="glass-card">
            <form onSubmit={handleSubmit}>
              <input type="text" name="_gotcha" value={formData._gotcha} onChange={(e) => setFormData({ ...formData, _gotcha: e.target.value })} style={{ display: 'none' }} />

              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '8px' }}>Full Name *</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Alex Morgan"
                  style={{ width: '100%', padding: '14px 18px', borderRadius: '8px', background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)' }}
                />
              </div>

              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '8px' }}>Email Address *</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="name@company.com"
                  style={{ width: '100%', padding: '14px 18px', borderRadius: '8px', background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)' }}
                />
              </div>

              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '8px' }}>Subject</label>
                <input
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="Project Consultation / Client Inquiry"
                  style={{ width: '100%', padding: '14px 18px', borderRadius: '8px', background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)' }}
                />
              </div>

              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '8px' }}>Message Details *</label>
                <textarea
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell us about your project requirements..."
                  style={{ width: '100%', padding: '14px 18px', borderRadius: '8px', background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)', resize: 'vertical' }}
                ></textarea>
              </div>

              <button type="submit" className="btn btn-primary" disabled={loading} style={{ width: '100%' }}>
                {loading ? 'Submitting...' : <>Submit Inquiry <Send size={18} /></>}
              </button>
            </form>
          </div>

        </div>
      </div>

      {/* Toast Notification */}
      {toast && (
        <div className={`toast show ${toast.type}`} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          {toast.type === 'success' ? <CheckCircle2 color="var(--accent-cyan)" size={20} /> : <AlertCircle color="#ff4d4d" size={20} />}
          <span>{toast.message}</span>
        </div>
      )}
    </section>
  );
}
