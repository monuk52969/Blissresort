import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { Leaf, Award, Recycle, Heart } from 'lucide-react';
import { useFadeInUp, useParallax, useStaggerReveal, useScrollTriggerRefresh } from '../../hooks/useGSAP';
import './AboutSection.css';

const AboutSection = () => {
  const sectionRef = useRef(null);
  const storyGridRef = useRef(null);
  const valuesGridRef = useRef(null);

  // Apply GSAP animations
  useFadeInUp({ duration: 0.8, delay: 0.2, stagger: 0.1 });
  useStaggerReveal({ duration: 0.6, itemDelay: 0.1 });
  useScrollTriggerRefresh([]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
    }
  };

  return (
    <section className="about-section-scroll" id="about">
      {/* Hero Section */}
      <motion.div
        className="about-hero-scroll"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.8 }}
      >
        <div className="container">
          <motion.h1
            className="section-title"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            A Sanctuary Crafted by Nature
          </motion.h1>
          <motion.p
            className="section-subtitle"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            Discover our story of harmony, sustainability, and luxury
          </motion.p>
        </div>
      </motion.div>

      {/* Story Section */}
      <motion.div
        className="story-section-scroll"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.8 }}
      >
        <div className="container">
          <div className="story-grid">
            {/* Image + Text 1 */}
            <motion.div
              className="story-item"
              variants={itemVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
            >
              <div className="story-image">
                <motion.img
                  src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop"
                  alt="Forest sanctuary"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.4 }}
                />
              </div>
              <div className="story-content">
                <h2>Our Vision</h2>
                <p>
                  Nestled in the heart of ancient woodlands, Forest Bliss Resort represents a reimagining of luxury. 
                  We believe true opulence lies not in excess, but in the seamless harmony between sophisticated comfort 
                  and pristine natural beauty.
                </p>
              </div>
            </motion.div>

            {/* Text + Image 2 */}
            <motion.div
              className="story-item reversed"
              variants={itemVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
            >
              <div className="story-content">
                <h2>Sustainable Luxury</h2>
                <p>
                  Every decision we make is guided by a commitment to environmental stewardship. From our zero-waste kitchen 
                  to our hand-crafted cabins using reclaimed materials, we prove that luxury and sustainability are not mutually exclusive—
                  they are essential partners.
                </p>
              </div>
              <div className="story-image">
                <motion.img
                  src="https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=600&h=400&fit=crop"
                  alt="Sustainable resort"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.4 }}
                />
              </div>
            </motion.div>

            {/* Image + Text 3 */}
            <motion.div
              className="story-item"
              variants={itemVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
            >
              <div className="story-image">
                <motion.img
                  src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=600&h=400&fit=crop"
                  alt="Guest experience"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.4 }}
                />
              </div>
              <div className="story-content">
                <h2>An Invitation</h2>
                <p>
                  We invite you to experience a sanctuary where time slows, boundaries dissolve, and the authentic self emerges. 
                  Here, surrounded by whispering pines and ancient wisdom, you'll discover not just a retreat, but a transformation.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Core Values */}
      <motion.div
        className="values-section-scroll"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.8 }}
      >
        <div className="container">
          <motion.h2
            className="section-title-small"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Our Core Values
          </motion.h2>

          <motion.div
            className="values-grid"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
          >
            <motion.div
              className="value-card glass"
              variants={itemVariants}
              whileHover={{ y: -8 }}
            >
              <Leaf size={40} className="value-icon" />
              <h3>Sustainability</h3>
              <p>Every action rooted in respect for our planet and future generations</p>
            </motion.div>

            <motion.div
              className="value-card glass"
              variants={itemVariants}
              whileHover={{ y: -8 }}
            >
              <Heart size={40} className="value-icon" />
              <h3>Wellness</h3>
              <p>Holistic experiences that heal the body, mind, and spirit</p>
            </motion.div>

            <motion.div
              className="value-card glass"
              variants={itemVariants}
              whileHover={{ y: -8 }}
            >
              <Award size={40} className="value-icon" />
              <h3>Excellence</h3>
              <p>Uncompromising standards of quality in every detail</p>
            </motion.div>

            <motion.div
              className="value-card glass"
              variants={itemVariants}
              whileHover={{ y: -8 }}
            >
              <Recycle size={40} className="value-icon" />
              <h3>Restoration</h3>
              <p>A commitment to preserve and restore the natural world</p>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default AboutSection;
