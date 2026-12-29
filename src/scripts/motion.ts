import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let lenisInstance: Lenis | null = null;

function initSmoothScroll() {
  if (prefersReducedMotion) return;

  lenisInstance = new Lenis({
    lerp: 0.085,
    smoothWheel: true,
    syncTouch: false,
    touchMultiplier: 1.0,
    anchors: false,
  });

  lenisInstance.on('scroll', ScrollTrigger.update);

  const onTick = (time: number) => {
    lenisInstance?.raf(time * 1000);
  };
  gsap.ticker.add(onTick);
  gsap.ticker.lagSmoothing(0);

  // Smooth anchor scrolling preserving native focus and hash updates
  document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
      const targetId = anchor.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const targetEl = targetId === '#top' ? document.body : document.querySelector<HTMLElement>(targetId);
      if (!targetEl) return;

      event.preventDefault();
      if (lenisInstance) {
        lenisInstance.scrollTo(targetId === '#top' ? 0 : targetEl, {
          offset: targetId === '#top' ? 0 : -56,
          duration: 1.05,
        });
      } else {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }

      if (targetId !== '#top') {
        window.history.pushState(null, '', targetId);
      }
    });
  });
}

function initNav() {
  const nav = document.querySelector<HTMLElement>('[data-site-nav]');
  if (!nav) return;

  const updateNavState = () => {
    const y = window.scrollY;
    nav.classList.toggle('is-scrolled', y > 24);
    nav.classList.toggle('is-hidden', y > 60);
  };
  updateNavState();
  window.addEventListener('scroll', updateNavState, { passive: true });
  lenisInstance?.on('scroll', updateNavState);
}

function initMobileMenu() {
  const toggleBtn = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
  const drawer = document.querySelector<HTMLElement>('[data-mobile-drawer]');
  if (!toggleBtn || !drawer) return;

  const panel = drawer.querySelector<HTMLElement>('.mobile-drawer__panel');
  const closeTriggers = drawer.querySelectorAll<HTMLElement>('[data-menu-close]');
  const menuLinks = drawer.querySelectorAll<HTMLElement>('[data-menu-link]');
  let lastFocused: HTMLElement | null = null;
  let isOpen = false;

  const getFocusable = () =>
    Array.from(
      drawer.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
    );

  const openMenu = () => {
    if (isOpen) return;
    isOpen = true;
    lastFocused = document.activeElement as HTMLElement | null;
    drawer.hidden = false;
    toggleBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    lenisInstance?.stop();

    if (!prefersReducedMotion && panel) {
      gsap.fromTo(
        drawer,
        { opacity: 0 },
        { opacity: 1, duration: 0.32, ease: 'power2.out' }
      );
      gsap.fromTo(
        panel.querySelectorAll('.mobile-drawer__link, .mobile-drawer__footer'),
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.48, stagger: 0.05, ease: 'power3.out', delay: 0.06 }
      );
    }

    const firstClose = drawer.querySelector<HTMLElement>('.mobile-drawer__close');
    firstClose?.focus();
  };

  const closeMenu = () => {
    if (!isOpen) return;
    isOpen = false;
    toggleBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    lenisInstance?.start();

    const finish = () => {
      drawer.hidden = true;
      lastFocused?.focus();
    };

    if (!prefersReducedMotion) {
      gsap.to(drawer, { opacity: 0, duration: 0.24, ease: 'power2.in', onComplete: finish });
    } else {
      finish();
    }
  };

  toggleBtn.addEventListener('click', openMenu);
  closeTriggers.forEach((el) => el.addEventListener('click', closeMenu));
  menuLinks.forEach((el) => el.addEventListener('click', closeMenu));

  document.addEventListener('keydown', (event) => {
    if (!isOpen) return;
    if (event.key === 'Escape') {
      closeMenu();
      return;
    }
    if (event.key === 'Tab') {
      const focusable = getFocusable();
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });
}

