/**
 * GSAP & ScrollTrigger Animations
 */
(function () {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion || typeof gsap === 'undefined') return;

  if (typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
  }

  // Hero Entrance
  const heroTl = gsap.timeline({ delay: 0.35 });
  heroTl
    .from('.availability-badge', { y: 18, opacity: 0, duration: 0.5, ease: 'power3.out', clearProps: 'all' })
    .from('.hero-label', { y: 18, opacity: 0, duration: 0.45, ease: 'power3.out', clearProps: 'all' }, '-=0.3')
    .from('.hero-title', { y: 26, opacity: 0, duration: 0.6, ease: 'power3.out', clearProps: 'all' }, '-=0.25')
    .from('.hero-subtitle', { y: 18, opacity: 0, duration: 0.5, ease: 'power3.out', clearProps: 'all' }, '-=0.35')
    .from('.hero-description', { y: 18, opacity: 0, duration: 0.5, ease: 'power3.out', clearProps: 'all' }, '-=0.35')
    .from('.hero-cta .btn', { y: 16, opacity: 0, stagger: 0.1, duration: 0.45, ease: 'power3.out', clearProps: 'all' }, '-=0.3')
    .from('.hero-focus-strip', { y: 14, opacity: 0, duration: 0.45, ease: 'power3.out', clearProps: 'all' }, '-=0.25')
    .from('.hero-visual-stage', { scale: 0.94, opacity: 0, duration: 0.75, ease: 'power3.out', clearProps: 'all' }, '-=0.6');

  if (typeof ScrollTrigger === 'undefined') return;

  function initScrollAnimations() {
    // Section Headers
    gsap.utils.toArray('.section-header').forEach((header) => {
      gsap.from(header, {
        scrollTrigger: {
          trigger: header,
          start: 'top 92%',
          once: true
        },
        y: 26,
        opacity: 0,
        duration: 0.65,
        ease: 'power3.out',
        immediateRender: false,
        clearProps: 'all'
      });
    });

    // About Section
    gsap.from('.about-visual', {
      scrollTrigger: {
        trigger: '.about-grid',
        start: 'top 90%',
        once: true
      },
      x: -32,
      opacity: 0,
      duration: 0.7,
      ease: 'power3.out',
      immediateRender: false,
      clearProps: 'all'
    });

    gsap.from('.about-content > *', {
      scrollTrigger: {
        trigger: '.about-content',
        start: 'top 90%',
        once: true
      },
      y: 22,
      opacity: 0,
      stagger: 0.1,
      duration: 0.65,
      ease: 'power3.out',
      immediateRender: false,
      clearProps: 'all'
    });

    // Skill Cards
    gsap.from('.skill-card', {
      scrollTrigger: {
        trigger: '.skills-grid',
        start: 'top 92%',
        once: true
      },
      y: 30,
      opacity: 0,
      stagger: 0.08,
      duration: 0.6,
      ease: 'power3.out',
      immediateRender: false,
      clearProps: 'all'
    });

    // Service Cards
    gsap.from('.service-card', {
      scrollTrigger: {
        trigger: '.services-grid',
        start: 'top 92%',
        once: true
      },
      y: 30,
      opacity: 0,
      stagger: 0.07,
      duration: 0.6,
      ease: 'power3.out',
      immediateRender: false,
      clearProps: 'all'
    });

    // Contact Card
    gsap.from('.contact-card', {
      scrollTrigger: {
        trigger: '.contact-card',
        start: 'top 92%',
        once: true
      },
      y: 32,
      opacity: 0,
      duration: 0.7,
      ease: 'power3.out',
      immediateRender: false,
      clearProps: 'all'
    });

    ScrollTrigger.refresh();
  }

  if (document.readyState === 'complete') {
    initScrollAnimations();
  } else {
    window.addEventListener('load', initScrollAnimations);
  }
})();
