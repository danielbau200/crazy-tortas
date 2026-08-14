// Crazy Tortas — Scripts v2.0

document.addEventListener('DOMContentLoaded', () => {

  // ─── 1. Mobile Menu Toggle ───
  const hamburger = document.getElementById('hamburger');
  const navMobile = document.getElementById('nav-mobile');

  if (hamburger && navMobile) {
    hamburger.addEventListener('click', () => {
      navMobile.classList.toggle('open');
    });
    document.querySelectorAll('.mobile-link, .mobile-cta').forEach(link => {
      link.addEventListener('click', () => navMobile.classList.remove('open'));
    });
  }

  // ─── 2. Navbar Scroll Effect ───
  const navbar = document.getElementById('navbar');
  let lastScrollY = 0;
  const parallaxOffset = 40; // initial vertical offset in px for the watermark

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;

    if (scrollY > 50) {
      navbar.style.background = 'var(--red-hover)';
      navbar.style.boxShadow = '0 4px 24px rgba(0,0,0,0.08)';
    } else {
      navbar.style.background = 'var(--red)';
      navbar.style.boxShadow = 'none';
    }

    // Parallax background (start offset then move up as user scrolls)
    const y = scrollY * 0.2;
    document.body.style.backgroundPosition = `center ${parallaxOffset - y}px`;

    lastScrollY = scrollY;
  });

  // ─── 3. Catalog Filter Tabs ───
  const filterBtns = document.querySelectorAll('.filter-btn');
  const foodCards = document.querySelectorAll('.food-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Update active button
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;

      foodCards.forEach(card => {
        if (filter === 'all' || card.dataset.category === filter) {
          card.classList.remove('hidden');
          // Animate in
          card.style.opacity = '0';
          card.style.transform = 'translateY(16px)';
          requestAnimationFrame(() => {
            card.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          });
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  // ─── 4. Smooth Scroll Anchor Navigation ───
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // ─── 5. Scroll Reveal Animations ───
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.food-card, .hero-image-card, .promo-image-col').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(22px)';
    el.style.transition = 'opacity 0.5s cubic-bezier(0.16,1,0.3,1), transform 0.5s cubic-bezier(0.16,1,0.3,1)';
    observer.observe(el);
  });

});
