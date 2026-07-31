/**
 * SRD Innovations - Core Interactive JavaScript
 */

import { fetchSRDProjects } from './github-api.js';

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initServiceModals();
  initContactForm();
  initCopyrightYear();
  fetchSRDProjects();
});

/* --------------------------------------------------------------------------
   1. Navigation & Scroll Effects
   -------------------------------------------------------------------------- */
function initNavigation() {
  const header = document.getElementById('main-header');
  const mobileToggle = document.getElementById('mobile-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  // Sticky header background shift on scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    updateActiveNavLink();
  });

  // Mobile menu drawer toggle
  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      mobileToggle.setAttribute('aria-expanded', isOpen);
    });

    // Close menu when clicking outside or link click
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        mobileToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }
}

function updateActiveNavLink() {
  const sections = document.querySelectorAll('section[id]');
  const scrollPos = window.scrollY + 120;

  sections.forEach(section => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    const id = section.getAttribute('id');
    const link = document.querySelector(`.nav-link[href="#${id}"]`);

    if (link) {
      if (scrollPos >= top && scrollPos < top + height) {
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        link.classList.add('active');
      }
    }
  });
}

/* --------------------------------------------------------------------------
   2. Service Detail Modals (Native <dialog>)
   -------------------------------------------------------------------------- */
const SERVICE_DETAILS = {
  custom: {
    title: 'Custom Software Development',
    subtitle: 'Tailor-Made Enterprise Systems & Scalable Platforms',
    description: 'We design and architect bespoke software solutions built to fit your exact business workflows. From multi-tenant SaaS applications to distributed data processing engines, our engineering team ensures high throughput, zero legacy technical debt, and maximum reliability.',
    tech: ['React / Vite', 'TypeScript', 'Node.js / Express', 'Python', 'PostgreSQL', 'Docker']
  },
  mobile: {
    title: 'Web & Mobile App Engineering',
    subtitle: 'Cross-Platform Native Experience & Responsive PWA',
    description: 'Delivering fluid, 60fps user experiences across iOS, Android, and Web platforms. Utilizing modern frameworks like Flutter and progressive web tech, we ensure rapid feature delivery with unified business logic and native device integration.',
    tech: ['Flutter / Dart', 'HTML5 / CSS3', 'PWA Architecture', 'REST / GraphQL', 'Firebase']
  },
  ai: {
    title: 'AI & Machine Learning Integration',
    subtitle: 'Intelligent Automation, NLP & Predictive Analytics',
    description: 'Transform raw enterprise data into actionable intelligence. We build custom LLM agent systems, semantic search pipelines, and predictive machine learning models seamlessly integrated into your existing application stacks.',
    tech: ['Gemini API', 'PyTorch / TensorFlow', 'LangChain', 'BigQuery ML', 'Python']
  },
  cloud: {
    title: 'Cloud Architecture & DevOps',
    subtitle: 'Automated CI/CD Pipelines & Serverless Infrastructure',
    description: 'Build resilient, self-healing cloud setups with automated zero-downtime deployment pipelines. We implement Infrastructure as Code (IaC), container orchestration, and serverless architectures optimized for performance and cost efficiency.',
    tech: ['Google Cloud (GCP)', 'GitHub Actions', 'Docker / K8s', 'Terraform', 'Serverless']
  }
};

function initServiceModals() {
  const modal = document.getElementById('service-dialog');
  const closeBtn = document.getElementById('modal-close-btn');

  if (!modal) return;

  document.querySelectorAll('[data-service]').forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      const serviceKey = trigger.getAttribute('data-service');
      const details = SERVICE_DETAILS[serviceKey];

      if (details) {
        document.getElementById('modal-title').textContent = details.title;
        document.getElementById('modal-subtitle').textContent = details.subtitle;
        document.getElementById('modal-desc').textContent = details.description;
        
        const techContainer = document.getElementById('modal-tech');
        techContainer.innerHTML = details.tech.map(t => `<span class="tech-tag">${t}</span>`).join('');

        if (typeof modal.showModal === 'function') {
          modal.showModal();
        } else {
          modal.setAttribute('open', '');
        }
      }
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      if (typeof modal.close === 'function') {
        modal.close();
      } else {
        modal.removeAttribute('open');
      }
    });
  }

  // Light dismiss on backdrop click
  modal.addEventListener('click', (e) => {
    const rect = modal.getBoundingClientRect();
    const isInDialog = (rect.top <= e.clientY && e.clientY <= rect.bottom && rect.left <= e.clientX && e.clientX <= rect.right);
    if (!isInDialog) {
      if (typeof modal.close === 'function') modal.close();
    }
  });
}

/* --------------------------------------------------------------------------
   3. Contact Form Submission
   -------------------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const toast = document.getElementById('contact-toast');

  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;

    submitBtn.disabled = true;
    submitBtn.innerHTML = `
      <svg class="spin" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M21 12a9 9 0 1 1-6.219-8.56"></path>
      </svg>
      Sending...
    `;

    // Extract form data
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    // Basic validation
    if (!data.name || !data.email || !data.message) {
      showToast('Please fill out all required fields.', 'error');
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalText;
      return;
    }

    try {
      // Simulate form submission to free endpoint (Web3Forms/Formspree or direct handler)
      await new Promise(resolve => setTimeout(resolve, 1200));

      showToast('Thank you! Your message has been sent successfully. Our team will contact you shortly.', 'success');
      form.reset();
    } catch (err) {
      showToast('Failed to send message. Please email rasindu.srdinnovations@gmail.com directly.', 'error');
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalText;
    }
  });
}

function showToast(message, type = 'success') {
  const toast = document.getElementById('contact-toast');
  if (!toast) return;

  toast.textContent = message;
  toast.className = `toast ${type} show`;

  setTimeout(() => {
    toast.className = 'toast';
  }, 4500);
}

/* --------------------------------------------------------------------------
   4. Footer Copyright Year
   -------------------------------------------------------------------------- */
function initCopyrightYear() {
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
}
