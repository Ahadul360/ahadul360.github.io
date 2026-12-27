/**
 * Main Application Script
 * Navigation, Loader, Dynamic Year, and Project Architecture
 */
(function () {
  document.documentElement.classList.remove('no-js');

  // 1. Page Loader (with readyState & safety timeout)
  const loader = document.getElementById('page-loader');
  function hideLoader() {
    if (loader && !loader.classList.contains('loaded')) {
      loader.classList.add('loaded');
    }
  }

  if (document.readyState === 'complete') {
    setTimeout(hideLoader, 350);
  } else {
    window.addEventListener('load', () => setTimeout(hideLoader, 350));
    setTimeout(hideLoader, 2500);
  }

  // 2. Initialize Lucide Icons
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  // 3. Dynamic Copyright Year
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 4. Configurable Availability Indicator
  // Set `configured: true` and `label: "..."` when ready to display a specific status.
  const AVAILABILITY_CONFIG = {
    configured: false,
    label: ''
  };

  const availabilityText = document.getElementById('availability-text');
  if (availabilityText && AVAILABILITY_CONFIG.configured && AVAILABILITY_CONFIG.label) {
    availabilityText.textContent = AVAILABILITY_CONFIG.label;
  }

  // 5. Sticky Navbar & Active Section Indicator
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section[id]');

  window.addEventListener('scroll', () => {
    if (!navbar) return;
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }, { passive: true });

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              link.classList.toggle('active', link.getAttribute('data-section') === id);
            });
          }
        });
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );

    sections.forEach((section) => observer.observe(section));
  }

  // 6. Mobile Hamburger Menu
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('nav-menu');

  function closeMenu() {
    if (!hamburger || !navMenu) return;
    hamburger.classList.remove('active');
    navMenu.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      hamburger.classList.toggle('active', isOpen);
      hamburger.setAttribute('aria-expanded', String(isOpen));
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navMenu.classList.contains('open')) {
        closeMenu();
      }
    });
  }

  // 7. Projects Architecture (Add real projects here when ready)
  // Supported fields: name, description, technologies (array), screenshot, liveUrl, sourceUrl, category
  const PROJECTS = [];

  function isSafeUrl(url) {
    if (typeof url !== 'string' || !url.trim()) return false;
    if ((url.startsWith('/') && !url.startsWith('//')) || url.startsWith('assets/')) return true;
    try {
      const parsed = new URL(url);
      return parsed.protocol === 'https:' || parsed.protocol === 'http:';
    } catch {
      return false;
    }
  }

  const projectsGrid = document.getElementById('projects-grid');
  const emptyState = document.getElementById('projects-empty-state');

  if (PROJECTS.length > 0 && projectsGrid && emptyState) {
    emptyState.hidden = true;
    projectsGrid.hidden = false;

    const fragment = document.createDocumentFragment();

    PROJECTS.forEach((project) => {
      const card = document.createElement('article');
      card.className = 'service-card tilt-card';

      if (isSafeUrl(project.screenshot)) {
        const img = document.createElement('img');
        img.src = project.screenshot;
        img.alt = project.name || 'Project screenshot';
        img.loading = 'lazy';
        img.style.borderRadius = '12px';
        img.style.marginBottom = '20px';
        card.appendChild(img);
      }

      const category = document.createElement('span');
      category.className = 'section-tag';
      category.textContent = project.category || 'Project';
      card.appendChild(category);

      const title = document.createElement('h3');
      title.className = 'service-title';
      title.textContent = project.name || 'Untitled Project';
      card.appendChild(title);

      const desc = document.createElement('p');
      desc.className = 'service-desc';
      desc.style.marginBottom = '16px';
      desc.textContent = project.description || '';
      card.appendChild(desc);

      const techList = document.createElement('ul');
      techList.className = 'skill-tags';
      techList.style.marginBottom = '20px';
      (project.technologies || []).forEach((tech) => {
        const li = document.createElement('li');
        li.className = 'skill-tag';
        li.textContent = tech;
        techList.appendChild(li);
      });
      card.appendChild(techList);

      const actions = document.createElement('div');
      actions.style.display = 'flex';
      actions.style.gap = '12px';
      actions.style.flexWrap = 'wrap';

      if (isSafeUrl(project.liveUrl)) {
        const liveLink = document.createElement('a');
        liveLink.href = project.liveUrl;
        liveLink.target = '_blank';
        liveLink.rel = 'noopener noreferrer';
        liveLink.className = 'btn btn-primary btn-sm';
        liveLink.textContent = 'Live Preview';
        actions.appendChild(liveLink);
      }

      if (isSafeUrl(project.sourceUrl)) {
        const sourceLink = document.createElement('a');
        sourceLink.href = project.sourceUrl;
        sourceLink.target = '_blank';
        sourceLink.rel = 'noopener noreferrer';
        sourceLink.className = 'btn btn-secondary btn-sm';
        sourceLink.textContent = 'Source Code';
        actions.appendChild(sourceLink);
      }

      card.appendChild(actions);
      fragment.appendChild(card);
    });

    projectsGrid.replaceChildren(fragment);
  }
})();