function initHeroEntrance() {
  if (prefersReducedMotion) return;

  const nav = document.querySelector<HTMLElement>('[data-site-nav]');
  const heroLines = document.querySelectorAll<HTMLElement>('[data-hero-line]');
  const support = document.querySelector<HTMLElement>('[data-hero-reveal="support"]');
  const cta = document.querySelector<HTMLElement>('[data-hero-reveal="cta"]');
  const scrollHint = document.querySelector<HTMLElement>('[data-hero-reveal="scroll"]');

  if (nav) gsap.set(nav, { opacity: 0, y: -10 });
  if (heroLines.length) gsap.set(heroLines, { opacity: 0, y: 24, filter: 'blur(6px)' });
  if (support) gsap.set(support, { opacity: 0, y: 14, filter: 'blur(4px)' });
  if (cta) gsap.set(cta, { opacity: 0, y: 12 });
  if (scrollHint) gsap.set(scrollHint, { opacity: 0, y: 8 });

  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  if (nav) {
    tl.to(nav, { opacity: 1, y: 0, duration: 0.72, clearProps: 'transform' }, 0.08);
  }
  if (heroLines.length) {
    tl.to(
      heroLines,
      {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        duration: 0.96,
        stagger: 0.08,
        clearProps: 'filter,transform',
      },
      0.16
    );
  }
  if (support) {
    tl.to(
      support,
      { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.85, clearProps: 'filter,transform' },
      0.48
    );
  }
  if (cta) {
    tl.to(cta, { opacity: 1, y: 0, duration: 0.76, clearProps: 'transform' }, 0.68);
  }
  if (scrollHint) {
    tl.to(scrollHint, { opacity: 1, y: 0, duration: 0.68, clearProps: 'transform' }, 0.94);
  }
}

function initScrollReveals() {
  if (prefersReducedMotion) return;

  // Line-based heading reveals
  document.querySelectorAll<HTMLElement>('[data-reveal="lines"]').forEach((heading) => {
    const lines = heading.querySelectorAll<HTMLElement>('.reveal-line');
    if (!lines.length) return;
    gsap.fromTo(
      lines,
      { opacity: 0, y: 22, filter: 'blur(6px)' },
      {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        duration: 0.92,
        stagger: 0.07,
        ease: 'power3.out',
        clearProps: 'filter,transform',
        scrollTrigger: {
          trigger: heading,
          start: 'top 88%',
          once: true,
        },
      }
    );
  });

  // Supporting fade-up elements
  document.querySelectorAll<HTMLElement>('[data-reveal="fade"]').forEach((el) => {
    gsap.fromTo(
      el,
      { opacity: 0, y: 12 },
      {
        opacity: 1,
        y: 0,
        duration: 0.78,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: el,
          start: 'top 90%',
          once: true,
        },
      }
    );
  });

  // Image dissolve reveal
  document.querySelectorAll<HTMLElement>('[data-reveal="image"]').forEach((el) => {
    gsap.fromTo(
      el,
      { opacity: 0.35 },
      {
        opacity: 1,
        duration: 1.05,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          once: true,
        },
      }
    );
  });

  // Restrained card staggers grouped by parent grid
  // Note: for .services__grid we animate opacity cleanly so inner CSS tilt/stagger transforms stay untouched
  document.querySelectorAll<HTMLElement>('.services__grid').forEach((grid) => {
    const cards = grid.querySelectorAll<HTMLElement>('[data-reveal="card"]');
    if (!cards.length) return;
    gsap.fromTo(
      cards,
      { opacity: 0 },
      {
        opacity: 1,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: grid,
          start: 'top 86%',
          once: true,
        },
      }
    );
  });

  const standardGrids = document.querySelectorAll<HTMLElement>('.pricing__grid, .work__grid');
  standardGrids.forEach((grid) => {
    const cards = grid.querySelectorAll<HTMLElement>('[data-reveal="card"]');
    if (!cards.length) return;
    gsap.fromTo(
      cards,
      { opacity: 0, y: 18 },
      {
        opacity: 1,
        y: 0,
        duration: 0.84,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: grid,
          start: 'top 86%',
          once: true,
        },
      }
    );
  });
}

