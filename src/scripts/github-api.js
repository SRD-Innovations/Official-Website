/**
 * SRD Innovations - GitHub API Live Integrator & Fallback Provider
 */

const SRD_GITHUB_ORG = 'SRD-Innovations';
const API_URL = `https://api.github.com/orgs/${SRD_GITHUB_ORG}/repos?sort=updated&per_page=6`;

// Static fallback data in case of offline usage or GitHub rate limit
const FALLBACK_REPOS = [
  {
    name: 'Website',
    description: 'Official company website for SRD Innovations engineered with modern web standards, high-performance static rendering, and glassmorphism aesthetics.',
    html_url: 'https://github.com/SRD-Innovations/Website',
    stargazers_count: 12,
    forks_count: 4,
    language: 'HTML / CSS / JS',
    updated_at: '2026-07-31'
  },
  {
    name: 'enterprise-core-engine',
    description: 'Scalable backend service architecture template for high-throughput enterprise application deployments.',
    html_url: 'https://github.com/SRD-Innovations',
    stargazers_count: 28,
    forks_count: 8,
    language: 'TypeScript / Go',
    updated_at: '2026-07-28'
  },
  {
    name: 'ai-logic-toolkit',
    description: 'Intelligent multi-agent workflow & LLM orchestration SDK built for rapid AI integration.',
    html_url: 'https://github.com/SRD-Innovations',
    stargazers_count: 45,
    forks_count: 14,
    language: 'Python / Dart',
    updated_at: '2026-07-25'
  }
];

export async function fetchSRDProjects() {
  const container = document.getElementById('github-projects-grid');
  if (!container) return;

  try {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error(`API response error: ${response.status}`);
    const data = await response.json();
    
    if (Array.isArray(data) && data.length > 0) {
      renderProjects(data, container);
      return;
    }
  } catch (err) {
    console.warn('GitHub API fetch failed or rate-limited. Serving static fallback data.', err);
  }

  // Render static fallback if live API fails
  renderProjects(FALLBACK_REPOS, container);
}

function renderProjects(repos, container) {
  container.innerHTML = repos.slice(0, 6).map(repo => `
    <article class="glass-card project-card">
      <div class="project-meta">
        <span class="repo-badge">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path>
          </svg>
          ${repo.language || 'Software Solution'}
        </span>
        <div class="star-count">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
          </svg>
          <span>${repo.stargazers_count || 0}</span>
        </div>
      </div>
      <h3 class="project-title">${escapeHTML(repo.name)}</h3>
      <p class="project-desc">${escapeHTML(repo.description || 'Open-source innovation by SRD Innovations engineering team.')}</p>
      <a href="${escapeHTML(repo.html_url)}" target="_blank" rel="noopener noreferrer" class="card-link">
        View Repository
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M5 12h14M12 5l7 7-7 7"></path>
        </svg>
      </a>
    </article>
  `).join('');
}

function escapeHTML(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
