import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Hook for fade and slide up animations on scroll
 * @param {Object} options - Animation options
 * @param {number} options.duration - Animation duration (default: 1)
 * @param {number} options.delay - Animation delay (default: 0)
 * @param {string} options.stagger - Stagger effect for multiple elements
 */
export const useFadeInUp = (options = {}) => {
  const { duration = 1, delay = 0, stagger = 0 } = options;
  const elementRef = useRef(null);

  useEffect(() => {
    if (!elementRef.current) return;

    const targets = elementRef.current.querySelectorAll('[data-fade-in]');
    
    if (targets.length > 0) {
      gsap.fromTo(
        targets,
        {
          opacity: 0,
          y: 60,
        },
        {
          opacity: 1,
          y: 0,
          duration,
          delay,
          stagger,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: elementRef.current,
            start: 'top 80%',
            end: 'top 20%',
            toggleActions: 'play none none reverse',
            markers: false,
          },
        }
      );
    }

    return () => {
      ScrollTrigger.getAll().forEach(trigger => {
        if (trigger.vars.trigger === elementRef.current) {
          trigger.kill();
        }
      });
    };
  }, [duration, delay, stagger]);

  return elementRef;
};

/**
 * Hook for parallax effect on scroll
 * @param {number} speed - Parallax speed (default: 0.5)
 */
export const useParallax = (speed = 0.5) => {
  const elementRef = useRef(null);

  useEffect(() => {
    if (!elementRef.current) return;

    const parallaxElements = elementRef.current.querySelectorAll('[data-parallax]');
    
    parallaxElements.forEach(element => {
      gsap.to(element, {
        y: (i, target) => -parseFloat(target.dataset.parallax) * window.innerHeight * speed,
        ease: 'none',
        scrollTrigger: {
          trigger: elementRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1,
          markers: false,
        },
      });
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => {
        if (trigger.vars.trigger === elementRef.current) {
          trigger.kill();
        }
      });
    };
  }, [speed]);

  return elementRef;
};

/**
 * Hook for pinning sections (horizontal scroll effect optional)
 * @param {Object} options - Pin options
 */
export const useScrollPin = (options = {}) => {
  const { duration = 'auto' } = options;
  const elementRef = useRef(null);

  useEffect(() => {
    if (!elementRef.current) return;

    gsap.set(elementRef.current, { transformOrigin: 'center center', force3D: true });

    ScrollTrigger.create({
      trigger: elementRef.current,
      start: 'top top',
      end: () => `+=${elementRef.current.offsetHeight * 0.5}`,
      pin: true,
      scrub: 0.6,
      markers: false,
      onUpdate: (self) => {
        // Optional: Add custom animation during pin
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => {
        if (trigger.vars.trigger === elementRef.current) {
          trigger.kill();
        }
      });
    };
  }, [duration]);

  return elementRef;
};

/**
 * Hook for staggered reveal animations
 * @param {Object} options - Animation options
 */
export const useStaggerReveal = (options = {}) => {
  const { duration = 0.8, itemDelay = 0.1 } = options;
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const items = containerRef.current.querySelectorAll('[data-stagger-item]');
    
    gsap.fromTo(
      items,
      {
        opacity: 0,
        y: 50,
        scale: 0.9,
      },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration,
        stagger: itemDelay,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 75%',
          toggleActions: 'play none none reverse',
          markers: false,
        },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach(trigger => {
        if (trigger.vars.trigger === containerRef.current) {
          trigger.kill();
        }
      });
    };
  }, [duration, itemDelay]);

  return containerRef;
};

/**
 * Hook for smooth color transitions based on scroll
 * @param {Object} colors - Color progression object
 */
export const useScrollTint = (element, colors = {}) => {
  useEffect(() => {
    if (!element?.current) return;

    gsap.to(element.current, {
      backgroundColor: colors.end || '#FBF3E4',
      ease: 'none',
      scrollTrigger: {
        trigger: element.current,
        start: 'top center',
        end: 'bottom center',
        scrub: 1,
        markers: false,
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => {
        if (trigger.vars.trigger === element.current) {
          trigger.kill();
        }
      });
    };
  }, [element, colors]);
};

/**
 * Master hook to refresh ScrollTrigger on content updates
 */
export const useScrollTriggerRefresh = (dependencies = []) => {
  useEffect(() => {
    setTimeout(() => {
      ScrollTrigger.refresh();
    }, 100);

    return () => {
      ScrollTrigger.refresh();
    };
  }, dependencies);
};