function initServiceMicroInteractions() {
  const designCard = document.querySelector<HTMLElement>('[data-service-card="design"]');
  const devCard = document.querySelector<HTMLElement>('[data-service-card="development"]');
  const softwareCard = document.querySelector<HTMLElement>('[data-service-card="software"]');

  // Card A: Continuous palette-selector choreography (cursor glides swatch-to-swatch, tints specimen & updates label)
  if (designCard) {
    const cursor = designCard.querySelector<HTMLElement>('[data-design-cursor]');
    const swatches = Array.from(designCard.querySelectorAll<HTMLElement>('[data-swatch-index]'));
    const labelEl = designCard.querySelector<HTMLElement>('[data-swatch-label]');
    const dotEl = designCard.querySelector<HTMLElement>('[data-swatch-dot]');
    const glyphEl = designCard.querySelector<HTMLElement>('[data-design-glyph]');

    const applySwatch = (idx: number) => {
      swatches.forEach((sw, i) => sw.classList.toggle('is-selected', i === idx));
      const active = swatches[idx];
      if (!active) return;
      const name = active.dataset.swatchName || '';
      const hex = active.dataset.swatchHex || '#F3EEE9';
      if (labelEl) labelEl.textContent = name;
      if (dotEl) dotEl.style.backgroundColor = hex;
      if (glyphEl) {
        // Keep Aa legible on dark card while subtly warming toward the selected swatch
        glyphEl.style.color = idx >= 3 ? '#F3EEE9' : hex;
        glyphEl.style.textShadow = idx >= 3 ? `0 0 28px ${hex}` : 'none';
      }
    };

    const getDeltaToSwatch = (swatch: HTMLElement) => {
      if (!cursor) return { dx: 0, dy: 0 };
      // Use unrotated local coordinates inside .ui-specimen__swatches so tilt/hover never skews targeting
      const baseLeft = cursor.offsetLeft;
      const baseTop = cursor.offsetTop;
      const tipX = baseLeft + 4;
      const tipY = baseTop + 3;
      const targetX = swatch.offsetLeft + swatch.offsetWidth * 0.56;
      const targetY = swatch.offsetTop + swatch.offsetHeight * 0.56;
      return { dx: targetX - tipX, dy: targetY - tipY };
    };

    if (prefersReducedMotion) {
      applySwatch(3);
      if (cursor && swatches[3]) {
        const { dx, dy } = getDeltaToSwatch(swatches[3]);
        gsap.set(cursor, { x: dx, y: dy });
      }
    } else if (cursor && swatches.length) {
      let currentIdx = 3;
      let timerId: number | undefined;
      let paused = false;

      const stepSequence = [0, 1, 2, 3, 4];
      let seqPos = 3;

      const moveToNext = () => {
        if (paused) return;
        seqPos = (seqPos + 1) % stepSequence.length;
        const targetIdx = stepSequence[seqPos];
        const target = swatches[targetIdx];
        if (!target) return;

        // Compute relative to current resting position on every step (handles resize & tilt cleanly)
        const { dx, dy } = getDeltaToSwatch(target);
        gsap.to(cursor, {
          x: dx,
          y: dy,
          duration: 0.92,
          ease: 'power3.inOut',
          onComplete: () => {
            if (paused) return;
            currentIdx = targetIdx;
            applySwatch(currentIdx);
            gsap.to(cursor, { scale: 0.86, duration: 0.11, yoyo: true, repeat: 1 });
            timerId = window.setTimeout(moveToNext, 1350);
          },
        });
      };

      // Position cursor cleanly on swatch 3 initially, then start continuous loop
      requestAnimationFrame(() => {
        applySwatch(currentIdx);
        const initial = getDeltaToSwatch(swatches[currentIdx]);
        gsap.set(cursor, { x: initial.dx, y: initial.dy });
        timerId = window.setTimeout(moveToNext, 1200);
      });

      document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
          paused = true;
          if (timerId) window.clearTimeout(timerId);
        } else {
          paused = false;
          timerId = window.setTimeout(moveToNext, 500);
        }
      });
    }
  }

  // Card B: Continuous code-editor typing loop using JetBrains Mono tokens
  if (devCard) {
    const typedEl = devCard.querySelector<HTMLElement>('[data-dev-typed]');

    if (typedEl && !prefersReducedMotion) {
      type CodeToken = { cls: string; text: string };
      const snippets: CodeToken[][] = [
        [
          { cls: 'tok-punct', text: '<' },
          { cls: 'tok-tag', text: 'button' },
          { cls: 'tok-punct', text: '>' },
          { cls: 'tok-accent', text: 'Start' },
          { cls: 'tok-punct', text: '</' },
          { cls: 'tok-tag', text: 'button' },
          { cls: 'tok-punct', text: '>' },
        ],
        [
          { cls: 'tok-punct', text: '<' },
          { cls: 'tok-tag', text: 'section' },
          { cls: 'tok-text', text: ' id=' },
          { cls: 'tok-accent', text: '"work"' },
          { cls: 'tok-punct', text: '>' },
        ],
        [
          { cls: 'tok-punct', text: '<' },
          { cls: 'tok-tag', text: 'a' },
          { cls: 'tok-text', text: ' href=' },
          { cls: 'tok-accent', text: '"#faq"' },
          { cls: 'tok-punct', text: '>' },
          { cls: 'tok-text', text: 'FAQ' },
          { cls: 'tok-punct', text: '</' },
          { cls: 'tok-tag', text: 'a' },
          { cls: 'tok-punct', text: '>' },
        ],
      ];

      const renderTokensSlice = (tokens: CodeToken[], count: number) => {
        const frag = document.createDocumentFragment();
        let remaining = count;
        for (const tok of tokens) {
          if (remaining <= 0) break;
          const slice = tok.text.slice(0, remaining);
          const span = document.createElement('span');
          span.className = tok.cls;
          span.textContent = slice;
          frag.appendChild(span);
          remaining -= slice.length;
        }
        typedEl.replaceChildren(frag);
      };

      const totalLen = (tokens: CodeToken[]) => tokens.reduce((sum, t) => sum + t.text.length, 0);

      let snippetIdx = 0;
      let charCount = totalLen(snippets[0]);
      let phase: 'hold' | 'erase' | 'type' = 'hold';
      let timeoutId: number | undefined;

      const tick = () => {
        if (document.hidden) {
          timeoutId = window.setTimeout(tick, 400);
          return;
        }
        const tokens = snippets[snippetIdx];
        const maxLen = totalLen(tokens);

        if (phase === 'hold') {
          phase = 'erase';
          timeoutId = window.setTimeout(tick, 1850);
          return;
        }
        if (phase === 'erase') {
          charCount = Math.max(0, charCount - 1);
          renderTokensSlice(tokens, charCount);
          if (charCount === 0) {
            snippetIdx = (snippetIdx + 1) % snippets.length;
            phase = 'type';
            timeoutId = window.setTimeout(tick, 280);
          } else {
            timeoutId = window.setTimeout(tick, 32);
          }
          return;
        }
        charCount = Math.min(maxLen, charCount + 1);
        renderTokensSlice(snippets[snippetIdx], charCount);
        if (charCount === maxLen) {
          phase = 'hold';
          timeoutId = window.setTimeout(tick, 2200);
        } else {
          timeoutId = window.setTimeout(tick, 58);
        }
      };

      timeoutId = window.setTimeout(tick, 1200);
      window.addEventListener('beforeunload', () => {
        if (timeoutId) window.clearTimeout(timeoutId);
      });
    }
  }

  // Card C: Continuous automation workflow loop with traveling connector pulse
  if (softwareCard) {
    const steps = Array.from(softwareCard.querySelectorAll<HTMLElement>('[data-workflow-step]'));
    const pulse = softwareCard.querySelector<HTMLElement>('[data-workflow-pulse]');

    if (prefersReducedMotion) {
      steps.forEach((step) => step.classList.add('is-done'));
    } else if (steps.length) {
      const clearSteps = () => {
        steps.forEach((s) => {
          s.classList.remove('is-active', 'is-done');
        });
      };

      const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.7 });
      if (pulse) {
        tl.set(pulse, { y: '-100%', opacity: 0 });
      }
      tl.call(clearSteps);
      tl.to({}, { duration: 0.35 });

      // Step 0 activates -> completes
      tl.call(() => steps[0].classList.add('is-active'));
      tl.to({}, { duration: 0.42 });
      tl.call(() => {
        steps[0].classList.remove('is-active');
        steps[0].classList.add('is-done');
      });

      // Pulse travels to step 1
      if (pulse) {
        tl.fromTo(
          pulse,
          { y: '-80%', opacity: 0 },
          { y: '100%', opacity: 1, duration: 0.58, ease: 'power2.inOut' }
        );
      }
      tl.call(() => steps[1].classList.add('is-active'));
      tl.to({}, { duration: 0.42 });
      tl.call(() => {
        steps[1].classList.remove('is-active');
        steps[1].classList.add('is-done');
      });

      // Pulse travels to step 2
      if (pulse) {
        tl.fromTo(
          pulse,
          { y: '100%', opacity: 1 },
          { y: '290%', opacity: 0, duration: 0.58, ease: 'power2.inOut' }
        );
      }
      tl.call(() => steps[2].classList.add('is-active'));
      tl.to({}, { duration: 0.42 });
      tl.call(() => {
        steps[2].classList.remove('is-active');
        steps[2].classList.add('is-done');
      });

      // Hold all 3 completed cleanly before cycling to next enquiry
      tl.to({}, { duration: 1.75 });
    }
  }
}

