/**
 * Razorpay Clone — script.js
 * Full interactive experience: particles, 3D tilt, scroll animations,
 * counter animation, tabs, carousel, hamburger menu, and more.
 */

'use strict';

/* ══════════════════════════════════════
   1. DOM READY
══════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  initAnnouncement();
  initNavbar();
  initHamburger();
  initParticles();
  initHero3DTilt();
  initScrollReveal();
  initProductTabs();
  initTestimonialsCarousel();
  initCounterAnimation();
  initPricingToggle();
  initCopyCode();
  initBackToTop();
  initMagneticButtons();
  initPageLoadAnimation();
  initParallax();
});

/* ══════════════════════════════════════
   2. ANNOUNCEMENT BAR
══════════════════════════════════════ */
function initAnnouncement() {
  const bar = document.getElementById('announcementBar');
  const closeBtn = document.getElementById('closeAnnouncement');

  if (!bar || !closeBtn) return;

  closeBtn.addEventListener('click', () => {
    bar.style.maxHeight = bar.offsetHeight + 'px';
    bar.style.overflow = 'hidden';
    requestAnimationFrame(() => {
      bar.style.transition = 'max-height 0.4s ease, opacity 0.4s ease, padding 0.4s ease';
      bar.style.maxHeight = '0';
      bar.style.opacity = '0';
      bar.style.padding = '0';
    });
    setTimeout(() => bar.remove(), 450);
  });
}

/* ══════════════════════════════════════
   3. NAVBAR — scroll behavior
══════════════════════════════════════ */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  let lastScroll = 0;
  let scrollTimer = null;

  window.addEventListener('scroll', () => {
    const currentScroll = window.scrollY;

    // Scrolled state
    if (currentScroll > 10) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Hide/show based on direction
    if (currentScroll > 80) {
      if (currentScroll > lastScroll + 5) {
        navbar.style.transform = 'translateY(-110%)';
      } else if (currentScroll < lastScroll - 5) {
        navbar.style.transform = 'translateY(0)';
      }
    } else {
      navbar.style.transform = 'translateY(0)';
    }

    lastScroll = currentScroll;
  }, { passive: true });
}

/* ══════════════════════════════════════
   4. HAMBURGER MENU
══════════════════════════════════════ */
function initHamburger() {
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');

  if (!hamburger || !mobileMenu) return;

  hamburger.addEventListener('click', () => {
    const isOpen = hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
    hamburger.setAttribute('aria-expanded', String(isOpen));
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !mobileMenu.contains(e.target)) {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
      document.body.style.overflow = '';
    }
  });

  // Close on mobile link click
  mobileMenu.querySelectorAll('.mobile-link, .btn-login-mobile, .btn-signup-mobile').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // Close on ESC
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
      document.body.style.overflow = '';
    }
  });
}

