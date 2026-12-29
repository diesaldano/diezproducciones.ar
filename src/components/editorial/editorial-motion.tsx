'use client';

import { useEffect } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Motion direction for the editorial page:
 * cinematic image parallax, deliberate section reveals and a restrained
 * stagger on the visual archive. All motion is disabled for reduced-motion.
 */
export function EditorialMotion() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>('.editorial-page');
    if (!root) return;

    const media = gsap.matchMedia(root);
    const ctx = gsap.context(() => {
      media.add('(prefers-reduced-motion: no-preference)', () => {
        // Hero image moves slower than the page, creating a real scroll parallax.
        const heroImage = root.querySelector<HTMLElement>('[data-parallax-image]');
        if (heroImage) {
          gsap.fromTo(
            heroImage,
            { yPercent: -7, scale: 1.12 },
            {
              yPercent: 7,
              scale: 1.04,
              ease: 'none',
              scrollTrigger: {
                trigger: '[data-parallax-frame]',
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.8,
                invalidateOnRefresh: true,
              },
            },
          );
        }

        // Editorial sections enter with a soft lift, not a generic fade on every node.
        const revealItems = gsap.utils.toArray<HTMLElement>('[data-reveal]');
        revealItems.forEach((element) => {
          gsap.fromTo(
            element,
            { autoAlpha: 0, y: 42 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.9,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: element,
                start: 'top 86%',
                once: true,
              },
            },
          );
        });

        // Archive photography receives a second, slower parallax layer.
        const archivePhotos = root.querySelectorAll<HTMLElement>('[data-editorial-photo]');
        archivePhotos.forEach((photo, index) => {
          gsap.fromTo(
            photo,
            { yPercent: index % 2 === 0 ? 5 : -4, scale: 1.08 },
            {
              yPercent: index % 2 === 0 ? -5 : 4,
              scale: 1.02,
              ease: 'none',
              scrollTrigger: {
                trigger: photo,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.7,
                invalidateOnRefresh: true,
              },
            },
          );
        });

        // Archive cards arrive as a single visual sequence.
        const archive = root.querySelector<HTMLElement>('[data-archive-grid]');
        if (archive) {
          gsap.fromTo(
            archive.querySelectorAll('[data-archive-card]'),
            { autoAlpha: 0, y: 54, rotateX: 4 },
            {
              autoAlpha: 1,
              y: 0,
              rotateX: 0,
              duration: 0.85,
              stagger: 0.12,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: archive,
                start: 'top 78%',
                once: true,
              },
            },
          );
        }

        // Headline gets a small cinematic entrance on first paint.
        const heroCopy = root.querySelector<HTMLElement>('[data-hero-copy]');
        if (heroCopy) {
          gsap.fromTo(
            heroCopy.children,
            { autoAlpha: 0, y: 28 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.85,
              stagger: 0.1,
              ease: 'power3.out',
              delay: 0.12,
            },
          );
        }

        ScrollTrigger.refresh();
      });
    }, root);

    return () => {
      media.revert();
      ctx.revert();
    };
  }, []);

  return null;
}
