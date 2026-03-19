import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, Leaf, Flame } from 'lucide-react';
import Section from '../components/layout/Section';
import './Dining.css';

const menuItems = [
  { category: 'Appetizers', items: [
    { name: 'Forest Forage Plate', desc: 'Wild mushrooms, edible flowers, herb oil', price: '$16' },
    { name: 'Smoked Salmon & Dill', desc: 'House-smoked salmon, capers, crème fraîche', price: '$18' },
    { name: 'Organic Vegetables', desc: 'Seasonal estate vegetables with citrus vinaigrette', price: '$14' }
  ]},
  { category: 'Main Courses', items: [
    { name: 'Pan-Seared Lamb Chops', desc: 'Grass-fed, herb-crusted with forest mushroom jus', price: '$48' },
    { name: 'Wild Caught Trout', desc: 'Seasonal catch, brown butter, almonds', price: '$38' },
    { name: 'Estate Garden Risotto', desc: 'Arborio rice with seasonal vegetables and truffle oil', price: '$32' }
  ]},
  { category: 'Desserts', items: [
    { name: 'Forest Berry Tart', desc: 'Local berries, almond cream, forest honey', price: '$12' },
    { name: 'Chocolate Forest', desc: 'Dark chocolate, espresso mousse, hazelnut dust', price: '$14' }
  ]}
];

const Dining = () => {
  return (
    <div className="dining-page">
      {/* Hero */}
      <section className="dining-hero">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="hero-title">The Forest Kitchen</h1>
          <p className="hero-subtitle">Farm-to-table gastronomy in the heart of nature</p>
        </motion.div>
      </section>

      {/* Chef Section */}
      <Section>
        <motion.div
          className="chef-section glass"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="chef-container">
            <div className="chef-image">
              <motion.img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop"
                alt="Chef"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.4 }}
              />
            </div>
            <div className="chef-info">
              <h2>Meet Our Chef</h2>
              <p className="chef-title">Executive Chef Marcus Webb</p>
              <p className="chef-bio">
                With over 20 years of Michelin-starred experience, Chef Marcus brings culinary excellence to The Forest Kitchen. His philosophy centers on sustainable, local ingredients and respecting the bounty of nature. Every dish tells a story of our forest.
              </p>
              <div className="chef-credentials">
                <div className="credential">
                  <Award size={20} />
                  <div>
                    <h4>Michelin-Trained</h4>
                    <p>20+ years experience</p>
                  </div>
                </div>
                <div className="credential">
                  <Leaf size={20} />
                  <div>
                    <h4>Sustainable Focus</h4>
                    <p>Zero-waste kitchen</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </Section>

      {/* Menu Section */}
      <Section>
        <div className="menu-section">
          <motion.div
            className="menu-header"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2>Today's Menu</h2>
            <p>Subject to seasonal availability and local harvest</p>
          </motion.div>

          <div className="menu-grid">
            {menuItems.map((section, sIdx) => (
              <motion.div
                key={sIdx}
                className="menu-category"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: sIdx * 0.1 }}
              >
                <h3 className="category-title">{section.category}</h3>
                <div className="menu-items">
                  {section.items.map((item, iIdx) => (
                    <motion.div
                      key={iIdx}
                      className="menu-item"
                      whileHover={{ x: 10 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="item-header">
                        <h4>{item.name}</h4>
                        <span className="price">{item.price}</span>
                      </div>
                      <p className="item-desc">{item.desc}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* Dining Features */}
      <Section>
        <div className="dining-features">
          <motion.div
            className="feature-card glass"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            whileHover={{ y: -8 }}
          >
            <Flame size={32} className="feature-icon" />
            <h3>Wood-fired Preparations</h3>
            <p>All proteins perfectly charred over sustainably-sourced hardwood fires</p>
          </motion.div>

          <motion.div
            className="feature-card glass"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            whileHover={{ y: -8 }}
          >
            <Leaf size={32} className="feature-icon" />
            <h3>Estate Vineyards</h3>
            <p>Curated wine selection featuring our vineyard and local producers</p>
          </motion.div>

          <motion.div
            className="feature-card glass"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            whileHover={{ y: -8 }}
          >
            <Award size={32} className="feature-icon" />
            <h3>Private Events</h3>
            <p>Host unforgettable celebrations with bespoke catering and menus</p>
          </motion.div>
        </div>
      </Section>

      {/* CTA */}
      <Section>
        <motion.div
          className="dining-cta glass"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2>Reserve Your Table</h2>
          <p>Experience culinary excellence in an unparalleled natural setting</p>
          <motion.button
            className="cta-button"
            whileHover={{ scale: 1.05, backgroundColor: 'var(--accent-hover)' }}
            whileTap={{ scale: 0.95 }}
          >
            Make a Reservation
          </motion.button>
        </motion.div>
      </Section>
    </div>
  );
};

export default Dining;
