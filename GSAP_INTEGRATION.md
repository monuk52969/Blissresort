# GSAP + ScrollTrigger Integration Guide

## Overview

This document describes the GSAP (GreenSock Animation Platform) + ScrollTrigger implementation for the Forest Bliss Resort website's scroll-based animations, inspired by Codrops design patterns.

## Architecture

### Core Hooks (`src/hooks/`)

#### `useGSAP.js`
Provides reusable GSAP animation hooks:

1. **useFadeInUp(options)**
   - Fade-in and slide-up animations on scroll
   - Parameters:
     - `duration`: Animation duration (default: 1)
     - `delay`: Animation delay (default: 0)
     - `stagger`: Stagger effect for multiple elements
   - Usage: Apply to `[data-fade-in]` elements
   ```jsx
   const ref = useFadeInUp({ duration: 0.8, stagger: 0.1 });
   ```

2. **useParallax(speed)**
   - Parallax scroll effect
   - Parameters:
     - `speed`: Parallax speed (default: 0.5)
   - Usage: Apply to `[data-parallax]` elements

3. **useScrollPin(options)**
   - Pin sections during scroll
   - Creates pinning effect for storytelling
   - Usage: For special section effects

4. **useStaggerReveal(options)**
   - Staggered reveal animations for grid items
   - Parameters:
     - `duration`: Animation duration (default: 0.8)
     - `itemDelay`: Delay between items (default: 0.1)
   - Usage: Revels items with stagger effect

5. **useScrollTriggerRefresh(dependencies)**
   - Refreshes ScrollTrigger on content updates
   - Call after dynamic content changes

#### `useScroll.js`
Provides scroll-specific utilities:

1. **useActiveSection(sectionIds, offset)**
   - Detects which section is currently in viewport
   - Parameters:
     - `sectionIds`: Array of section IDs to track
     - `offset`: Offset from top (default: 100)
   - Returns: Currently active section ID
   ```jsx
   const activeSection = useActiveSection(['about', 'gallery'], 150);
   ```

2. **useScrollProgress()**
   - Calculates scroll progress (0-1)
   - Returns: Scroll progress value

3. **useSmoothScroll()**
   - Smooth scroll to section
   - Returns: scrollToSection function

### Section Components

Each section in `src/components/sections/` uses GSAP animations:

```jsx
const MySection = () => {
  const sectionRef = useRef(null);

  // Apply GSAP animations
  useFadeInUp({ duration: 0.8, delay: 0.1, stagger: 0.1 });
  useStaggerReveal({ duration: 0.6, itemDelay: 0.1 });
  useScrollTriggerRefresh([]);

  return (
    <section id="my-section">
      {/* Content with animations */}
    </section>
  );
};
```

### Navbar Active Section Highlighting

The Navbar component now detects the currently visible section and highlights the corresponding menu link:

```jsx
const sectionIds = ['about', 'accommodations', 'experiences', ...];
const activeSection = useActiveSection(sectionIds, 150);

// In menu:
<button className={`menu-link ${activeSection === item.id ? 'active' : ''}`}>
  {item.title}
</button>
```

CSS for active state:
```css
.menu-link.active .menu-link-heading {
  color: var(--accent-color);
}

.menu-link.active .menu-link-bg {
  transform: scale(1, 1);
}
```

## Animation Patterns

### Pattern 1: Fade In + Slide Up
```jsx
useFadeInUp({ duration: 0.8, delay: 0.1 });
```
- Elements fade from opacity 0 to 1
- Elements slide up from `translateY(60px)` to 0
- Triggered when element enters viewport

### Pattern 2: Staggered Reveal (Grid Items)
```jsx
useStaggerReveal({ duration: 0.6, itemDelay: 0.1 });
```
- Multiple items reveal with stagger effect
- Each item delays by 0.1s
- Great for card grids

### Pattern 3: Parallax Scroll
```jsx
useParallax(0.5);
```
- Background elements move slower than foreground
- Creates depth effect
- Smooth scroll-triggered transformation

