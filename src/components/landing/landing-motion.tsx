'use client';

import { useEffect } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/** Motion language shared by the DIEZ landing page: bold entrances, restrained parallax and image depth. */
export function LandingMotion() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>('.landing-page');
    if (!root) return;

    const media = gsap.matchMedia(root);
    const context = gsap.context(() => {
      media.add('(prefers-reduced-motion: no-preference)', () => {
        const hero = root.querySelector<HTMLElement>('[data-home-hero]');
        const logo = root.querySelector<HTMLElement>('[data-home-logo]');

        if (hero) {
          gsap.fromTo(
            hero.querySelectorAll('[data-home-intro]'),
            { autoAlpha: 0, y: 34 },
            { autoAlpha: 1, y: 0, duration: 1, stagger: 0.13, ease: 'power3.out', delay: 0.12 },
          );
        }

        if (logo) {
          gsap.fromTo(
            logo,
            { autoAlpha: 0, scale: 0.82, rotate: -5 },
            { autoAlpha: 1, scale: 1, rotate: 0, duration: 1.25, ease: 'power3.out', delay: 0.05 },
          );
          gsap.to(logo, {
            y: -9,
            duration: 2.8,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          });
        }

        const reveals = gsap.utils.toArray<HTMLElement>('[data-home-reveal]');
        reveals.forEach((section) => {
          gsap.fromTo(
            section,
            { autoAlpha: 0, y: 48 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.95,
              ease: 'power3.out',
              scrollTrigger: { trigger: section, start: 'top 84%', once: true },
            },
          );
        });

        const gallery = root.querySelector<HTMLElement>('[data-home-gallery]');
        if (gallery) {
          const photos = gallery.querySelectorAll<HTMLElement>('[data-home-photo]');
          photos.forEach((photo, index) => {
            gsap.fromTo(
              photo,
              { y: index % 2 === 0 ? 22 : -16, scale: 1.035 },
              {
                y: index % 2 === 0 ? -22 : 16,
                scale: 1,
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
        }

        ScrollTrigger.refresh();
      });
    }, root);

    return () => {
      media.revert();
      context.revert();
    };
  }, []);

  return null;
}
