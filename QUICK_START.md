# Quick Start Guide - GSAP + ScrollTrigger Implementation

## Overview
Your Forest Bliss Resort website now features **advanced GSAP + ScrollTrigger** animations, converting your single-page scroll experience into a professional, animation-rich interface inspired by Codrops design patterns.

## What's New

### ✨ Smooth Scroll Animations
- **Fade-in + Slide-up**: Sections reveal smoothly as you scroll
- **Staggered Reveals**: Cards appear with cascading animation
- **Parallax Effects**: Background images move slower than foreground (coming with data attributes)
- **Active Section Highlighting**: Navbar shows which section you're viewing

### 🎬 How It Works
1. **GSAP Hooks** detect when sections enter the viewport
2. **ScrollTrigger** automatically triggers animations
3. **Navbar** highlights current section as you scroll
4. **Smooth scroll** navigation between sections

## Getting Started

### 1. Start Development Server
```bash
npm run dev
```

### 2. Test the Animations
- Open browser DevTools (F12)
- Go to Performance tab
- Scroll the page
- You should see smooth 60fps animations

### 3. Check Current Features
- ✅ Fade-in animations on section enter
- ✅ Staggered card reveals
- ✅ Active navbar highlighting
- ✅ Smooth scroll navigation
- ✅ Dark/Light theme support
- ✅ Mobile responsive

## Key Features by Section

### AboutSection
```
Hero with fade-in title + subtitle
↓
Alternating image/text story items (parallax-ready)
↓
Core values grid (staggered reveal)
```

### AccommodationsSection
```
Staggered reveal of 6 room cards
Each card: hover animation, price highlight
Grid responsive layout (3 cols → 1 col mobile)
```

### ExperiencesSection
```
Grid of 6 experience cards
Category badges, duration, location
Staggered animation on scroll
```

### GallerySection
```
Masonry image grid (4 cols responsive)
Each image: fade-in, parallax on hover
Lightbox modal for zoomed view
```

### Dining & Wellness & Other Sections
```
Similar patterns:
- Staggered card reveals
- Hover animations
- Active section detection
```

## Customization Guide

### Add Animation to New Section

1. **Import hooks**:
```jsx
import { useFadeInUp, useStaggerReveal, useScrollTriggerRefresh } from '../../hooks/useGSAP';
```

2. **Use in component**:
```jsx
const MySection = () => {
  const sectionRef = useRef(null);
  
  // Apply GSAP animations
  useFadeInUp({ duration: 0.8, delay: 0.1, stagger: 0.1 });
  useStaggerReveal({ duration: 0.6, itemDelay: 0.1 });
  useScrollTriggerRefresh([]);
  
  return (
    <section id="my-section">
      {/* Your content */}
    </section>
  );
};
```

3. **Elements automatically animate** when they enter viewport!

### Adjust Animation Timing

```jsx
// Slower animation
useFadeInUp({ duration: 1.5, delay: 0.2 });

// Faster stagger
useStaggerReveal({ duration: 0.4, itemDelay: 0.05 });

// No stagger
useFadeInUp({ duration: 0.8, stagger: 0 });
```

### Add Parallax Effect

Coming Soon! Use `data-parallax="0.5"` attribute:
```jsx
<img data-parallax="0.5" src="image.jpg" />
```

## Navbar Active Section Detection

The navbar automatically highlights which section you're viewing:

```jsx
// In Navbar.jsx
const activeSection = useActiveSection(sectionIds, 150);

// Menu item turns orange when active
<button className={`menu-link ${activeSection === item.id ? 'active' : ''}`}>
```

You can customize the offset (150px from top) in:
```jsx
const activeSection = useActiveSection(sectionIds, 100); // Change 100 to your value
```

## Performance Tips

### 1. enable Debug Mode
In `src/hooks/useGSAP.js`, change:
```js
markers: false  // Change to true to see trigger markers
```

### 2. Monitor Performance
- Open DevTools → Performance tab
- Scroll and record
- Look for 60fps consistent frame rate

### 3. Optimize if needed
```css
/* Reduce animations on low-end devices */
@media (max-width: 768px) {
  [data-fade-in] {
    animation-duration: 0.5s; /* Faster on mobile */
  }
}
```

## Accessibility

The site respects user preferences:
- If user has `prefers-reduced-motion` enabled, animations are disabled
- Keyboard navigation fully functional
- Screen readers compatible

## Browser Support

- ✅ Chrome/Chromium 60+
- ✅ Firefox 55+
- ✅ Safari 12+
- ✅ Edge 79+
- ✅ Mobile browsers (iOS 12+, Chrome Android)

## Troubleshooting

### Animations not working?
1. Check browser console for errors
2. Verify section has proper `id` attribute
3. Ensure useRef is properly initialized
4. Clear browser cache (Ctrl+Shift+Delete)

### Navbar highlighting not updating?
1. Verify section IDs match exactly
2. Check offset value (try 150, 100, 200)
3. Scroll slowly to test - might be too fast

### Janky scroll performance?
1. Check DevTools Performance tab
2. Disable browser extensions
3. Close other heavy tabs
4. Test in incognito mode

## File Locations

```
src/
├── hooks/
│   ├── useGSAP.js          ← GSAP animation hooks
│   └── useScroll.js        ← Scroll utility hooks
├── styles/
│   └── scroll.css          ← Global scroll styles
├── components/sections/    ← All 10 sections
└── App.jsx                 ← Main app (GSAP optimized)
```

## Documentation

Full documentation available in:
📖 [/GSAP_INTEGRATION.md](/GSAP_INTEGRATION.md)

## Next Steps

1. ✅ Test all animations with `npm run dev`
2. ⬜ Add custom animations to new sections
3. ⬜ Enable parallax on images
4. ⬜ Add more Codrops-inspired patterns
5. ⬜ Optimize for slow devices

## Support

For GSAP documentation:
- [GSAP Docs](https://greensock.com/docs)
- [ScrollTrigger Docs](https://greensock.com/scrolltrigger/)
- [Codrops Tutorials](https://tympanus.net/codrops/)

---

**Happy scrolling!** 🎨✨