function initTestimonials() {
  const root = document.querySelector<HTMLElement>('[data-testimonials]');
  if (!root) return;

  const slides = Array.from(root.querySelectorAll<HTMLElement>('[data-testimonial-slide]'));
  const dots = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-testimonial-dot]'));
  const status = root.querySelector<HTMLElement>('[data-testimonial-status]');
  if (slides.length < 2) return;

  let activeIndex = 0;

  const goTo = (nextIndex: number) => {
    const normalized = (nextIndex + slides.length) % slides.length;
    if (normalized === activeIndex) return;

    slides[activeIndex].classList.remove('is-active');
    slides[activeIndex].setAttribute('aria-hidden', 'true');
    dots[activeIndex].classList.remove('is-active');
    dots[activeIndex].setAttribute('aria-selected', 'false');

    activeIndex = normalized;

    slides[activeIndex].classList.add('is-active');
    slides[activeIndex].setAttribute('aria-hidden', 'false');
    dots[activeIndex].classList.add('is-active');
    dots[activeIndex].setAttribute('aria-selected', 'true');

    if (status) {
      status.textContent = `Showing testimonial ${activeIndex + 1} of ${slides.length}`;
    }
  };

  dots.forEach((dot, idx) => {
    dot.addEventListener('click', () => goTo(idx));
  });

  // Keyboard support
  root.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      goTo(activeIndex + 1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goTo(activeIndex - 1);
    }
  });

  // Touch swipe support
  let touchStartX = 0;
  let touchStartY = 0;
  root.addEventListener(
    'touchstart',
    (event) => {
      const touch = event.changedTouches[0];
      touchStartX = touch.clientX;
      touchStartY = touch.clientY;
    },
    { passive: true }
  );
  root.addEventListener(
    'touchend',
    (event) => {
      const touch = event.changedTouches[0];
      const deltaX = touch.clientX - touchStartX;
      const deltaY = touch.clientY - touchStartY;
      if (Math.abs(deltaX) > 42 && Math.abs(deltaX) > Math.abs(deltaY)) {
        goTo(deltaX < 0 ? activeIndex + 1 : activeIndex - 1);
      }
    },
    { passive: true }
  );
}