### Pattern 4: Scroll Pin
```jsx
useScrollPin({ duration: 'auto' });
```
- Section stays pinned while scrolling
- Useful for storytelling/highlight sections
- Optional: Add animations during pinned state

## CSS Data Attributes

Elements are animated using GSAP by adding data attributes:

```html
<!-- Fade in element -->
<div data-fade-in>Content</div>

<!-- Parallax element -->
<img data-parallax="0.5" src="image.jpg" />

<!-- Stagger item in grid -->
<div className="item" data-stagger-item>Item 1</div>
<div className="item" data-stagger-item>Item 2</div>
```

## Performance Optimization

### GPU Acceleration
- `will-change: transform` on scroll elements
- `contain: layout style paint` on sections
- Smooth scroll behavior with `scroll-behavior: smooth`

### Lazy Loading
- ScrollTrigger only animates elements in viewport
- Automatic cleanup of killed triggers
- Refresh on content updates

### Reduced Motion Support
```css
@media (prefers-reduced-motion: reduce) {
  /* Animations disabled for users who prefer reduced motion */
  * {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

## Smooth Scroll Navigation

### Navbar Link Scrolling
```jsx
const scrollToSection = (sectionId) => {
  const element = document.getElementById(sectionId);
  element.scrollIntoView({ behavior: 'smooth' });
};
```

### Active Link Detection
```jsx
// Navbar automatically highlights current section
const activeSection = useActiveSection(sectionIds, 150);
```

## CSS Variables for Theming

All animations respect theme colors through CSS variables:
```css
--accent-color: #E1770D; /* Orange highlight */
--accent-color-dark: #cf6c0c; /* Darker variant */
--transition-normal: 0.3s cubic-bezier(0.4, 0, 0.2, 1);
--transition-fast: 0.15s cubic-bezier(0.4, 0, 0.2, 1);
```

## Sections Using GSAP

All 10 scroll sections use integrated GSAP animations:

1. **AboutSection** - Fade-in + parallax images
2. **AccommodationsSection** - Staggered card reveal
3. **ExperiencesSection** - Staggered experience cards
4. **GallerySection** - Grid image fade-in + parallax
5. **DiningSection** - Staggered venue cards
6. **WellnessSection** - Staggered program cards
7. **TestimonialsSection** - Staggered testimonial cards
8. **BookingSection** - Form fade-in animations
9. **FAQSection** - FAQ item animations
10. **LocationSection** - Map + info boxes fade-in

## Testing & Debugging

### ScrollTrigger Markers
Enable debug markers in hooks:
```jsx
// In useGSAP.js, change markers: false to markers: true
scrollTrigger: {
  trigger: element,
  markers: true, // Shows debug visual markers
}
```

### Console Logging
```jsx
useEffect(() => {
  const handleScroll = () => {
    console.log('Current Section:', activeSection);
    console.log('Scroll Progress:', scrollProgress);
  };
}, []);
```

### Performance Testing
- Use Chrome DevTools Performance tab
- Check FPS during scroll
- Monitor GPU memory usage
- Verify smooth 60fps animation

## Browser Compatibility

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+
- Mobile browsers (iOS Safari 12+, Chrome Android)

## Common Issues & Solutions

### Issue: Animations not triggering
**Solution**: Ensure elements have proper data attributes and refs are correctly passed

### Issue: Janky scrolling
**Solution**: Check for `will-change` overuse, disable unnecessary animations

### Issue: Active section not updating
**Solution**: Verify section IDs match exactly in both HTML and useActiveSection array

### Issue: Parallax not working
**Solution**: Ensure data-parallax attribute has numeric value as string

## Future Enhancements

- [ ] Horizontal scroll sections
- [ ] SVG path animations on scroll
- [ ] Text reveal animations (GSAP gsap.to with text plugin)
- [ ] Scrubbed timeline for interactive sections
- [ ] Image lazy loading with animation triggers

## Resources

- [GSAP Documentation](https://greensock.com/docs/)
- [ScrollTrigger Docs](https://greensock.com/scrolltrigger/)
- [Codrops Articles](https://tympanus.net/codrops/)
- [GSAP Demos](https://codepen.io/collection/AopWWW)
