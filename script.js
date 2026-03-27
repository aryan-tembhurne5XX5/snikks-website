/* ================================================================
   SNIKKS V2 — AWARD-LEVEL JAVASCRIPT
   GSAP + ScrollTrigger + Lenis Smooth Scroll
   ================================================================ */

'use strict';

// ════════════════════════════════════════════════
// REGISTER GSAP PLUGINS
// ════════════════════════════════════════════════
gsap.registerPlugin(ScrollTrigger, TextPlugin);

// ════════════════════════════════════════════════
// FLAVOR SYSTEM
// ════════════════════════════════════════════════
const FLAVORS = {
  tomato: {
    name: 'Tomato Twist', tagline: 'The Tangy Icon',
    desc: 'Bold tomato meets the crunch of premium banana chips. Every bite is a burst of India\'s favourite flavour — reimagined.',
    badges: ['🍅 Tomato Twist', 'No Palm Oil', 'Gluten Free'],
    crunch: 90, emoji: '🍅',
    heroBg: 'radial-gradient(ellipse at 70% 50%, rgba(229,57,53,0.28) 0%, transparent 60%), var(--dark)',
    heroImg: 'Photos/clean/tomato_twist_pack.png',
  },
  mint: {
    name: 'Mint Masala', tagline: 'The Cool One',
    desc: 'Fresh mint kissing crunchy banana goodness. Refreshing, bold, and alive — like your snack just woke up.',
    badges: ['🌿 Mint Fresh', 'No Palm Oil', 'Gluten Free'],
    crunch: 75, emoji: '🌿',
    heroBg: 'radial-gradient(ellipse at 70% 50%, rgba(124,179,66,0.28) 0%, transparent 60%), var(--dark)',
    heroImg: 'Photos/clean/pack_mint_v2.png',
  },
  cocktail: {
    name: 'Cocktail Masala', tagline: 'The Party Starter',
    desc: 'Boldly spiced, wildly addictive. Cocktail Masala is your go-to for epic moments and unforgettable crunches.',
    badges: ['🎉 Party Mix', 'No Palm Oil', 'Gluten Free'],
    crunch: 100, emoji: '🎉',
    heroBg: 'radial-gradient(ellipse at 70% 50%, rgba(142,36,170,0.28) 0%, transparent 60%), var(--dark)',
    heroImg: 'Photos/clean/pack_cocktail_v2.png',
  },
  cream: {
    name: 'Cream Onion', tagline: 'The Crowd Pleaser',
    desc: 'Smooth cream meets zesty onion in perfect harmony. The flavour everyone loves — intensified.',
    badges: ['🧅 Cream & Onion', 'No Palm Oil', 'Gluten Free'],
    crunch: 85, emoji: '🧅',
    heroBg: 'radial-gradient(ellipse at 70% 50%, rgba(251,140,0,0.28) 0%, transparent 60%), var(--dark)',
    heroImg: 'Photos/clean/pack_cream_v2.png',
  },
  rasila: {
    name: 'Tomato Rasila', tagline: 'The Spicy Classic',
    desc: 'A bolder, spicier tomato experience with authentic Indian spice mix. Classic Snikks — turned up to eleven.',
    badges: ['🌶️ Rasila Spice', 'No Palm Oil', 'Gluten Free'],
    crunch: 95, emoji: '🌶️',
    heroBg: 'radial-gradient(ellipse at 70% 50%, rgba(183,28,28,0.30) 0%, transparent 60%), var(--dark)',
    heroImg: 'Photos/clean/pack_tomato_rasila.png',
  },
};

let currentFlavor = 'tomato';

