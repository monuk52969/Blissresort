import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import Section from '../components/layout/Section';
import './Testimonials.css';

const testimonials = [
  {
    id: 1,
    name: 'Sarah Mitchell',
    role: 'Travel Magazine Editor',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop',
    text: 'Forest Bliss Resort transformed my understanding of luxury. It\'s not about excess, it\'s about harmony with nature. Every moment there felt like a healing journey.',
    rating: 5,
    location: 'New York, USA'
  },
  {
    id: 2,
    name: 'James Chen',
    role: 'CEO, Tech Company',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop',
    text: 'I came to disconnect from work stress. What I found was a sanctuary of peace and wellness. The spa services alone are worth the visit. I\'ll be returning every year.',
    rating: 5,
    location: 'San Francisco, USA'
  },
  {
    id: 3,
    name: 'Marie Laurent',
    role: 'Artist',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop',
    text: 'The natural beauty here reignited my creative spirit. From the cabin views to the gourmet dining, every detail is perfection. A true masterpiece of hospitality.',
    rating: 5,
    location: 'Paris, France'
  },
  {
    id: 4,
    name: 'David & Emma',
    role: 'Honeymooners',
    image: 'https://images.unsplash.com/photo-1517245386807-3e43a151519d?w=150&h=150&fit=crop',
    text: 'Our honeymoon exceeded all expectations. The treehouse cabin was magical, the activities were thrilling, and the service was impeccable. Thank you for creating memories we\'ll treasure forever.',
    rating: 5,
    location: 'London, UK'
  },
  {
    id: 5,
    name: 'Dr. Raj Patel',
    role: 'Wellness Coach',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop',
    text: 'As a wellness professional, I\'m impressed by the holistic approach here. The spa treatments are authentic, the yoga sessions transformative, and the environment perfectly healing.',
    rating: 5,
    location: 'Mumbai, India'
  }
];

const Testimonials = () => {
  const [current, setCurrent] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  useEffect(() => {
    if (!autoPlay) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [autoPlay]);

  const next = () => {
    setCurrent((prev) => (prev + 1) % testimonials.length);
    setAutoPlay(false);
  };

  const prev = () => {
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    setAutoPlay(false);
  };

  return (
    <div className="testimonials-page">
      {/* Hero */}
      <section className="testimonials-hero">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="hero-title">Guest Stories</h1>
          <p className="hero-subtitle">Hear from those who have experienced the magic</p>
        </motion.div>
      </section>

      {/* Testimonials Slider */}
      <Section>
        <div className="testimonials-slider">
          <div className="slider-wrapper">
            {testimonials.map((testimonial, idx) => (
              <motion.div
                key={testimonial.id}
                className="testimonial-slide glass"
                initial={{ opacity: 0, x: 100 }}
                animate={{ 
                  opacity: idx === current ? 1 : 0,
                  x: idx === current ? 0 : 100,
                  pointerEvents: idx === current ? 'auto' : 'none'
                }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="testimonial-content">
                  <div className="stars">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} size={18} fill="var(--accent-color)" color="var(--accent-color)" />
                    ))}
                  </div>
                  
                  <p className="testimonial-text">"{testimonial.text}"</p>
                  
                  <div className="testimonial-author">
                    <motion.img
                      src={testimonial.image}
                      alt={testimonial.name}
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.3 }}
                    />
                    <div className="author-info">
                      <h3>{testimonial.name}</h3>
                      <p className="role">{testimonial.role}</p>
                      <p className="location">{testimonial.location}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Controls */}
          <div className="slider-controls">
            <motion.button
              className="slider-btn prev"
              onClick={prev}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <ChevronLeft size={24} />
            </motion.button>

            <div className="slider-dots">
              {testimonials.map((_, idx) => (
                <motion.button
                  key={idx}
                  className={`dot ${idx === current ? 'active' : ''}`}
                  onClick={() => {
                    setCurrent(idx);
                    setAutoPlay(false);
                  }}
                  whileHover={{ scale: 1.2 }}
                  animate={{
                    scale: idx === current ? 1.3 : 1,
                    backgroundColor: idx === current ? 'var(--accent-color)' : 'var(--border-color)'
                  }}
                />
              ))}
            </div>

            <motion.button
              className="slider-btn next"
              onClick={next}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <ChevronRight size={24} />
            </motion.button>
          </div>

          {/* Counter */}
          <div className="slider-counter">
            <span>{String(current + 1).padStart(2, '0')}</span>
            <span className="divider">/</span>
            <span>{String(testimonials.length).padStart(2, '0')}</span>
          </div>
        </div>
      </Section>

      {/* Stats */}
      <Section>
        <motion.div
          className="testimonials-stats"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="stat-card glass">
            <h3>4.9/5</h3>
            <p>Average Rating</p>
          </div>
          <div className="stat-card glass">
            <h3>2,500+</h3>
            <p>Happy Guests</p>
          </div>
          <div className="stat-card glass">
            <h3>95%</h3>
            <p>Would Return</p>
          </div>
          <div className="stat-card glass">
            <h3>50+</h3>
            <p>Countries</p>
          </div>
        </motion.div>
      </Section>

      {/* CTA */}
      <Section>
        <motion.div
          className="testimonials-cta glass"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2>Join Our Community</h2>
          <p>Create your own unforgettable story at Forest Bliss Resort</p>
          <motion.button
            className="cta-button"
            whileHover={{ scale: 1.05, backgroundColor: 'var(--accent-hover)' }}
            whileTap={{ scale: 0.95 }}
          >
            Book Your Stay
          </motion.button>
        </motion.div>
      </Section>
    </div>
  );
};

export default Testimonials;
