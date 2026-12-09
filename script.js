(function () {
  const dateEl = document.getElementById('live-date');
  const yearEl = document.getElementById('year-now');
  const now = new Date();

  if (dateEl) {
    const formatted = now.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: '2-digit'
    });
    dateEl.textContent = formatted;
  }

  if (yearEl) {
    yearEl.textContent = String(now.getFullYear());
  }

  const revealTargets = document.querySelectorAll('.hero-inner, .door-card, .epilogue-inner');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealTargets.forEach((el, idx) => {
      el.classList.add('reveal');
      el.style.transitionDelay = `${Math.min(idx * 90, 270)}ms`;
      observer.observe(el);
    });
  }
})();