/* ══════════════════════════════════════
   5. PARTICLES CANVAS
══════════════════════════════════════ */
function initParticles() {
  const canvas = document.getElementById('particlesCanvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let particles = [];
  let animFrame;

  function resize() {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize, { passive: true });

  class Particle {
    constructor() {
      this.reset();
    }

    reset() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 2 + 0.5;
      this.opacity = Math.random() * 0.5 + 0.1;
      this.speedX = (Math.random() - 0.5) * 0.4;
      this.speedY = (Math.random() - 0.5) * 0.4;
      this.color = Math.random() > 0.5 ? '82,143,240' : '0,194,255';
      this.life = 0;
      this.maxLife = Math.random() * 200 + 100;
    }

    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      this.life++;

      if (this.life > this.maxLife || this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) {
        this.reset();
      }

      // Fade in/out
      const lifeRatio = this.life / this.maxLife;
      this.currentOpacity = lifeRatio < 0.1
        ? lifeRatio * 10 * this.opacity
        : lifeRatio > 0.9
        ? (1 - lifeRatio) * 10 * this.opacity
        : this.opacity;
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${this.color}, ${this.currentOpacity})`;
      ctx.fill();
    }
  }

  // Create particles
  const PARTICLE_COUNT = window.innerWidth < 768 ? 40 : 80;
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    particles.push(new Particle());
  }

  // Draw connections
  function drawConnections() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 100) {
          const alpha = (1 - dist / 100) * 0.15;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(82,143,240,${alpha})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawConnections();
    particles.forEach(p => { p.update(); p.draw(); });
    animFrame = requestAnimationFrame(animate);
  }

  animate();

  // Pause when not visible
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) cancelAnimationFrame(animFrame);
    else animate();
  });
}

/* ══════════════════════════════════════
   6. 3D TILT EFFECT (Dashboard)
══════════════════════════════════════ */
function initHero3DTilt() {
  const dashboard = document.getElementById('heroDashboard');
  if (!dashboard) return;

  const wrapper = dashboard.closest('.hero-dashboard-wrapper');
  if (!wrapper) return;

  wrapper.addEventListener('mousemove', (e) => {
    const rect = wrapper.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const mouseX = e.clientX - centerX;
    const mouseY = e.clientY - centerY;

    const rotateX = (mouseY / rect.height) * -15;
    const rotateY = (mouseX / rect.width) * 20;

    dashboard.style.transform = `perspective(1000px) rotateY(${rotateY}deg) rotateX(${rotateX}deg)`;
  });

  wrapper.addEventListener('mouseleave', () => {
    dashboard.style.transform = 'perspective(1000px) rotateY(-8deg) rotateX(4deg)';
    dashboard.style.transition = 'transform 0.8s cubic-bezier(0.4,0,0.2,1)';
    setTimeout(() => { dashboard.style.transition = ''; }, 800);
  });
}

/* ══════════════════════════════════════
   7. SCROLL REVEAL
══════════════════════════════════════ */
function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -60px 0px'
  });

  elements.forEach(el => observer.observe(el));
}

/* ══════════════════════════════════════
   8. PRODUCT TABS
══════════════════════════════════════ */
function initProductTabs() {
  const tabs = document.querySelectorAll('.prod-tab');
  const panels = document.querySelectorAll('.product-panel');

  if (!tabs.length) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const targetTab = tab.dataset.tab;

      // Update tabs
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      // Update panels with animation
      panels.forEach(panel => {
        if (panel.id === `panel-${targetTab}`) {
          panel.style.opacity = '0';
          panel.style.display = 'block';
          requestAnimationFrame(() => {
            panel.style.transition = 'opacity 0.35s ease';
            panel.style.opacity = '1';
            panel.classList.add('active');
          });
        } else {
          panel.classList.remove('active');
          panel.style.display = 'none';
        }
      });
    });
  });
}

/* ══════════════════════════════════════
   9. TESTIMONIALS CAROUSEL
══════════════════════════════════════ */
function initTestimonialsCarousel() {
  const track = document.getElementById('testimonialsTrack');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const dotsContainer = document.getElementById('carouselDots');

  if (!track || !prevBtn || !nextBtn) return;

  const cards = track.querySelectorAll('.testimonial-card');
  const totalCards = cards.length;
  let currentIndex = 0;
  let autoPlayTimer;
  let cardsVisible = getCardsVisible();

  function getCardsVisible() {
    if (window.innerWidth < 768) return 1;
    if (window.innerWidth < 1100) return 2;
    return 3;
  }

  const totalSlides = Math.max(0, totalCards - cardsVisible);

  function createDots() {
    dotsContainer.innerHTML = '';
    for (let i = 0; i <= totalSlides; i++) {
      const dot = document.createElement('button');
      dot.className = 'carousel-dot' + (i === 0 ? ' active' : '');
      dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
      dot.addEventListener('click', () => goToSlide(i));
      dotsContainer.appendChild(dot);
    }
  }

  function updateDots() {
    const dots = dotsContainer.querySelectorAll('.carousel-dot');
    dots.forEach((dot, i) => dot.classList.toggle('active', i === currentIndex));
  }

  function getCardWidth() {
    const card = cards[0];
    if (!card) return 0;
    return card.offsetWidth + parseInt(getComputedStyle(track).gap || '24');
  }

  function goToSlide(index) {
    currentIndex = Math.max(0, Math.min(index, totalSlides));
    const offset = currentIndex * getCardWidth();
    track.style.transform = `translateX(-${offset}px)`;
    updateDots();
    prevBtn.disabled = currentIndex === 0;
    nextBtn.disabled = currentIndex >= totalSlides;
    prevBtn.style.opacity = currentIndex === 0 ? '0.4' : '1';
    nextBtn.style.opacity = currentIndex >= totalSlides ? '0.4' : '1';
  }

  function nextSlide() {
    goToSlide(currentIndex >= totalSlides ? 0 : currentIndex + 1);
  }
  function prevSlide() {
    goToSlide(currentIndex <= 0 ? totalSlides : currentIndex - 1);
  }

  function startAutoPlay() {
    autoPlayTimer = setInterval(nextSlide, 5000);
  }
  function stopAutoPlay() {
    clearInterval(autoPlayTimer);
  }

  nextBtn.addEventListener('click', () => { nextSlide(); stopAutoPlay(); startAutoPlay(); });
  prevBtn.addEventListener('click', () => { prevSlide(); stopAutoPlay(); startAutoPlay(); });

  // Touch/swipe support
  let touchStartX = 0;
  let touchEndX = 0;

  track.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
    stopAutoPlay();
  }, { passive: true });

  track.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    const diff = touchStartX - touchEndX;
    if (Math.abs(diff) > 50) {
      diff > 0 ? nextSlide() : prevSlide();
    }
    startAutoPlay();
  }, { passive: true });

  // Pause on hover
  track.addEventListener('mouseenter', stopAutoPlay);
  track.addEventListener('mouseleave', startAutoPlay);

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') nextSlide();
    if (e.key === 'ArrowLeft') prevSlide();
  });

  // Responsive
  window.addEventListener('resize', debounce(() => {
    cardsVisible = getCardsVisible();
    createDots();
    goToSlide(Math.min(currentIndex, Math.max(0, totalCards - cardsVisible)));
  }, 300));

  createDots();
  goToSlide(0);
  startAutoPlay();
}

/* ══════════════════════════════════════
   10. COUNTER ANIMATION
══════════════════════════════════════ */
function initCounterAnimation() {
  const counters = document.querySelectorAll('.counter');
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => observer.observe(counter));
}

function animateCounter(el) {
  const target = parseFloat(el.dataset.target);
  const suffix = el.dataset.suffix || '';
  const duration = 2000;
  const start = performance.now();
  const isDecimal = String(target).includes('.');

  function update(timestamp) {
    const elapsed = timestamp - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = easeOutExpo(progress);
    const current = eased * target;

    el.textContent = (isDecimal ? current.toFixed(1) : Math.floor(current)) + suffix;

    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      el.textContent = target + suffix;
    }
  }

  requestAnimationFrame(update);
}

function easeOutExpo(x) {
  return x === 1 ? 1 : 1 - Math.pow(2, -10 * x);
}

/* ══════════════════════════════════════
   11. PRICING TOGGLE
══════════════════════════════════════ */
function initPricingToggle() {
  const monthlyBtn = document.getElementById('pt-monthly');
  const annualBtn = document.getElementById('pt-annual');
  const monthlyPrices = document.querySelectorAll('.monthly-price');
  const annualPrices = document.querySelectorAll('.annual-price');

  if (!monthlyBtn || !annualBtn) return;

  function showPrices(plan) {
    if (plan === 'monthly') {
      monthlyBtn.classList.add('active');
      annualBtn.classList.remove('active');
      monthlyPrices.forEach(p => p.classList.remove('hidden'));
      annualPrices.forEach(p => p.classList.add('hidden'));
    } else {
      annualBtn.classList.add('active');
      monthlyBtn.classList.remove('active');
      annualPrices.forEach(p => p.classList.remove('hidden'));
      monthlyPrices.forEach(p => p.classList.add('hidden'));
    }
  }

  monthlyBtn.addEventListener('click', () => showPrices('monthly'));
  annualBtn.addEventListener('click', () => showPrices('annual'));
}

/* ══════════════════════════════════════
   12. COPY CODE BUTTON
══════════════════════════════════════ */
function initCopyCode() {
  const copyBtn = document.getElementById('copyCode');
  const codeBlock = document.querySelector('.code-body code');

  if (!copyBtn || !codeBlock) return;

  copyBtn.addEventListener('click', async () => {
    const text = codeBlock.textContent;
    try {
      await navigator.clipboard.writeText(text);
      copyBtn.textContent = '✓ Copied!';
      copyBtn.style.color = '#00E676';
      copyBtn.style.borderColor = 'rgba(0,230,118,0.4)';
      setTimeout(() => {
        copyBtn.textContent = 'Copy';
        copyBtn.style.color = '';
        copyBtn.style.borderColor = '';
      }, 2500);
    } catch (err) {
      console.error('Copy failed:', err);
      copyBtn.textContent = 'Failed';
      setTimeout(() => copyBtn.textContent = 'Copy', 2000);
    }
  });
}

/* ══════════════════════════════════════
   13. BACK TO TOP
══════════════════════════════════════ */
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 500);
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ══════════════════════════════════════
   14. MAGNETIC BUTTONS (hover effect)
══════════════════════════════════════ */
function initMagneticButtons() {
  const magnetics = document.querySelectorAll('.btn-primary, .btn-cta-primary, .btn-signup');

  magnetics.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      const strength = 0.2;

      btn.style.transform = `translate(${x * strength}px, ${y * strength}px) translateY(-2px)`;
    });

    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });
}

/* ══════════════════════════════════════
   15. PAGE LOAD ANIMATION
══════════════════════════════════════ */
function initPageLoadAnimation() {
  // Add announcement bar height to body padding
  const bar = document.getElementById('announcementBar');
  const navbar = document.getElementById('navbar');

  function updateNavOffset() {
    const barH = bar ? bar.offsetHeight : 0;
    if (navbar) {
      navbar.style.top = barH + 'px';
    }
  }

  updateNavOffset();
  window.addEventListener('resize', updateNavOffset, { passive: true });

  // Hero scroll parallax observer
  document.querySelectorAll('.hero-gradient-orb').forEach((orb, i) => {
    orb.style.willChange = 'transform';
  });
}

/* ══════════════════════════════════════
   16. PARALLAX SCROLL EFFECT
══════════════════════════════════════ */
function initParallax() {
  const heroOrbs = document.querySelectorAll('.hero-gradient-orb');

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;

    heroOrbs.forEach((orb, i) => {
      const speed = (i + 1) * 0.15;
      orb.style.transform = `translate(0, ${scrollY * speed}px)`;
    });

    // 3D card scroll tilt
    const dashboard = document.getElementById('heroDashboard');
    if (dashboard) {
      const rect = dashboard.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        const progress = 1 - (rect.top / window.innerHeight);
        dashboard.style.transform = `perspective(1000px) rotateY(${-8 + progress * 4}deg) rotateX(${4 - progress * 2}deg)`;
      }
    }
  }, { passive: true });
}

/* ══════════════════════════════════════
   17. ANIMATED CHART BARS (Dashboard)
══════════════════════════════════════ */
function animateChartBars() {
  const bars = document.querySelectorAll('.chart-bar');
  bars.forEach((bar, i) => {
    bar.style.height = '0';
    setTimeout(() => {
      bar.style.transition = `height 0.6s cubic-bezier(0.4,0,0.2,1) ${i * 80}ms`;
      bar.style.height = bar.style.getPropertyValue('--h') || '50%';
    }, 500 + i * 80);
  });
}

// Trigger bar animation when hero is in view
const heroObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      setTimeout(animateChartBars, 800);
      heroObserver.disconnect();
    }
  });
}, { threshold: 0.3 });

const hero = document.getElementById('hero');
if (hero) heroObserver.observe(hero);

/* ══════════════════════════════════════
   18. TRANSACTION TICKER
══════════════════════════════════════ */
(function initTransactionTicker() {
  const transactions = document.querySelectorAll('.dash-tx');
  if (!transactions.length) return;

  const amounts = ['+₹2,499', '+₹8,750', '+₹1,200', '+₹4,320', '+₹12,800', '+₹850', '+₹6,500'];
  const names = ['UPI Payment', 'Card Transaction', 'Payment Link', 'Net Banking', 'EMI Transaction', 'Wallet Pay', 'POS Sale'];
  const times = ['Just now', '1m ago', '2m ago', '3m ago', '4m ago', '5m ago'];

  let tick = 0;

  setInterval(() => {
    const idx = tick % transactions.length;
    const tx = transactions[idx];

    // Flash animation
    tx.style.transition = 'background 0.3s ease';
    tx.style.background = 'rgba(82,143,240,0.1)';

    const nameEl = tx.querySelector('.tx-name');
    const methodEl = tx.querySelector('.tx-method');
    const amountEl = tx.querySelector('.tx-amount');

    if (nameEl) nameEl.textContent = names[Math.floor(Math.random() * names.length)];
    if (methodEl) methodEl.textContent = `UPI · ${times[0]}`;
    if (amountEl) amountEl.textContent = amounts[Math.floor(Math.random() * amounts.length)];

    setTimeout(() => {
      tx.style.background = '';
    }, 500);

    tick++;
  }, 3500);
})();

/* ══════════════════════════════════════
   19. RIPPLE EFFECT (Buttons)
══════════════════════════════════════ */
(function initRipple() {
  const rippleTargets = document.querySelectorAll('.btn-primary, .btn-cta-primary, .pc-btn-featured, .btn-signup');

  rippleTargets.forEach(btn => {
    btn.style.position = 'relative';
    btn.style.overflow = 'hidden';

    btn.addEventListener('click', function(e) {
      const rect = this.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const ripple = document.createElement('span');
      const size = Math.max(rect.width, rect.height) * 2;

      ripple.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        left: ${x - size/2}px;
        top: ${y - size/2}px;
        background: rgba(255,255,255,0.3);
        border-radius: 50%;
        transform: scale(0);
        animation: rippleAnim 0.6s linear;
        pointer-events: none;
      `;

      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  });

  // Add ripple keyframe
  if (!document.getElementById('rippleStyle')) {
    const style = document.createElement('style');
    style.id = 'rippleStyle';
    style.textContent = `
      @keyframes rippleAnim {
        to { transform: scale(1); opacity: 0; }
      }
    `;
    document.head.appendChild(style);
  }
})();