function setFlavor(flavor) {
  if (flavor === currentFlavor) return;
  currentFlavor = flavor;

  // Apply to body
  document.body.dataset.flavor = flavor;

  // Update hero gradient
  const hg = document.getElementById('heroGradient');
  if (hg) hg.style.cssText = `position:absolute;inset:0;z-index:0;background:${FLAVORS[flavor].heroBg};transition:background 0.8s`;

  // Update hero product image
  const heroImg = document.getElementById('heroProductImg');
  if (heroImg && FLAVORS[flavor].heroImg) {
    gsap.to(heroImg, { opacity: 0, scale: 0.9, duration: 0.25, ease: 'power2.in',
      onComplete: () => {
        heroImg.src = FLAVORS[flavor].heroImg;
        gsap.to(heroImg, { opacity: 1, scale: 1, duration: 0.4, ease: 'back.out(1.5)' });
      }
    });
  }

  // Update product display
  updateProductDisplay(flavor);

  // Re-draw canvas particles
  if (window._heroCanvasInit) window._heroCanvasInit(flavor);

  // Pulse the flavor badge glows
  gsap.to('.nav-cta-btn', { scale: 1.08, duration: 0.2, yoyo: true, repeat: 1, ease: 'back.out' });

  // Animate flavor tab slide
  document.querySelectorAll('.ftab').forEach(t => t.classList.remove('active'));
  const tab = document.querySelector(`[data-flavor="${flavor}"]`);
  if (tab) tab.classList.add('active');
}

// ════════════════════════════════════════════════
// LOADER
// ════════════════════════════════════════════════
function initLoader() {
  const loader = document.getElementById('loader');
  const fill   = document.getElementById('loaderFill');
  const logo   = document.getElementById('loaderLogo');
  const tag    = document.getElementById('loaderTagline');
  const rain   = document.getElementById('loaderChips');

  document.body.style.overflow = 'hidden';

  // Create falling chips
  const emojis = ['🍌', '🍟', '⚡', '✨', '🌿', '💥', '🔥'];
  for (let i = 0; i < 18; i++) {
    const span = document.createElement('span');
    span.className = 'falling-chip';
    span.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    span.style.cssText = `
      left: ${Math.random() * 100}%;
      animation-duration: ${1.2 + Math.random() * 1.2}s;
      animation-delay: ${Math.random() * 1.2}s;
      font-size: ${1.2 + Math.random() * 1.8}rem;
    `;
    rain.appendChild(span);
  }

  const tl = gsap.timeline();
  tl
    .from(logo, { opacity: 0, scale: 0.6, duration: 0.8, ease: 'back.out(1.7)' })
    .to(fill,   { width: '100%', duration: 1.6, ease: 'power2.inOut' }, '-=0.3')
    .from(tag,  { opacity: 0, y: 10, duration: 0.5 }, '-=1.2')
    .to(loader, {
      yPercent: -100, duration: 0.9, ease: 'power4.inOut',
      delay: 0.3,
      onComplete: () => {
        loader.style.display = 'none';
        document.body.style.overflow = '';
        initSite();
      }
    });
}

// ════════════════════════════════════════════════
// LENIS SMOOTH SCROLL
// ════════════════════════════════════════════════
function initLenis() {
  const lenis = new Lenis({
    duration: 1.3,
    easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smooth: true,
    smoothTouch: false,
  });

  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);

  // Sync Lenis with GSAP ScrollTrigger
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(time => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  window._lenis = lenis;
  return lenis;
}

