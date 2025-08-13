import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register GSAP plugins
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export const useGSAP = () => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    // Animation context
    const ctx = gsap.context(() => {
      // Animations will be scoped to this context
    }, element);

    return () => ctx.revert(); // Cleanup
  }, []);

  return ref;
};

export const initializeLoader = () => {
  const tl = gsap.timeline();
  
  // Progress bar animation
  tl.to('.progress-bar', {
    width: '100%',
    duration: 2.5,
    ease: 'power2.out',
  })
  .to('.progress-container', {
    opacity: 0,
    duration: 0.5,
  })
  .to('.preloader-text', {
    scale: 1.1,
    opacity: 0.8,
    duration: 0.3,
    ease: 'power2.inOut',
  }, '-=0.3')
  .to('.preloader', {
    opacity: 0,
    scale: 0.95,
    duration: 1,
    ease: 'power2.inOut',
    onComplete: () => {
      const preloader = document.querySelector('.preloader') as HTMLElement;
      if (preloader) {
        preloader.style.display = 'none';
      }
      // Initialize main content animations
      initializeMainAnimations();
    }
  });

  return tl;
};

export const initializeMainAnimations = () => {
  // Hero section animations
  gsap.fromTo('.hero-title', 
    { opacity: 0, y: 50, filter: 'blur(10px)' },
    { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.2, ease: 'power3.out', delay: 0.3 }
  );

  gsap.fromTo('.hero-subtitle', 
    { opacity: 0, y: 30 },
    { opacity: 1, y: 0, duration: 1, ease: 'power3.out', delay: 0.6 }
  );

  gsap.fromTo('.hero-cta', 
    { opacity: 0, scale: 0.8 },
    { opacity: 1, scale: 1, duration: 0.8, ease: 'back.out(1.7)', delay: 0.9 }
  );

  gsap.fromTo('.spline-container', 
    { opacity: 0, x: 100 },
    { opacity: 1, x: 0, duration: 1.5, ease: 'power3.out', delay: 0.4 }
  );

  // Floating orbs
  gsap.to('.floating-orb', {
    y: -20,
    duration: 3,
    repeat: -1,
    yoyo: true,
    ease: 'power1.inOut',
    stagger: 0.5,
  });

  // ScrollTrigger animations for sections
  gsap.utils.toArray('.fade-in-section').forEach((section: any) => {
    gsap.fromTo(section, 
      { opacity: 0, y: 60, filter: 'blur(5px)' },
      {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
          end: 'bottom 20%',
          toggleActions: 'play none none reverse',
        }
      }
    );
  });

  // Staggered animations for project cards
  gsap.fromTo('.project-card', 
    { opacity: 0, y: 40, scale: 0.9 },
    {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 0.8,
      ease: 'power3.out',
      stagger: 0.2,
      scrollTrigger: {
        trigger: '.projects-container',
        start: 'top 70%',
        toggleActions: 'play none none reverse',
      }
    }
  );

  // Skill icons animation
  gsap.fromTo('.skill-icon', 
    { opacity: 0, scale: 0, rotation: -180 },
    {
      opacity: 1,
      scale: 1,
      rotation: 0,
      duration: 0.6,
      ease: 'back.out(1.7)',
      stagger: 0.1,
      scrollTrigger: {
        trigger: '.skills-grid',
        start: 'top 75%',
        toggleActions: 'play none none reverse',
      }
    }
  );
};

export const animateOnHover = (element: HTMLElement, scale = 1.05) => {
  gsap.to(element, {
    scale,
    duration: 0.3,
    ease: 'power2.out',
  });
};

export const animateOnLeave = (element: HTMLElement) => {
  gsap.to(element, {
    scale: 1,
    duration: 0.3,
    ease: 'power2.out',
  });
};