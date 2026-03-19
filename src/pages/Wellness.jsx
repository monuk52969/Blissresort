import React from 'react';
import { motion } from 'framer-motion';
import { Droplet, Wind, Leaf, Heart } from 'lucide-react';
import Section from '../components/layout/Section';
import './Wellness.css';

const services = [
  {
    id: 1,
    name: 'Signature Forest Massage',
    duration: '90 minutes',
    price: '$200',
    image: 'https://images.unsplash.com/photo-1544161515-81eddde5bbb0?w=400&h=300&fit=crop',
    description: 'Therapeutic massage combining ancient techniques with local botanicals',
    benefits: ['Muscle Recovery', 'Stress Relief', 'Improved Circulation']
  },
  {
    id: 2,
    name: 'Herbal Facial Treatment',
    duration: '60 minutes',
    price: '$150',
    image: 'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=400&h=300&fit=crop',
    description: 'Rejuvenating facial using forest herbs and organic skincare',
    benefits: ['Skin Rejuvenation', 'Anti-aging', 'Deep Cleansing']
  },
  {
    id: 3,
    name: 'Forest Ritual Bath',
    duration: '45 minutes',
    price: '$120',
    image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=400&h=300&fit=crop',
    description: 'Immersive thermal bath with mineral-rich water and essential oils',
    benefits: ['Detoxification', 'Relaxation', 'Skin Nourishment']
  },
  {
    id: 4,
    name: 'Sound Healing Session',
    duration: '60 minutes',
    price: '$160',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop',
    description: 'Therapeutic sound baths and meditation in our sanctuary',
    benefits: ['Mental Clarity', 'Emotional Balance', 'Deep Relaxation']
  },
  {
    id: 5,
    name: 'Hot Stone Therapy',
    duration: '75 minutes',
    price: '$180',
    image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400&h=300&fit=crop',
    description: 'Ancient healing technique with heated volcanic stones',
    benefits: ['Pain Relief', 'Muscle Tension', 'Energy Restoration']
  },
  {
    id: 6,
    name: 'Full Wellness Package',
    duration: '5 hours',
    price: '$650',
    image: 'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=400&h=300&fit=crop',
    description: 'Complete rejuvenation: massage, facial, bath, and meditation',
    benefits: ['Ultimate Relaxation', 'Complete Reset', 'Full Body Treatment']
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
  }
};

const Wellness = () => {
  return (
    <div className="wellness-page">
      {/* Hero */}
      <section className="wellness-hero">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="hero-title">Holistic Wellness</h1>
          <p className="hero-subtitle">Rejuvenate your body, mind, and soul</p>
        </motion.div>
      </section>

      {/* Philosophy */}
      <Section>
        <motion.div
          className="wellness-philosophy glass"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="philosophy-content">
            <h2>Our Philosophy</h2>
            <p>
              We believe true wellness emerges from harmony between body, mind, and environment. 
              Our treatments harness the healing power of nature, combining ancient wisdom with 
              modern therapeutic techniques. Every session is designed to restore balance and 
              awaken your inner vitality.
            </p>
            <div className="philosophy-pillars">
              <div className="pillar">
                <Heart size={24} />
                <h3>Holistic Care</h3>
                <p>Complete wellbeing</p>
              </div>
              <div className="pillar">
                <Leaf size={24} />
                <h3>Natural Healing</h3>
                <p>Pure botanicals</p>
              </div>
              <div className="pillar">
                <Wind size={24} />
                <h3>Mind-Body Balance</h3>
                <p>Inner harmony</p>
              </div>
            </div>
          </div>
        </motion.div>
      </Section>

      {/* Services */}
      <Section>
        <motion.div
          className="wellness-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          {services.map(service => (
            <motion.div
              key={service.id}
              variants={cardVariants}
              className="wellness-card glass"
              whileHover={{ y: -8 }}
            >
              <div className="service-image">
                <motion.img
                  src={service.image}
                  alt={service.name}
                  whileHover={{ scale: 1.08 }}
                  transition={{ duration: 0.4 }}
                />
              </div>

              <div className="service-content">
                <h3 className="service-name">{service.name}</h3>
                <p className="service-description">{service.description}</p>

                <div className="service-meta">
                  <span className="duration">⏱ {service.duration}</span>
                  <span className="price">{service.price}</span>
                </div>

                <div className="benefits">
                  {service.benefits.map((benefit, i) => (
                    <span key={i} className="benefit-badge">{benefit}</span>
                  ))}
                </div>

                <motion.button
                  className="book-service-btn"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Book Service
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </Section>

      {/* Practitioners */}
      <Section>
        <motion.div
          className="practitioners-section"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2>Meet Our Practitioners</h2>
          <p>Certified wellness experts with years of experience in holistic healing</p>
          <div className="practitioners-grid">
            {[1, 2, 3].map(i => (
              <motion.div
                key={i}
                className="practitioner-card glass"
                whileHover={{ scale: 1.03 }}
              >
                <img src={`https://images.unsplash.com/photo-150700${i}?w=300&h=300&fit=crop`} alt="Practitioner" />
                <h3>Wellness Expert {i}</h3>
                <p>Certified Massage Therapist & Holistic Healer</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </Section>

      {/* CTA */}
      <Section>
        <motion.div
          className="wellness-cta glass"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2>Begin Your Wellness Journey</h2>
          <p>Our team is ready to create a personalized wellness experience just for you</p>
          <motion.button
            className="cta-button"
            whileHover={{ scale: 1.05, backgroundColor: 'var(--accent-hover)' }}
            whileTap={{ scale: 0.95 }}
          >
            Schedule Consultation
          </motion.button>
        </motion.div>
      </Section>
    </div>
  );
};

export default Wellness;