// ════════════════════════════════════════════════
// HERO CANVAS PARTICLES
// ════════════════════════════════════════════════
function initHeroCanvas() {
  const canvas  = document.getElementById('heroCanvas');
  const ctx     = canvas.getContext('2d');
  let particles = [];
  let W, H;

  const flavorColors = {
    tomato:   ['229,57,53', '192,57,43', '245,200,66'],
    mint:     ['124,179,66', '85,139,47', '245,200,66'],
    cocktail: ['142,36,170', '106,27,154', '245,200,66'],
    cream:    ['251,140,0', '230,81,0', '245,200,66'],
    rasila:   ['183,28,28', '127,0,0', '245,100,50'],
  };

  function resize() {
    W = canvas.width  = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize, { passive: true });

  function createParticle(flavor) {
    const cols = flavorColors[flavor] || flavorColors.tomato;
    const col  = cols[Math.floor(Math.random() * cols.length)];
    return {
      x: Math.random() * W, y: Math.random() * H,
      r: 1.5 + Math.random() * 3,
      vx: (Math.random() - 0.5) * 0.4,
      vy: -0.2 - Math.random() * 0.5,
      alpha: 0.3 + Math.random() * 0.5,
      col,
    };
  }

  function resetParticles(flavor) {
    particles = Array.from({ length: 55 }, () => createParticle(flavor));
  }
  resetParticles(currentFlavor);

  function animate() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => {
      p.x += p.vx; p.y += p.vy;
      p.alpha -= 0.0008;
      if (p.y < -20 || p.alpha <= 0) {
        Object.assign(p, createParticle(currentFlavor));
        p.y = H + 10;
      }
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${p.col},${p.alpha})`;
      ctx.fill();
    });
    requestAnimationFrame(animate);
  }
  animate();

  window._heroCanvasInit = (flavor) => {
    resetParticles(flavor);
  };
}

// ════════════════════════════════════════════════
// CUSTOM CURSOR
// ════════════════════════════════════════════════
function initCursor() {
  if (window.innerWidth <= 768) return;
  const cursor  = document.getElementById('cursor');
  const trail   = document.getElementById('cursorTrail');
  let mouseX = 0, mouseY = 0;
  let trailX = 0, trailY = 0;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX; mouseY = e.clientY;
    gsap.to(cursor, { left: mouseX, top: mouseY, duration: 0.1, ease: 'none' });
  });

  function animateTrail() {
    trailX += (mouseX - trailX) * 0.14;
    trailY += (mouseY - trailY) * 0.14;
    gsap.set(trail, { left: trailX, top: trailY });
    requestAnimationFrame(animateTrail);
  }
  animateTrail();

  document.querySelectorAll('a, button, .product-card, .jstep, .pillar, .hbadge').forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('hovering'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('hovering'));
  });
}

// ════════════════════════════════════════════════
// NAV
// ════════════════════════════════════════════════
function initNav() {
  const nav       = document.getElementById('nav');
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');

  ScrollTrigger.create({
    start: 100,
    onEnter: () => nav.classList.add('scrolled'),
    onLeaveBack: () => nav.classList.remove('scrolled'),
  });

  hamburger?.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    const [s1, s2, s3] = hamburger.querySelectorAll('span');
    if (open) {
      gsap.to(s1, { rotate: 45, y: 7, duration: 0.3, ease: 'power3' });
      gsap.to(s2, { opacity: 0, duration: 0.15 });
      gsap.to(s3, { rotate: -45, y: -7, duration: 0.3, ease: 'power3' });
    } else {
      gsap.to([s1,s2,s3], { rotate: 0, y: 0, opacity: 1, duration: 0.3, ease: 'power3' });
    }
  });

  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      const [s1,s2,s3] = hamburger.querySelectorAll('span');
      gsap.to([s1,s2,s3], { rotate: 0, y: 0, opacity: 1, duration: 0.3 });
    });
  });

  // Active section highlight
  document.querySelectorAll('section[id]').forEach(sec => {
    ScrollTrigger.create({
      trigger: sec,
      start: 'top 60%',
      end: 'bottom 40%',
      onEnter: () => highlightNavLink(sec.id),
      onEnterBack: () => highlightNavLink(sec.id),
    });
  });
}

function highlightNavLink(id) {
  document.querySelectorAll('.nav-link').forEach(l => {
    l.classList.toggle('active', l.getAttribute('href') === `#${id}`);
  });
}

