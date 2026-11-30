import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import './Preloader.css';

export default function Preloader({ onComplete, onRevealStart }) {
  const rootRef = useRef(null);
  const logoRef = useRef(null);
  const titleRef = useRef(null);
  const lineTrackRef = useRef(null);
  const lineFillRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      onRevealStart?.();
      const timer = setTimeout(() => {
        onComplete?.();
      }, 200);
      return () => clearTimeout(timer);
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          onComplete?.();
        },
      });

      tl.fromTo(
        logoRef.current,
        { opacity: 0, y: 12, scale: 0.96 },
        { opacity: 1, y: 0, scale: 1, duration: 0.75, ease: 'power3.out', force3D: true }
      )
        .fromTo(
          titleRef.current,
          { opacity: 0, yPercent: 100 },
          { opacity: 1, yPercent: 0, duration: 0.75, ease: 'power3.out', force3D: true },
          '-=0.55'
        )
        .fromTo(
          lineTrackRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.5, ease: 'power2.out' },
          '-=0.45'
        )
        .fromTo(
          lineFillRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 1.95,
            ease: 'power2.inOut',
            force3D: true,
          },
          '-=0.35'
        )
        .set(rootRef.current, { pointerEvents: 'none' }, '+=0.15')
        .addLabel('reveal')
        .to(
          [logoRef.current, titleRef.current, lineTrackRef.current],
          {
            opacity: 0,
            y: -14,
            duration: 0.45,
            ease: 'power2.inOut',
            force3D: true,
          },
          'reveal'
        )
        .call(
          () => {
            onRevealStart?.();
          },
          null,
          'reveal+=0.35'
        )
        .to(
          rootRef.current,
          {
            yPercent: -100,
            duration: 0.95,
            ease: 'expo.inOut',
            force3D: true,
          },
          'reveal+=0.1'
        );
    }, rootRef);

    return () => ctx.revert();
  }, [onComplete, onRevealStart]);

  return (
    <div
      ref={rootRef}
      className="akj-preloader"
      role="status"
      aria-label="Loading AKJ International School"
    >
      <div className="akj-preloader-inner">
        <img
          ref={logoRef}
          src="/images/akj-logo.svg"
          alt="AKJ International School"
          className="akj-preloader-logo"
        />

        <div className="akj-preloader-title-mask">
          <span ref={titleRef} className="akj-preloader-title">
            AKJ International School
          </span>
        </div>

        <div ref={lineTrackRef} className="akj-preloader-line-track" aria-hidden="true">
          <div ref={lineFillRef} className="akj-preloader-line-fill" />
        </div>
      </div>
    </div>
  );
}