/* ══════════════════════════════════════
   20. SMOOTH SCROLL (Nav links)
══════════════════════════════════════ */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href === '#' || !href) return;

      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();
      const navHeight = document.getElementById('navbar')?.offsetHeight || 72;
      const barHeight = document.getElementById('announcementBar')?.offsetHeight || 0;
      const targetTop = target.getBoundingClientRect().top + window.scrollY - navHeight - barHeight - 20;

      window.scrollTo({ top: targetTop, behavior: 'smooth' });
    });
  });
})();

/* ══════════════════════════════════════
   21. HOVER CARD 3D TILT (Feature cards)
══════════════════════════════════════ */
(function initCardTilt() {
  const cards = document.querySelectorAll('.bento-card, .testimonial-card, .pricing-card');

  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;

      card.style.transform = `
        perspective(800px)
        rotateY(${x * 8}deg)
        rotateX(${-y * 8}deg)
        translateZ(8px)
        translateY(-4px)
      `;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.transition = 'transform 0.5s cubic-bezier(0.4,0,0.2,1)';
      setTimeout(() => card.style.transition = '', 500);
    });
  });
})();

/* ══════════════════════════════════════
   22. CHART BAR INTERACTION
══════════════════════════════════════ */
(function initChartInteraction() {
  const bars = document.querySelectorAll('.chart-bar');
  bars.forEach(bar => {
    bar.addEventListener('mouseenter', () => {
      bars.forEach(b => b.classList.remove('active'));
      bar.classList.add('active');
    });
  });
})();