// ════════════════════════════════════════════════
// HERO ANIMATIONS
// ════════════════════════════════════════════════
function initHero() {
  const tl = gsap.timeline({ defaults: { ease: 'power4.out' }, delay: 0.2 });

  // Hero text entrance
  tl.to('#heroBadge',          { opacity: 1, y: 0, duration: 0.7 })
    .from('#h1l1',             { opacity: 0, y: 80, duration: 0.8 }, '-=0.3')
    .from('#h1l2',             { opacity: 0, y: 80, duration: 0.8 }, '-=0.55')
    .from('#h1l3',             { opacity: 0, y: 80, duration: 0.8 }, '-=0.55')
    .to('#heroDesc',           { opacity: 1, y: 0, duration: 0.7 }, '-=0.4')
    .to('#heroActions',        { opacity: 1, y: 0, duration: 0.7 }, '-=0.4')
    .to('#heroTrust',          { opacity: 1, y: 0, duration: 0.7 }, '-=0.3')
    .to('#heroProductWrap',    { opacity: 1, duration: 0.8, ease: 'back.out(1.3)' }, '-=0.8')
    .to(['#ol1','#ol2','#ol3'], { opacity: 1, x: 0, duration: 0.6, stagger: 0.15 }, '-=0.4')
    .to('#heroScrollHint',     { opacity: 1, duration: 0.5 }, '-=0.2');

  // Initial positions for orbit labels
  gsap.set(['#ol1','#ol2','#ol3'], { x: 30 });

  // Floating product image
  gsap.to('#heroProductImg', {
    y: -22, rotation: 3,
    duration: 3.2, ease: 'power1.inOut',
    yoyo: true, repeat: -1,
  });

  // Mouse parallax on hero
  let heroRect = { w: 0, h: 0 };
  const heroEl = document.querySelector('.hero');
  function updateHeroRect() {
    const r = heroEl?.getBoundingClientRect();
    if (r) heroRect = { w: r.width, h: r.height };
  }
  updateHeroRect();
  window.addEventListener('resize', updateHeroRect, { passive: true });

  document.addEventListener('mousemove', e => {
    const x = (e.clientX / heroRect.w - 0.5);
    const y = (e.clientY / heroRect.h - 0.5);
    gsap.to('#heroProductImg', { x: x * 28, duration: 1.2, ease: 'power2.out', overwrite: 'auto' });
    gsap.to('#heroProductGlow', { x: x * 40, y: y * 20, duration: 1.5, ease: 'power2.out', overwrite: 'auto' });
  });

  // Hero scroll zoom
  gsap.to('#heroProductImg', {
    scale: 0.75,
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1.5 },
    ease: 'none',
  });
}

// ════════════════════════════════════════════════
// WHY SNIKKS ANIMATIONS
// ════════════════════════════════════════════════
function initWhy() {
  // Eyebrow + h2
  gsap.from('#whyEye', { opacity: 0, y: 30, duration: 0.7, ease: 'power3.out',
    scrollTrigger: { trigger: '#why', start: 'top 75%' } });
  gsap.from('#whyH2 .split-line', { opacity: 0, y: 60, duration: 0.8, stagger: 0.15, ease: 'power4.out',
    scrollTrigger: { trigger: '#whyH2', start: 'top 80%' } });

  // Pillars stagger
  gsap.to(['#pillar1','#pillar2','#pillar3','#pillar4'], {
    opacity: 1, x: 0, duration: 0.8, stagger: 0.15, ease: 'power4.out',
    scrollTrigger: { trigger: '.why-pillars', start: 'top 80%' },
  });

  // Images
  gsap.to(['.wic-1','.wic-2','.wic-3'], {
    opacity: 1, x: 0, duration: 0.9, stagger: 0.18, ease: 'power4.out',
    scrollTrigger: { trigger: '.why-images', start: 'top 82%' },
  });
}

// ════════════════════════════════════════════════
// PRODUCTS / FLAVOR SWITCHER
// ════════════════════════════════════════════════
const FLAVOR_ORDER = ['tomato', 'mint', 'cocktail', 'cream', 'rasila'];
const CRUNCH_LEVELS = { tomato: 90, mint: 75, cocktail: 100, cream: 85, rasila: 95 };