function initFaq() {
  const items = Array.from(document.querySelectorAll<HTMLElement>('[data-faq-item]'));
  if (!items.length) return;

  const closeItem = (item: HTMLElement) => {
    const trigger = item.querySelector<HTMLButtonElement>('[data-faq-trigger]');
    const panel = item.querySelector<HTMLElement>('[data-faq-panel]');
    if (!trigger || !panel || !item.classList.contains('is-open')) return;

    item.classList.remove('is-open');
    trigger.setAttribute('aria-expanded', 'false');

    if (prefersReducedMotion) {
      panel.hidden = true;
      panel.style.height = '';
      return;
    }

    panel.style.height = `${panel.scrollHeight}px`;
    requestAnimationFrame(() => {
      panel.style.height = '0px';
    });

    const onEnd = (e: TransitionEvent) => {
      if (e.propertyName !== 'height') return;
      panel.removeEventListener('transitionend', onEnd);
      if (!item.classList.contains('is-open')) {
        panel.hidden = true;
        panel.style.height = '';
      }
    };
    panel.addEventListener('transitionend', onEnd);
  };

  const openItem = (item: HTMLElement) => {
    const trigger = item.querySelector<HTMLButtonElement>('[data-faq-trigger]');
    const panel = item.querySelector<HTMLElement>('[data-faq-panel]');
    if (!trigger || !panel || item.classList.contains('is-open')) return;

    // Close any open sibling so accordion stays restrained and calm
    items.forEach((other) => {
      if (other !== item) closeItem(other);
    });

    panel.hidden = false;
    item.classList.add('is-open');
    trigger.setAttribute('aria-expanded', 'true');

    if (prefersReducedMotion) {
      panel.style.height = 'auto';
      return;
    }

    const targetHeight = panel.scrollHeight;
    panel.style.height = '0px';
    requestAnimationFrame(() => {
      panel.style.height = `${targetHeight}px`;
    });

    const onEnd = (e: TransitionEvent) => {
      if (e.propertyName !== 'height') return;
      panel.removeEventListener('transitionend', onEnd);
      if (item.classList.contains('is-open')) {
        panel.style.height = 'auto';
      }
    };
    panel.addEventListener('transitionend', onEnd);
  };

  items.forEach((item) => {
    const trigger = item.querySelector<HTMLButtonElement>('[data-faq-trigger]');
    trigger?.addEventListener('click', () => {
      if (item.classList.contains('is-open')) {
        closeItem(item);
      } else {
        openItem(item);
      }
    });
  });
}

// Initialize everything on DOM ready
initSmoothScroll();
initNav();
initMobileMenu();
initHeroEntrance();
initScrollReveals();
initServiceMicroInteractions();
initTestimonials();
initFaq();

// Refresh ScrollTrigger once images and webfont metrics settle
window.addEventListener('load', () => {
  ScrollTrigger.refresh();
});
