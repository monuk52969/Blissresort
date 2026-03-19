import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import Section from '../components/layout/Section';
import './FAQ.css';

const faqs = [
  {
    id: 1,
    category: 'Booking & Reservations',
    question: 'What is the cancellation policy?',
    answer: 'We offer flexible cancellation up to 7 days before your arrival with full refund. Cancellations within 7 days are charged 50% of the booking price. For more information, contact our reservations team.'
  },
  {
    id: 2,
    category: 'Booking & Reservations',
    question: 'Is there a minimum stay requirement?',
    answer: 'We recommend a minimum of 2 nights for the best experience. However, single-night bookings are available during off-season periods. Please contact us for availability.'
  },
  {
    id: 3,
    category: 'Booking & Reservations',
    question: 'Do you offer group discounts?',
    answer: 'Yes! We offer special rates for groups of 8 or more. Please contact our group coordinator at groups@forestblissresort.com for customized packages.'
  },
  {
    id: 4,
    category: 'Facilities & Amenities',
    question: 'Are pets allowed at the resort?',
    answer: 'We are pet-friendly and welcome small pets with prior approval. An additional fee of $50 per stay applies. Please inform us during booking.'
  },
  {
    id: 5,
    category: 'Facilities & Amenities',
    question: 'Does the resort have WiFi?',
    answer: 'Yes, we offer complimentary high-speed Starlink WiFi throughout the resort. We also have WiFi-free zones for those seeking a complete digital detox.'
  },
  {
    id: 6,
    category: 'Facilities & Amenities',
    question: 'What activities are included in the stay?',
    answer: 'Your stay includes access to hiking trails, yoga classes, and the meditation garden. Most activities require separate bookings and additional fees.'
  },
  {
    id: 7,
    category: 'Dining',
    question: 'Are dietary restrictions accommodated?',
    answer: 'Absolutely! We cater to all diets including vegan, vegetarian, gluten-free, and other allergies. Please inform us during booking or upon arrival.'
  },
  {
    id: 8,
    category: 'Dining',
    question: 'Can I make restaurant reservations in advance?',
    answer: 'Yes, we recommend booking dinner at The Forest Kitchen at least 2 days in advance. For special events or large groups, please contact us a week ahead.'
  },
  {
    id: 9,
    category: 'Transportation',
    question: 'Is airport pickup available?',
    answer: 'Yes, we offer complimentary airport pickup from the nearest airport (45 km away). Please provide your flight details 24 hours before arrival.'
  },
  {
    id: 10,
    category: 'Transportation',
    question: 'Do you have parking facilities?',
    answer: 'We have ample free parking for all guests. If you prefer not to drive, our shuttle service operates throughout the day to nearby attractions.'
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.05, delayChildren: 0.2 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] }
  }
};

const FAQ = () => {
  const categories = ['All', ...new Set(faqs.map(faq => faq.category))];
  const [activeCategory, setActiveCategory] = useState('All');
  const [expandedId, setExpandedId] = useState(null);

  const filtered = activeCategory === 'All'
    ? faqs
    : faqs.filter(faq => faq.category === activeCategory);

  return (
    <div className="faq-page">
      {/* Hero */}
      <section className="faq-hero">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="hero-title">Frequently Asked Questions</h1>
          <p className="hero-subtitle">Find answers to common questions about your stay</p>
        </motion.div>
      </section>

      {/* Category Filter */}
      <Section>
        <motion.div
          className="category-filter"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="filter-buttons">
            {categories.map(cat => (
              <motion.button
                key={cat}
                className={`filter-btn ${activeCategory === cat ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {cat}
              </motion.button>
            ))}
          </div>
        </motion.div>
      </Section>

      {/* FAQs */}
      <Section>
        <motion.div
          className="faq-list"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          {filtered.map((faq) => (
            <motion.div
              key={faq.id}
              variants={itemVariants}
              className="faq-item"
            >
              <motion.button
                className={`faq-header ${expandedId === faq.id ? 'expanded' : ''}`}
                onClick={() => setExpandedId(expandedId === faq.id ? null : faq.id)}
              >
                <div className="faq-title-section">
                  <span className="faq-category">{faq.category}</span>
                  <h3>{faq.question}</h3>
                </div>
                <motion.div
                  className="chevron"
                  animate={{ rotate: expandedId === faq.id ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown size={24} />
                </motion.div>
              </motion.button>

              <motion.div
                className="faq-content"
                initial={{ opacity: 0, height: 0 }}
                animate={{
                  opacity: expandedId === faq.id ? 1 : 0,
                  height: expandedId === faq.id ? 'auto' : 0
                }}
                transition={{ duration: 0.4 }}
              >
                <p>{faq.answer}</p>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </Section>

      {/* Contact CTA */}
      <Section>
        <motion.div
          className="faq-contact"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="contact-content glass">
            <h2>Didn't find your answer?</h2>
            <p>Our support team is here to help</p>
            <div className="contact-methods">
              <motion.button
                className="contact-btn"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                📧 Email Us
              </motion.button>
              <motion.button
                className="contact-btn"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                💬 Live Chat
              </motion.button>
              <motion.button
                className="contact-btn"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                📞 Call Us
              </motion.button>
            </div>
          </div>
        </motion.div>
      </Section>
    </div>
  );
};

export default FAQ;
