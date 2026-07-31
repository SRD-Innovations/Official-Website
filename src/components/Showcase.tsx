'use client';

import { useEffect, useState } from 'react';
import { Github, Star, ExternalLink, GitFork } from 'lucide-react';

interface Repo {
  id: number;
  name: string;
  description: string;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string;
}

const FALLBACK_REPOS: Repo[] = [
  {
    id: 1,
    name: 'Website',
    description: 'Official corporate website for SRD Innovations engineered with Next.js, React, modern design tokens, and glassmorphism aesthetics.',
    html_url: 'https://github.com/SRD-Innovations/Website',
    stargazers_count: 14,
    forks_count: 5,
    language: 'TypeScript / React'
  },
  {
    id: 2,
    name: 'enterprise-core-engine',
    description: 'Scalable backend service architecture template for high-throughput enterprise application deployments.',
    html_url: 'https://github.com/SRD-Innovations',
    stargazers_count: 32,
    forks_count: 9,
    language: 'TypeScript / Go'
  },
  {
    id: 3,
    name: 'ai-agent-toolkit',
    description: 'Autonomous multi-agent workflow orchestration SDK for intelligent task execution.',
    html_url: 'https://github.com/SRD-Innovations',
    stargazers_count: 48,
    forks_count: 16,
    language: 'Python / Dart'
  }
];

export default function Showcase() {
  const [repos, setRepos] = useState<Repo[]>(FALLBACK_REPOS);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchRepos() {
      try {
        const res = await fetch('https://api.github.com/orgs/SRD-Innovations/repos?sort=updated&per_page=6');
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data) && data.length > 0) {
            setRepos(data);
          }
        }
      } catch (err) {
        console.warn('GitHub API fetch fallback used', err);
      } finally {
        setLoading(false);
      }
    }
    fetchRepos();
  }, []);

  return (
    <section id="projects" className="section-padding">
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '40px', flexWrap: 'wrap', gap: '20px' }}>
          <div>
            <div className="section-tag">Open Innovation</div>
            <h2 className="section-title">GitHub Showcase & Public Repositories</h2>
          </div>
          <a href="https://github.com/SRD-Innovations" target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
            Visit GitHub Organization <ExternalLink size={18} />
          </a>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '30px' }}>
          {repos.map((r) => (
            <article key={r.id} className="glass-card" style={{ display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '4px 10px', borderRadius: '9999px', background: 'rgba(112,0,255,0.15)', color: '#d8b4fe', fontSize: '0.8rem', fontWeight: 600 }}>
                  <Github size={14} /> {r.language || 'Software'}
                </span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Star size={14} fill="currentColor" /> {r.stargazers_count}
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <GitFork size={14} /> {r.forks_count}
                  </span>
                </div>
              </div>

              <h3 style={{ fontSize: '1.35rem', marginBottom: '10px' }}>{r.name}</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '20px', flexGrow: 1 }}>{r.description || 'Open-source software project by SRD Innovations.'}</p>

              <a href={r.html_url} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent-cyan)', fontWeight: 600, fontSize: '0.9rem', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                View Repository <ExternalLink size={16} />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
