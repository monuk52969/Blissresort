import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { useFadeInUp, useStaggerReveal, useScrollTriggerRefresh } from '../../hooks/useGSAP';
import './TestimonialsSection.css';

const testimonials = [
  {
    id: 1,
    name: 'Sarah Johnson',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    rating: 5,
    text: 'Forest Bliss Resort exceeded all my expectations. The tranquility, service, and natural beauty created the perfect escape.'
  },
  {
    id: 2,
    name: 'Michael Chen',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    rating: 5,
    text: 'An absolutely incredible wellness retreat. The spa treatments and meditation sessions transformed my entire perspective.'
  },
  {
    id: 3,
    name: 'Emma Roberts',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    rating: 5,
    text: 'Our family had the most wonderful time here. The forest surroundings and activities kept everyone happy and engaged.'
  },
  {
    id: 4,
    name: 'James Wilson',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
    rating: 5,
    text: 'The personalized service and attention to detail at Forest Bliss is unmatched. Truly a luxury experience in nature.'
  }
];

const TestimonialsSection = () => {
  const sectionRef = useRef(null);

  // Apply GSAP animations
  useFadeInUp({ duration: 0.8, delay: 0.1, stagger: 0.1 });
  useStaggerReveal({ duration: 0.6, itemDelay: 0.1 });
  useScrollTriggerRefresh([]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  return (
    <section id="testimonials" className="testimonials-section-scroll">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Guest Stories</h2>
          <p className="section-subtitle">Hear from our delighted guests about their unforgettable experiences</p>
        </motion.div>

        <motion.div
          className="testimonials-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          {testimonials.map((testimonial) => (
            <motion.div
              key={testimonial.id}
              variants={itemVariants}
              className="testimonial-card"
              whileHover={{ y: -5 }}
            >
              <div className="testimonial-stars">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
              </div>

              <p className="testimonial-text">{testimonial.text}</p>

              <div className="testimonial-footer">
                <img
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  className="avatar"
                />
                <h4 className="guest-name">{testimonial.name}</h4>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