function updateProductDisplay(flavor) {
  const data = FLAVORS[flavor];

  // Swap images
  document.querySelectorAll('.pd-image').forEach(img => {
    img.classList.toggle('active', img.dataset.flavor === flavor);
  });

  // Update text with GSAP
  gsap.to('#pdInfo', {
    opacity: 0, y: -15, duration: 0.25, ease: 'power2.in',
    onComplete: () => {
      document.getElementById('pdiName').textContent    = data.name;
      document.getElementById('pdiTagline').textContent = data.tagline;
      document.getElementById('pdiDesc').textContent    = data.desc;

      const badgesEl = document.getElementById('pdiBadges');
      badgesEl.innerHTML = data.badges.map(b => `<span>${b}</span>`).join('');

      const fill = document.getElementById('cmFill');
      gsap.to(fill, { width: data.crunch + '%', duration: 0.8, ease: 'power3.out' });

      const val = document.getElementById('cmVal');
      const fires = Math.round(data.crunch / 20);
      val.textContent = '🔥'.repeat(fires);

      // Transition blob
      document.getElementById('productBlob').style.cssText = '';

      gsap.to('#pdInfo', { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' });
    },
  });

  // Flip product blob color
  gsap.to('.product-blob', { opacity: 0, duration: 0.3, yoyo: true, repeat: 1 });
}

function initProducts() {
  // Eyebrow + h2
  gsap.from('#prodEye', { opacity: 0, y: 30, duration: 0.7, ease: 'power3.out',
    scrollTrigger: { trigger: '#products', start: 'top 75%' } });
  gsap.from('#prodH2 .split-line', { opacity: 0, y: 60, duration: 0.8, stagger: 0.15, ease: 'power4.out',
    scrollTrigger: { trigger: '#prodH2', start: 'top 80%' } });

  // Tabs
  gsap.to('#flavorTabs', {
    opacity: 1, y: 0, duration: 0.8, ease: 'power4.out',
    scrollTrigger: { trigger: '#flavorTabs', start: 'top 85%' },
  });

  // Product stage
  gsap.to('#productStage', {
    opacity: 1, y: 0, duration: 1, ease: 'power4.out',
    scrollTrigger: { trigger: '#productStage', start: 'top 82%' },
    onComplete: () => {
      gsap.to('.product-fan-wrap', { opacity: 1, y: 0, scale: 1, duration: 0.7, ease: 'back.out(1.2)' });
      document.querySelector('.product-fan-wrap').classList.add('visible');
    },
  });

  // Tab clicks
  document.querySelectorAll('.ftab').forEach(tab => {
    tab.addEventListener('click', () => {
      const flavor = tab.dataset.flavor;
      setFlavor(flavor);

      // Ripple animation on tab
      gsap.from(tab, { scale: 0.92, duration: 0.3, ease: 'back.out(2)' });

      // Change background of light section
      const products = document.getElementById('products');
      products.style.transition = 'background 0.5s';
    });
  });

  // Product image hover 3D tilt
  const imgWrap = document.getElementById('pdImageWrap');
  if (imgWrap) {
    imgWrap.addEventListener('mousemove', e => {
      const rect  = imgWrap.getBoundingClientRect();
      const x     = (e.clientX - rect.left) / rect.width  - 0.5;
      const y     = (e.clientY - rect.top)  / rect.height - 0.5;
      gsap.to('.pd-image.active', {
        rotateY: x * 20, rotateX: -y * 15,
        duration: 0.5, ease: 'power2.out',
        transformPerspective: 800,
      });
    });
    imgWrap.addEventListener('mouseleave', () => {
      gsap.to('.pd-image.active', {
        rotateY: 0, rotateX: 0, duration: 0.7, ease: 'elastic.out(1, 0.5)',
      });
    });
  }
}

// ════════════════════════════════════════════════
// FOUNDER / TIMELINE
// ════════════════════════════════════════════════
function initFounder() {
  gsap.from('#founderEye', { opacity: 0, y: 30, duration: 0.7,
    scrollTrigger: { trigger: '#founder', start: 'top 75%' } });
  gsap.from('#founderH2 .split-line', { opacity: 0, y: 60, duration: 0.8, stagger: 0.15,
    scrollTrigger: { trigger: '#founderH2', start: 'top 80%' } });

  // Timeline line fill
  gsap.to('#timelineFill', {
    height: '100%', duration: 2.5, ease: 'none',
    scrollTrigger: { trigger: '.timeline', start: 'top 80%', end: 'bottom 50%', scrub: 1 },
  });

  // Timeline items
  const tlItems = ['#tl1','#tl2','#tl3','#tl4','#tl5'];
  tlItems.forEach((id, i) => {
    const isRight = i % 2 !== 0;
    gsap.to(id, {
      opacity: 1, x: 0, duration: 0.8, ease: 'power4.out',
      scrollTrigger: { trigger: id, start: 'top 85%' },
    });
    gsap.set(id, { opacity: 0, x: isRight ? 40 : -40 });
  });

  // Quote
  gsap.to('#founderQuote', {
    opacity: 1, y: 0, duration: 0.9, ease: 'power4.out',
    scrollTrigger: { trigger: '#founderQuote', start: 'top 85%' },
  });
  gsap.set('#founderQuote', { opacity: 0, y: 30 });
}

// ════════════════════════════════════════════════
// FARM TO PACK — HORIZONTAL SCROLL
// ════════════════════════════════════════════════
function initJourney() {
  const steps  = document.querySelectorAll('.jstep');
  const inner  = document.getElementById('journeyInner');
  const spacer = document.getElementById('journeySpacer');
  const fill   = document.getElementById('jpFill');
  const sticky = document.querySelector('.journey-sticky');

  if (!inner || !spacer || !sticky) return;

  // Make the section sticky-scroll for the horizontal track
  const trackW = inner.scrollWidth - document.querySelector('.journey-track').clientWidth + 64;
  spacer.style.height = trackW + sticky.offsetHeight + 'px';
  spacer.style.display = 'block';

  // Relative pin doesn't work with Lenis on this pattern — use GSAP pin
  const journeySection = document.getElementById('journey');
  journeySection.style.position = 'relative';

  ScrollTrigger.create({
    trigger: journeySection,
    start: 'top top',
    end: `+=${trackW}`,
    pin: sticky,
    anticipatePin: 1,
    onUpdate: self => {
      const p = self.progress;
      gsap.set(inner, { x: -p * trackW });
      gsap.set(fill, { width: (p * 100) + '%' });

      // Reveal steps as they come in
      const stepIdx = Math.floor(p * steps.length);
      steps.forEach((s, i) => {
        if (i <= stepIdx) {
          gsap.to(s, { opacity: 1, x: 0, scale: 1, duration: 0.6, ease: 'power3.out', overwrite: 'auto' });
        }
      });
    },
  });
}

// ════════════════════════════════════════════════
// HEALTH ANIMATIONS
// ════════════════════════════════════════════════
function initHealth() {
  gsap.from('#healthEye', { opacity: 0, y: 30, duration: 0.7,
    scrollTrigger: { trigger: '#health', start: 'top 75%' } });
  gsap.from('#healthH2 .split-line', { opacity: 0, y: 60, duration: 0.8, stagger: 0.15,
    scrollTrigger: { trigger: '#healthH2', start: 'top 80%' } });
  gsap.from('#healthPara', { opacity: 0, y: 30, duration: 0.8,
    scrollTrigger: { trigger: '#healthPara', start: 'top 85%' } });

  // Ingredient image
  gsap.to('#healthIngrImg', {
    opacity: 1, x: 0, scale: 1, duration: 1, ease: 'power4.out',
    scrollTrigger: { trigger: '#healthIngrImg', start: 'top 85%' },
  });

  // Health badges stagger
  const badges = ['#hb1','#hb2','#hb3','#hb4','#hb5','#hb6'];
  gsap.to(badges, {
    opacity: 1, y: 0, scale: 1, duration: 0.6, stagger: 0.12, ease: 'back.out(1.5)',
    scrollTrigger: { trigger: '#healthBadgesGrid', start: 'top 82%' },
  });
}

// ════════════════════════════════════════════════
// VISION ANIMATIONS
// ════════════════════════════════════════════════
function initVision() {
  gsap.from('#visionEye', { opacity: 0, y: 20, duration: 0.7,
    scrollTrigger: { trigger: '#vision', start: 'top 70%' } });

  const lines = ['#vsl1','#vsl2','#vsl3','#vsl4','#vsl5'];
  gsap.to(lines, {
    opacity: 1, y: 0, duration: 0.9, stagger: 0.18, ease: 'power4.out',
    scrollTrigger: { trigger: '#visionStatement', start: 'top 75%' },
  });

  // Hover to highlight lines
  lines.forEach(id => {
    const el = document.querySelector(id);
    if (!el) return;
    el.addEventListener('mouseenter', () => {
      gsap.to(el, { color: 'var(--white)', x: 10, duration: 0.3, ease: 'power2' });
    });
    el.addEventListener('mouseleave', () => {
      const isAccent = el.classList.contains('vs-accent');
      gsap.to(el, { color: isAccent ? 'var(--fl-primary)' : 'rgba(255,255,255,0.35)', x: 0, duration: 0.4 });
    });
  });

  // Stats counter
  gsap.to('#visionStats', {
    opacity: 1, y: 0, duration: 0.9, ease: 'power4.out',
    scrollTrigger: { trigger: '#visionStats', start: 'top 82%' },
    onComplete: animateCounters,
  });
  gsap.set('#visionStats', { opacity: 0, y: 30 });

  gsap.to('#visionFlags', {
    opacity: 1, y: 0, duration: 0.8, ease: 'power4.out',
    scrollTrigger: { trigger: '#visionFlags', start: 'top 88%' },
  });
  gsap.set('#visionFlags', { opacity: 0, y: 20 });
}

function animateCounters() {
  document.querySelectorAll('.vstat-num').forEach(el => {
    const target = +el.dataset.target;
    const start  = +el.textContent;
    const duration = 2;
    const startTime = performance.now();

    function update(now) {
      const t = Math.min((now - startTime) / (duration * 1000), 1);
      const ease = 1 - Math.pow(1 - t, 3);
      el.textContent = Math.round(start + (target - start) * ease);
      if (t < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  });
}

// ════════════════════════════════════════════════
// CTA ANIMATIONS
// ════════════════════════════════════════════════
function initCTA() {
  const tl = gsap.timeline({
    scrollTrigger: { trigger: '#cta', start: 'top 70%' }
  });
  tl.to('#ctaContent .cta-product-float', { opacity: 1, y: 0, scale: 1, duration: 0.9, ease: 'back.out(1.3)' })
    .to('#ctaH2',   { opacity: 1, y: 0, duration: 0.8, ease: 'power4.out' }, '-=0.4')
    .to('#ctaSub',  { opacity: 1, y: 0, duration: 0.7 }, '-=0.4')
    .to('#ctaBtns', { opacity: 1, y: 0, duration: 0.7 }, '-=0.3')
    .to('#ctaMeta', { opacity: 1, y: 0, duration: 0.6 }, '-=0.2');

  // Fan image float
  gsap.to('.cta-fan-img', {
    y: -18, duration: 3, ease: 'power1.inOut', yoyo: true, repeat: -1,
  });
}

// ════════════════════════════════════════════════
// CRUNCH SOUND EFFECT
// ════════════════════════════════════════════════
function initCrunchSound() {
  // Web Audio API — tiny crunch synthesized
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) return;

  let ctx = null;

  function playcrunch() {
    if (!ctx) ctx = new AudioContext();
    const buf = ctx.createBuffer(1, ctx.sampleRate * 0.08, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < data.length; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / data.length, 2);
    }
    const src = ctx.createBufferSource();
    const filter = ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.value = 1800;
    src.buffer = buf;
    src.connect(filter);
    filter.connect(ctx.destination);
    src.start();
  }

  document.querySelectorAll('.ftab, .btn, .pillar').forEach(el => {
    el.addEventListener('mouseenter', () => {
      try { playcrunch(); } catch(e) {}
    });
  });
}

// ════════════════════════════════════════════════
// PARALLAX MARQUEE TILT
// ════════════════════════════════════════════════
function initMarquee() {
  document.addEventListener('scroll', () => {}, { passive: true });

  ScrollTrigger.create({
    trigger: '.marquee-section',
    start: 'top bottom',
    end: 'bottom top',
    onUpdate: self => {
      const direction = self.direction === 1 ? 1 : -1;
      gsap.to('.marquee-inner', { timeScale: 1 + Math.abs(self.getVelocity() / 3000), duration: 0.5, overwrite: 'auto' });
    },
  });

  // Reverse marquee on scroll up
  window.addEventListener('wheel', e => {
    const inner = document.querySelector('.marquee-inner');
    if (!inner) return;
    if (e.deltaY < 0) {
      inner.style.animationDirection = 'reverse';
    } else {
      inner.style.animationDirection = 'normal';
    }
  }, { passive: true });
}

// ════════════════════════════════════════════════
// WHY IMAGES STICKY PARALLAX
// ════════════════════════════════════════════════
function initWhyParallax() {
  gsap.to('.wic-1', { y: -40, scrollTrigger: { trigger: '.why', start: 'top bottom', end: 'bottom top', scrub: 1.5 } });
  gsap.to('.wic-2', { y: -25, scrollTrigger: { trigger: '.why', start: 'top bottom', end: 'bottom top', scrub: 1.8 } });
  gsap.to('.wic-3', { y: -60, scrollTrigger: { trigger: '.why', start: 'top bottom', end: 'bottom top', scrub: 2 } });
}

// ════════════════════════════════════════════════
// SMOOTH SCROLL: NAV LINKS
// ════════════════════════════════════════════════
function initSmoothScrollLinks() {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const target = document.querySelector(link.getAttribute('href'));
      if (target && window._lenis) {
        e.preventDefault();
        window._lenis.scrollTo(target, { offset: -80, duration: 1.6 });
      }
    });
  });
}

