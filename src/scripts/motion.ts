import gsap from 'gsap';
import { SplitText } from 'gsap/SplitText';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let lenis: Lenis | undefined;

function focusDestination(target: HTMLElement) {
  target.tabIndex = -1;
  target.focus({ preventScroll: true });
}

function initScroll() {
  function configureScroll() {
    lenis?.destroy();
    lenis = undefined;
    if (reducedMotion.matches) return;

    lenis = new Lenis({
      autoRaf: true,
      lerp: 0.16,
      // Drop outstanding wheel travel as soon as the user reverses direction.
      virtualScroll: ({ event, deltaY }) => {
        if (event.type === 'wheel' && lenis && (lenis.targetScroll - lenis.animatedScroll) * deltaY < 0) {
          lenis.reset();
        }
        return true;
      },
    });
  }
  configureScroll();
  reducedMotion.addEventListener('change', configureScroll);
  window.addEventListener('popstate', () => {
    lenis?.reset();
    // Let the browser restore the exact scroll position for each history entry.
    const destination = document.getElementById(location.hash.slice(1) || 'top');
    if (destination) focusDestination(destination);
  });
  window.addEventListener('keydown', (event) => {
    if (['Home', 'End', 'PageUp', 'PageDown', 'ArrowUp', 'ArrowDown', ' ', 'Tab'].includes(event.key)) {
      lenis?.reset();
    }
  });

  // Drawer links close and unlock scrolling before the click bubbles here.
  document.addEventListener('click', (event) => {
    if (event.defaultPrevented || event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const anchor = event.target instanceof Element && event.target.closest<HTMLAnchorElement>('a[href^="#"]');
    if (!anchor || !anchor.hash) return;
    const target = document.getElementById(anchor.hash.slice(1));
    if (!target) return;

    event.preventDefault();
    if (location.hash !== anchor.hash) history.pushState(null, '', anchor.hash);
    focusDestination(target);
    if (!lenis) {
      target.scrollIntoView();
      return;
    }

    const distance = Math.abs(target.getBoundingClientRect().top);
    lenis.scrollTo(target, {
      duration: Math.min(1.12, 0.29 + 0.34 * Math.sqrt(distance / innerHeight)),
      easing: gsap.parseEase(distance > 2 * innerHeight ? 'sine.inOut' : 'power1.inOut'),
      immediate: distance < 8 || anchor.hash === '#main-content',
    });
  });
}

function initNav() {
  const nav = document.querySelector<HTMLElement>('[data-site-nav]');
  if (!nav) return;
  let turningPoint = Math.max(0, scrollY);
  let hidden = turningPoint > 96;
  const update = () => {
    const y = Math.max(0, scrollY);
    // Measure from the last change in direction, even for subpixel trackpad input.
    turningPoint = hidden ? Math.max(turningPoint, y) : Math.min(turningPoint, y);
    if (y <= 48 || (hidden && turningPoint - y > 14)) {
      hidden = false;
      turningPoint = y;
    } else if (!hidden && y > 96 && y - turningPoint > 36) {
      hidden = true;
      turningPoint = y;
    }
    nav.classList.toggle('is-scrolled', y > 24);
    nav.classList.toggle('is-hidden', hidden);
  };
  update();
  window.addEventListener('scroll', update, { passive: true });
}

function initMobileMenu() {
  const toggle = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
  const drawer = document.querySelector<HTMLDialogElement>('[data-mobile-drawer]');
  if (!toggle || !drawer) return;

  const close = () => {
    if (!drawer.open) return;
    drawer.close();
    toggle.setAttribute('aria-expanded', 'false');
    lenis?.start();
  };
  toggle.addEventListener('click', () => {
    lenis?.stop();
    toggle.setAttribute('aria-expanded', 'true');
    drawer.showModal();
  });
  drawer.addEventListener('cancel', (event) => {
    event.preventDefault();
    close();
  });
  drawer.querySelectorAll('[data-menu-close], [data-menu-link]').forEach((link) => {
    link.addEventListener('click', close);
  });
  window.matchMedia('(min-width: 768px)').addEventListener('change', (event) => {
    if (event.matches) close();
  });
}

function designDemo(card: HTMLElement) {
  const cursor = card.querySelector<HTMLElement>('[data-design-cursor]')!;
  const palette = cursor.parentElement!;
  const swatches = Array.from(card.querySelectorAll<HTMLElement>('[data-swatch-index]'));
  const label = card.querySelector<HTMLElement>('[data-swatch-label]')!;
  const dot = card.querySelector<HTMLElement>('[data-swatch-dot]')!;
  const glyph = card.querySelector<HTMLElement>('[data-design-glyph]')!;
  const selected = Math.max(0, swatches.findIndex((swatch) => swatch.classList.contains('is-selected')));
  const position = (swatch: HTMLElement) => swatch.offsetLeft + swatch.offsetWidth * 0.56;

  const timeline = gsap.timeline({ paused: true, repeat: -1 });
  timeline.set(cursor, { x: () => position(swatches[selected]) });
  for (let i = 1; i <= swatches.length; i++) {
    const index = (selected + i) % swatches.length;
    const swatch = swatches[index];
    const color = swatch.dataset.swatchHex!;
    const select = () => {
      swatches.forEach((item) => item.classList.toggle('is-selected', item === swatch));
      label.textContent = swatch.dataset.swatchName!;
      dot.style.backgroundColor = color;
      glyph.style.color = index >= 3 ? 'var(--text-primary)' : color;
      glyph.style.textShadow = index >= 3 ? `0 0 28px ${color}` : 'none';
    };
    timeline
      .to(cursor, {
        x: () => position(swatch),
        duration: index === 0 ? 0.76 : 0.46,
        ease: 'power2.inOut',
      }, '+=1.62')
      .call(select)
      .to(cursor, { scale: 0.84, duration: 0.09, yoyo: true, repeat: 1 })
      .addLabel('swatch-' + index);

    // Hand the demo to the visitor, then continue from their last colour.
    swatch.addEventListener('pointerenter', (event) => {
      if (event.pointerType !== 'mouse') return;
      timeline.timeScale(0).seek('swatch-' + index, true);
      select();
    });
  }
  palette.addEventListener('pointerleave', () => timeline.timeScale(1));
  // Cursor coordinates belong to the untransformed palette, including after rotation.
  const resize = new ResizeObserver(() => {
    const time = timeline.time();
    timeline.invalidate().time(time, true);
  });
  resize.observe(palette);
  return timeline;
}

function editorDemo(card: HTMLElement) {
  const typed = card.querySelector<HTMLElement>('[data-dev-typed]')!;
  const lines = [
    Array.from(typed.children),
    [['punct', '<'], ['tag', 'section'], ['text', ' id='], ['accent', '"intro"'], ['punct', '>']],
    [['punct', '<'], ['tag', 'a'], ['text', ' href='], ['accent', '"#faq"'], ['punct', '>'],
      ['text', 'FAQ'], ['punct', '</'], ['tag', 'a'], ['punct', '>']],
  ].map((line) => line.map((part) => {
    if (part instanceof Element) return part;
    const span = document.createElement('span');
    span.className = 'tok-' + part[0];
    span.textContent = part[1];
    return span;
  }));

  // Keep the token nodes intact. One monospace cell per step moves the caret with the text.
  const timeline = gsap.timeline({ paused: true, repeat: -1 });
  for (const line of lines) {
    const length = line.reduce((total, token) => total + token.textContent!.length, 0);
    timeline
      .call(() => typed.replaceChildren(...line))
      .fromTo(typed, { width: '0ch' }, {
        width: length + 'ch',
        ease: 'steps(' + length + ')',
        duration: length * 0.056,
        immediateRender: false,
      })
      .to(typed, { width: '0ch', duration: length * 0.021, ease: 'steps(' + length + ')' }, '+=3.25')
      .to({}, { duration: 0.18 });
  }
  return timeline;
}

function workflowDemo(card: HTMLElement) {
  const steps = Array.from(card.querySelectorAll<HTMLElement>('[data-workflow-step]'));
  const pulse = card.querySelector<HTMLElement>('[data-workflow-pulse]')!;
  const timeline = gsap.timeline({ paused: true, repeat: -1, repeatDelay: 3.35 });
  timeline.call(() => steps.forEach((step) => step.classList.remove('is-done')));
  steps.forEach((step, index) => {
    timeline.call(() => step.classList.add('is-active'), [], index === 0 ? 0.6 : '>');
    timeline.call(() => {
      step.classList.remove('is-active');
      step.classList.add('is-done');
    }, [], '+=0.38');
    if (index === steps.length - 1) return;

    const segment = 100 / (steps.length - 1);
    timeline
      .fromTo(pulse, { yPercent: index * segment - 100, opacity: 1 }, {
        yPercent: (index + 1) * segment - 100,
        duration: 0.46,
        ease: 'power1.inOut',
        immediateRender: false,
      })
      .set(pulse, { opacity: 0 });
  });
  return timeline;
}

function initReadingMotion() {
  gsap.registerPlugin(SplitText, ScrollTrigger);
  const media = gsap.matchMedia();
  media.add('(prefers-reduced-motion: no-preference)', () => {
    const descriptions = document.querySelectorAll<HTMLElement>(
      '.service-card__desc, .process__body p, .pricing-card__tagline, .info-page p'
    );
    const splits = Array.from(descriptions, (paragraph) => SplitText.create(paragraph, {
      type: 'lines',
      mask: 'lines',
      autoSplit: true,
      onSplit({ lines }) {
        return gsap.from(lines, {
          yPercent: 75,
          opacity: 0.12,
          stagger: document.documentElement.dataset.light === 'night' ? 0.18 : 0.24,
          duration: 0.62,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: paragraph,
            start: 'top 97%',
            end: 'bottom 82%',
            scrub: true,
          },
        });
      },
    }));

    document.querySelectorAll('.pricing-card__features').forEach((list) => {
      gsap.from(list.children, {
        x: -10,
        opacity: 0.25,
        stagger: 0.16,
        ease: 'power2.out',
        scrollTrigger: { trigger: list, start: 'top 96%', end: 'bottom 84%', scrub: true },
      });
    });
    const process = document.querySelector('.process__copy');
    if (process) {
      gsap.fromTo(process, { y: 14 }, {
        y: -14,
        ease: 'none',
        scrollTrigger: { trigger: '.process', start: 'top bottom', end: 'bottom top', scrub: true },
      });
    }
    return () => splits.forEach((split) => split.revert());
  });
}

