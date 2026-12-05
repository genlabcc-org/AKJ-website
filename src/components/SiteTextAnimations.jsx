import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText);

const SPLIT_HEADING_SELECTOR = [
  '.site-hero-mainline',
  '.site-hero-subline',
  '.site-hero-subtitle',
  'h1',
  'h2',
  'h3',
  'h4',
  'h5',
  '.agency-intro-eyebrow',
  '.agency-apart-eyebrow',
  '.home-videos-eyebrow',
  '.bbb-about-kicker',
  '.bbb-pathway-kicker',
  '.bbb-faq-kicker',
  '.bbb-team-kicker',
  '.bbb-form-kicker',
  '.admission-form-kicker',
  '.case-study-tag',
  '.newsflash-item-date',
  '.home-video-date',
  '.bbb-learners-group-title',
  '.bbb-learners-group-count',
  '.bbb-team-group-count',
  '.bbb-team-card-dept',
  '.bbb-full-author',
].join(', ');

const SPLIT_BODY_SELECTOR = [
  'p',
  '.bbb-team-card-bio',
  '.bbb-hero-desc',
].join(', ');

const GLIDE_ITEM_SELECTOR = [
  '.bbb-faq-arrow-item',
  '.akj-footer-list li',
  '.akj-footer-contact-item',
  '.akj-footer-copyright',
  '.akj-footer-legal-links',
  '.bbb-centre-badge',
  '.bbb-centre-code',
  '.bbb-learner-stage-pill',
  '.bbb-learner-grades-tag',
  '.agency-intro-btn',
  '.case-study-link',
  '.newsflash-item-link',
  '.newsflash-more-btn',
  '.talk-feedback-btn',
  '.bbb-about-pill-btn',
  '.bbb-subject-inquiry-btn',
  '.bbb-team-pill-btn',
  '.bbb-full-back-btn',
  '.akj-footer-cta-btn',
  '.service-feature-item',
  '.approach-box li',
  '.admission-step-item',
  '.admission-field label',
  '.bbb-consent-label',
  '.admission-consent-label',
  '.bbb-submit-btn',
  '.admission-submit-btn',
].join(', ');

const SKIP_ANCESTOR_SELECTOR = [
  '.akj-preloader',
  '.akj-navbar-wrapper',
  'header',
  'nav',
  '.home-videos-marquee-track',
  '[data-no-gsap-text="true"]',
  '[aria-hidden="true"]',
  '.admin-route',
].join(', ');

function hasBlockChild(el) {
  return Array.from(el.children).some((child) => {
    const display = window.getComputedStyle(child).display;
    return display === 'block' || display === 'flex' || display === 'grid';
  });
}

function shouldSkipElement(el, initializedSet) {
  if (!el || initializedSet.has(el)) return true;
  if (el.closest(SKIP_ANCESTOR_SELECTOR)) return true;
  if (el.closest('.akj-split-line')) return true;
  if (!el.textContent || !el.textContent.trim()) return true;

  const rect = el.getBoundingClientRect();
  if (rect.width === 0 && rect.height === 0) return true;

  return false;
}