// ════════════════════════════════════════════════
// PAGE TRANSITION BETWEEN SECTIONS (color flash)
// ════════════════════════════════════════════════
function initSectionTransitions() {
  // Flavor hint changes when scrolling to products
  ScrollTrigger.create({
    trigger: '#products',
    start: 'top 60%',
    onEnter: () => setFlavor(currentFlavor),
  });
}

// ════════════════════════════════════════════════
// ENTRY POINT: initSite (called after loader)
// ════════════════════════════════════════════════
function initSite() {
  const lenis = initLenis();

  initCursor();
  initNav();
  initHeroCanvas();
  initHero();
  initWhy();
  initWhyParallax();
  initProducts();
  initFounder();
  initJourney();
  initHealth();
  initVision();
  initCTA();
  initMarquee();
  initCrunchSound();
  initSmoothScrollLinks();
  initSectionTransitions();

  // Refresh ScrollTrigger after everything initialized
  setTimeout(() => {
    ScrollTrigger.refresh();
  }, 200);
}

// ════════════════════════════════════════════════
// BOOT
// ════════════════════════════════════════════════
window.addEventListener('DOMContentLoaded', () => {
  initLoader();
});

// ════════════════════════════════════════════════
// GLOBAL RESIZE HANDLER
// ════════════════════════════════════════════════
let resizeTimer;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    ScrollTrigger.refresh();
  }, 300);
}, { passive: true });

console.log('%c🍌 SNIKKS — Not Just Chips. A Crunch Revolution. 🍌', 'color:#E53935;font-size:1.2rem;font-weight:700;');