function initServiceDemos() {
  const demos = new Map<HTMLElement, gsap.core.Timeline>();
  const visible = new Set<Element>();
  const update = () => {
    for (const [card, timeline] of demos) {
      const play = visible.has(card) && !document.hidden && !reducedMotion.matches;
      timeline.paused(!play);
      card.classList.toggle('is-playing', play);
    }
  };
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting && entry.intersectionRatio >= 0.18) visible.add(entry.target);
      else visible.delete(entry.target);
    }
    update();
  }, { threshold: 0.18 });

  document.querySelectorAll<HTMLElement>('[data-service-card]').forEach((card) => {
    switch (card.dataset.serviceCard) {
      case 'design': demos.set(card, designDemo(card)); break;
      case 'development': demos.set(card, editorDemo(card)); break;
      case 'software': demos.set(card, workflowDemo(card)); break;
    }
    observer.observe(card);
  });
  document.addEventListener('visibilitychange', update);
  reducedMotion.addEventListener('change', update);
}

function initTestimonials() {
  const root = document.querySelector<HTMLElement>('[data-testimonials]');
  if (!root) return;
  const stage = root.querySelector<HTMLElement>('.testimonials__stage')!;
  const slides = Array.from(root.querySelectorAll<HTMLElement>('[data-testimonial-slide]'));
  const dots = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-testimonial-dot]'));
  const status = root.querySelector<HTMLElement>('[data-testimonial-status]')!;
  if (slides.length < 2) return;

  let current = 0;
  let requested = 0;
  let drag: { id: number; x: number; y: number; time: number; horizontal: boolean } | undefined;
  const show = () => {
    current = requested;
    slides.forEach((slide, index) => {
      slide.classList.toggle('is-active', index === current);
      slide.setAttribute('aria-hidden', String(index !== current));
    });
    status.textContent = `Showing testimonial ${current + 1} of ${slides.length}`;
  };

  // Move one stage so two quotes can never print over each other.
  const settle = () => {
    gsap.to(stage, {
      x: 0,
      opacity: 1,
      ease: 'power3.out',
      duration: 0.32,
      overwrite: true,
      clearProps: 'transform,opacity',
    });
  };
  const goTo = (index: number) => {
    drag = undefined;
    const direction = Math.sign(index - requested);
    requested = (index + slides.length) % slides.length;
    dots.forEach((dot, i) => {
      dot.classList.toggle('is-active', i === requested);
      dot.setAttribute('aria-selected', String(i === requested));
      dot.tabIndex = i === requested ? 0 : -1;
    });
    gsap.killTweensOf(stage);
    if (reducedMotion.matches) {
      show();
      gsap.set(stage, { clearProps: 'transform,opacity' });
    } else if (requested === current) {
      settle();
    } else {
      const x = Number(gsap.getProperty(stage, 'x'));
      gsap.to(stage, {
        x: x - direction * 14,
        opacity: 0,
        ease: 'power1.in',
        duration: Math.abs(x) > 12 ? 0.085 : 0.135,
        onComplete: () => {
          show();
          gsap.set(stage, { x: direction * 26 });
          settle();
        },
      });
    }
  };

  dots.forEach((dot, index) => dot.addEventListener('click', () => goTo(index)));
  root.addEventListener('keydown', (event) => {
    switch (event.key) {
      case 'ArrowRight': goTo(requested + 1); break;
      case 'ArrowLeft': goTo(requested - 1); break;
      case 'Home': goTo(0); break;
      case 'End': goTo(slides.length - 1); break;
      default: return;
    }
    event.preventDefault();
    dots[requested].focus({ preventScroll: true });
  });

  stage.addEventListener('pointerdown', (event) => {
    if (!event.isPrimary || event.button !== 0 || requested !== current) return;
    drag = { id: event.pointerId, x: event.clientX, y: event.clientY, time: event.timeStamp, horizontal: false };
    stage.setPointerCapture(event.pointerId);
  });
  stage.addEventListener('pointermove', (event) => {
    if (!drag || event.pointerId !== drag.id) return;
    const dx = event.clientX - drag.x;
    const dy = event.clientY - drag.y;
    if (!drag.horizontal) {
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 7) return;
      if (Math.abs(dx) <= Math.abs(dy) * 1.25) {
        drag = undefined;
        return;
      }
      drag.horizontal = true;
      gsap.killTweensOf(stage);
    }
    if (!reducedMotion.matches) {
      gsap.set(stage, {
        x: 82 * Math.tanh(dx / 85),
        opacity: 1 - Math.min(0.28, Math.abs(dx) / 420),
      });
    }
  });
  const finishDrag = (event: PointerEvent) => {
    if (!drag || event.pointerId !== drag.id) return;
    const { x, time, horizontal } = drag;
    drag = undefined;
    if (!horizontal) return;
    const dx = event.clientX - x;
    const speed = Math.abs(dx) / Math.max(1, event.timeStamp - time);
    if (event.type === 'pointerup' && (Math.abs(dx) >= 44 || (Math.abs(dx) > 18 && speed > 0.4))) {
      goTo(current - Math.sign(dx));
    } else if (!reducedMotion.matches) {
      settle();
    }
  };
  stage.addEventListener('pointerup', finishDrag);
  stage.addEventListener('pointercancel', finishDrag);
  stage.addEventListener('lostpointercapture', finishDrag);
  reducedMotion.addEventListener('change', () => {
    drag = undefined;
    if (reducedMotion.matches) goTo(requested);
  });
}

function initFaq() {
  const items = document.querySelectorAll<HTMLElement>('[data-faq-item]');
  items.forEach((item) => {
    const trigger = item.querySelector<HTMLButtonElement>('[data-faq-trigger]')!;
    trigger.addEventListener('click', () => {
      const opening = !item.classList.contains('is-open');
      items.forEach((row) => {
        const expanded = opening && row === item;
        row.classList.toggle('is-open', expanded);
        row.querySelector('[data-faq-trigger]')!.setAttribute('aria-expanded', String(expanded));
        row.querySelector<HTMLElement>('[data-faq-panel]')!.inert = !expanded;
      });
    });
  });
}

if (document.querySelector('[data-site-nav]')) {
  initScroll();
  initNav();
  initMobileMenu();
  initReadingMotion();
  initServiceDemos();
  initTestimonials();
  initFaq();
}