export default function SiteTextAnimations({ pathname, revealReady }) {
  const revealReadyRef = useRef(revealReady);
  const pausedHeroTweensRef = useRef([]);

  useEffect(() => {
    revealReadyRef.current = revealReady;
    if (revealReady && pausedHeroTweensRef.current.length > 0) {
      const tweens = pausedHeroTweensRef.current;
      pausedHeroTweensRef.current = [];
      tweens.forEach((tween) => {
        if (tween && tween.isActive?.() === false) {
          tween.play();
        }
      });
    }
  }, [revealReady]);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      return undefined;
    }

    const container = document.getElementById('smooth-content');
    if (!container) return undefined;

    let cancelled = false;
    let rafId = null;
    let scanTimeoutId = null;
    let observer = null;
    const initialized = new WeakSet();
    const cleanups = [];
    const ctx = gsap.context(() => {}, container);

    const animateHomeHeroCharFlip = (el) => {
      if (shouldSkipElement(el, initialized)) return;
      initialized.add(el);

      const isMainline = el.classList.contains('site-hero-mainline');
      const isSubline = el.classList.contains('site-hero-subline');
      const stagger = isMainline ? 0.035 : isSubline ? 0.025 : 0.015;
      const delay = isMainline ? 0 : isSubline ? 0.65 : 1.35;
      const duration = isMainline ? 0.9 : isSubline ? 0.85 : 0.8;
      const ease = isMainline ? 'back.out(1.25)' : isSubline ? 'back.out(1.2)' : 'back.out(1.15)';

      ctx.add(() => {
        gsap.set(el, { opacity: 1 });
        const split = SplitText.create(el, {
          type: 'chars, words',
          charsClass: 'akj-flip-char',
        });

        if (!split.chars?.length) {
          split?.revert();
          return;
        }

        const tween = gsap.from(split.chars, {
          duration,
          opacity: 0,
          scale: isMainline || isSubline ? 0 : 0.25,
          y: isMainline ? 60 : isSubline ? 50 : 36,
          rotationX: isMainline || isSubline ? 180 : 140,
          transformOrigin: isMainline ? '0% 50% -40' : isSubline ? '0% 50% -36' : '0% 50% -28',
          ease,
          stagger,
          delay,
          force3D: true,
          paused: !revealReadyRef.current,
          onComplete: () => {
            el.dataset.gsapTextRevealed = 'true';
            split.revert();
          },
        });

        if (!revealReadyRef.current) {
          pausedHeroTweensRef.current.push(tween);
        }

        cleanups.push(() => {
          split?.revert();
          gsap.set(el, { clearProps: 'opacity,transform' });
        });
      });
    };

    const animateSplitElement = (el, variant, heroIndexRef) => {
      if (
        el.closest('.home-page') &&
        (el.classList.contains('site-hero-mainline') ||
          el.classList.contains('site-hero-subline') ||
          el.classList.contains('site-hero-subtitle'))
      ) {
        animateHomeHeroCharFlip(el);
        return;
      }

      if (shouldSkipElement(el, initialized)) return;

      // Never split elements wrapping block children (like .site-hero-title) or SVG/media nodes
      if (hasBlockChild(el) || el.querySelector('svg, img, input, textarea, select')) {
        if (el.classList.contains('site-hero-title')) return;
        initialized.add(el);
        animateGlideElement(el, heroIndexRef);
        return;
      }

      initialized.add(el);
      const rect = el.getBoundingClientRect();
      const isAboveFold = rect.top < window.innerHeight * 0.92;
      const isHeading = variant === 'heading';
      const delay = isAboveFold ? Math.min(0.45, heroIndexRef.current * 0.1) : 0;
      if (isAboveFold) heroIndexRef.current += 1;

      const useCharFlip = isHeading && el.children.length === 0 && el.textContent.trim().length <= 120;

      ctx.add(() => {
        gsap.set(el, { perspective: 900 });

        if (useCharFlip) {
          const split = SplitText.create(el, {
            type: 'lines, chars',
            linesClass: 'akj-split-line',
            charsClass: 'akj-flip-char',
            deepSlice: true,
          });

          if (!split.lines?.length || !split.chars?.length) {
            split?.revert();
            gsap.set(el, { clearProps: 'perspective' });
            return;
          }

          const tl = gsap.timeline({
            delay,
            paused: isAboveFold && !revealReadyRef.current,
            onComplete: () => {
              el.dataset.gsapTextRevealed = 'true';
              split.revert();
              gsap.set(el, { clearProps: 'perspective,transform,opacity' });
            },
            ...(isAboveFold
              ? {}
              : {
                  scrollTrigger: {
                    trigger: el,
                    start: 'top 90%',
                    once: true,
                  },
                }),
          });

          // Present each line separately in sequence with smooth 3D character flip
          split.lines.forEach((lineEl, lineIdx) => {
            const lineChars = lineEl.querySelectorAll('.akj-flip-char');
            if (!lineChars.length) return;
            const charStagger = Math.min(0.026, 0.38 / Math.max(1, lineChars.length));

            tl.from(
              lineChars,
              {
                duration: 0.85,
                opacity: 0,
                scale: 0,
                y: 42,
                rotationX: 160,
                transformOrigin: '0% 50% -35',
                ease: 'back.out(1.2)',
                stagger: charStagger,
                force3D: true,
              },
              lineIdx * 0.22
            );
          });

          if (isAboveFold && !revealReadyRef.current) {
            pausedHeroTweensRef.current.push(tl);
          }

          cleanups.push(() => {
            split?.revert();
            gsap.set(el, { clearProps: 'perspective,opacity,transform' });
          });
          return;
        }

        const split = SplitText.create(el, {
          type: 'lines',
          linesClass: 'akj-split-line',
          deepSlice: true,
        });

        if (!split.lines?.length) {
          split?.revert();
          gsap.set(el, { clearProps: 'perspective' });
          return;
        }

        const lineCount = split.lines.length;
        const lineStagger = Math.min(0.14, 0.65 / Math.max(1, lineCount));

        const tween = gsap.from(split.lines, {
          duration: 0.9,
          opacity: 0,
          scale: 0.96,
          y: 34,
          rotationX: 75,
          transformOrigin: '0% 50% -28',
          ease: 'back.out(1.15)',
          stagger: lineStagger,
          delay,
          force3D: true,
          paused: isAboveFold && !revealReadyRef.current,
          clearProps: 'transform,opacity',
          onComplete: () => {
            el.dataset.gsapTextRevealed = 'true';
            split.revert();
            gsap.set(el, { clearProps: 'perspective,transform,opacity' });
          },
          ...(isAboveFold
            ? {}
            : {
                scrollTrigger: {
                  trigger: el,
                  start: 'top 90%',
                  once: true,
                },
              }),
        });

        if (isAboveFold && !revealReadyRef.current) {
          pausedHeroTweensRef.current.push(tween);
        }

        cleanups.push(() => {
          split?.revert();
          gsap.set(el, { clearProps: 'perspective,opacity,transform' });
        });
      });
    };

    const animateGlideElement = (el, heroIndexRef) => {
      if (shouldSkipElement(el, initialized)) return;
      initialized.add(el);

      const rect = el.getBoundingClientRect();
      const isAboveFold = rect.top < window.innerHeight * 0.92;
      const delay = isAboveFold ? Math.min(0.45, heroIndexRef.current * 0.07) : 0;
      if (isAboveFold) heroIndexRef.current += 1;

      ctx.add(() => {
        const tween = gsap.fromTo(
          el,
          { opacity: 0, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            delay,
            ease: 'power3.out',
            force3D: true,
            paused: isAboveFold && !revealReadyRef.current,
            clearProps: 'transform,opacity',
            onComplete: () => {
              el.dataset.gsapTextRevealed = 'true';
            },
            ...(isAboveFold
              ? {}
              : {
                  scrollTrigger: {
                    trigger: el,
                    start: 'top 93%',
                    once: true,
                  },
                }),
          }
        );

        if (isAboveFold && !revealReadyRef.current) {
          pausedHeroTweensRef.current.push(tween);
        }
      });
    };

    const scanAndAnimate = () => {
      if (cancelled) return;
      const heroIndexRef = { current: 0 };

      const headings = container.querySelectorAll(SPLIT_HEADING_SELECTOR);
      headings.forEach((el) => animateSplitElement(el, 'heading', heroIndexRef));

      const bodies = container.querySelectorAll(SPLIT_BODY_SELECTOR);
      bodies.forEach((el) => animateSplitElement(el, 'body', heroIndexRef));

      const glideItems = container.querySelectorAll(GLIDE_ITEM_SELECTOR);
      glideItems.forEach((el) => animateGlideElement(el, heroIndexRef));

      ScrollTrigger.refresh();
    };

    const handleLoadRefresh = () => {
      if (!cancelled) ScrollTrigger.refresh();
    };
    window.addEventListener('load', handleLoadRefresh);

    const fontsReady = document.fonts?.ready ?? Promise.resolve();

    fontsReady.then(() => {
      if (cancelled) return;
      rafId = requestAnimationFrame(() => {
        scanAndAnimate();

        observer = new MutationObserver((mutations) => {
          const hasRelevantNodes = mutations.some((m) => {
            if (initialized.has(m.target) || m.target.closest?.('.akj-split-line')) {
              return false;
            }
            return (
              m.addedNodes.length > 0 &&
              Array.from(m.addedNodes).some((n) => {
                if (n.nodeType !== Node.ELEMENT_NODE) return false;
                const cls = typeof n.className === 'string' ? n.className : '';
                return !cls.includes('akj-split-line') && !cls.includes('akj-flip-char');
              })
            );
          });
          if (!hasRelevantNodes) return;

          clearTimeout(scanTimeoutId);
          scanTimeoutId = setTimeout(() => {
            if (!cancelled) scanAndAnimate();
          }, 80);
        });

        observer.observe(container, { childList: true, subtree: true });
      });
    });

    return () => {
      cancelled = true;
      window.removeEventListener('load', handleLoadRefresh);
      pausedHeroTweensRef.current = [];
      if (rafId !== null) cancelAnimationFrame(rafId);
      clearTimeout(scanTimeoutId);
      observer?.disconnect();
      cleanups.forEach((fn) => fn());
      ctx.revert();
    };
  }, [pathname]);

  return null;
}