/* ══════════════════════════════════════
   23. PERFORMANCE METRIC (Live update)
══════════════════════════════════════ */
(function initLiveMetric() {
  const metricVal = document.querySelector('.dash-metric-value');
  if (!metricVal) return;

  let baseAmount = 482341;
  setInterval(() => {
    const increment = Math.floor(Math.random() * 5000) + 500;
    baseAmount += increment;
    const formatted = '₹' + (baseAmount / 100000).toFixed(2) + 'L';
    const changeEl = metricVal.querySelector('.dash-metric-change');

    // Update value display
    const displayText = `₹${baseAmount.toLocaleString('en-IN')}`;
    metricVal.childNodes.forEach(node => {
      if (node.nodeType === Node.TEXT_NODE) {
        node.textContent = displayText;
      }
    });
    if (changeEl) changeEl.textContent = '+' + (18 + Math.random() * 3).toFixed(1) + '%';
  }, 4000);
})();

/* ══════════════════════════════════════
   UTILITY FUNCTIONS
══════════════════════════════════════ */
function debounce(fn, delay) {
  let timer;
  return function(...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}

/* ══════════════════════════════════════
   24. LOGO SCROLL PAUSE ON HOVER
══════════════════════════════════════ */
(function() {
  const slide = document.getElementById('logoSlide');
  if (!slide) return;

  slide.addEventListener('mouseenter', () => {
    slide.style.animationPlayState = 'paused';
  });
  slide.addEventListener('mouseleave', () => {
    slide.style.animationPlayState = 'running';
  });
})();

/* ══════════════════════════════════════
   25. ACTIVE NAV LINK (scroll spy)
══════════════════════════════════════ */
(function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(link => {
          link.parentElement.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.parentElement.classList.add('active');
          }
        });
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(s => observer.observe(s));
})();

console.log('%c🚀 Razorpay Clone Loaded!', 'color: #528FF0; font-size: 14px; font-weight: bold;');
console.log('%cBuilt with ❤️ using HTML, CSS & Vanilla JS', 'color: #00C2FF; font-size: 12px;');
