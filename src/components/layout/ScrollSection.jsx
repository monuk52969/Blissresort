import React, { useRef } from 'react';
import { useFadeInUp, useParallax, useStaggerReveal } from '../../hooks/useGSAP';

/**
 * Reusable section wrapper with GSAP animations
 * @param {Object} props
 * @param {string} props.id - Section ID
 * @param {React.ReactNode} props.children - Section content
 * @param {boolean} props.parallax - Enable parallax effect
 * @param {boolean} props.stagger - Enable stagger animation
 * @param {string} props.className - Additional CSS classes
 */
export const ScrollSection = ({ 
  id, 
  children, 
  parallax = false, 
  stagger = true,
  className = '' 
}) => {
  const sectionRef = useRef(null);
  
  // Apply animations
  useFadeInUp({ duration: 1, delay: 0.1, stagger: stagger ? 0.1 : 0 });
  parallelObject.current = sectionRef;

  return (
    <section 
      id={id}
      ref={sectionRef}
      className={`scroll-section ${className}`}
    >
      {children}
    </section>
  );
};

/**
 * Wrapper for fade-in animation
 */
export const FadeInElement = ({ children, delay = 0, ...props }) => {
  return (
    <div data-fade-in style={{ '--delay': `${delay}s` }} {...props}>
      {children}
    </div>
  );
};

/**
 * Wrapper for parallax elements
 */
export const ParallaxElement = ({ children, speed = '0.5' }) => {
  return (
    <div data-parallax={speed}>
      {children}
    </div>
  );
};

/**
 * Wrapper for staggered items
 */
export const StaggerItem = ({ children, ...props }) => {
  return (
    <div data-stagger-item {...props}>
      {children}
    </div>
  );
};
