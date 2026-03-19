import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, Users, MapPin, Star } from 'lucide-react';
import Section from '../components/layout/Section';
import './Experiences.css';

const experiences = [
  {
    id: 1,
    name: 'Guided Forest Expedition',
    category: 'Nature',
    duration: '4 hours',
    price: '$120/person',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=400&fit=crop',
    description: 'Discover hidden waterfalls and ancient trails with expert naturalists',
    difficulty: 'Moderate',
    maxGroupSize: '8 people',
    highlights: ['Waterfall', 'Wildlife', 'Ancient Trees', 'Photography Spots']
  },
  {
    id: 2,
    name: 'Sunrise Yoga & Meditation',
    category: 'Wellness',
    duration: '90 minutes',
    price: '$65/person',
    image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=500&h=400&fit=crop',
    description: 'Begin your day with guided yoga and mindfulness in nature',
    difficulty: 'Easy',
    maxGroupSize: '15 people',
    highlights: ['Sunrise', 'Forest Sounds', 'Breathing Exercises', 'Meditation']
  },
  {
    id: 3,
    name: 'Gourmet Forest Dining',
    category: 'Dining',
    duration: '3 hours',
    price: '$250/person',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&h=400&fit=crop',
    description: 'Five-course meal prepared by our chef in the heart of the forest',
    difficulty: 'Easy',
    maxGroupSize: '12 people',
    highlights: ['Farm-to-Table', 'Wine Pairing', 'Organic Ingredients', 'Sunset Dining']
  },
  {
    id: 4,
    name: 'Wellness Spa Retreat',
    category: 'Wellness',
    duration: '4 hours',
    price: '$400/person',
    image: 'https://images.unsplash.com/photo-1544161515-81eddde5bbb0?w=500&h=400&fit=crop',
    description: 'Full-body rejuvenation with therapeutic treatments and herbal rituals',
    difficulty: 'Easy',
    maxGroupSize: '4 people',
    highlights: ['Massage', 'Herbal Bath', 'Facial', 'Relaxation Room']
  },
  {
    id: 5,
    name: 'Wildlife Photography Tour',
    category: 'Adventure',
    duration: '6 hours',
    price: '$180/person',
    image: 'https://images.unsplash.com/photo-1545391552-072e8ca08a8e?w=500&h=400&fit=crop',
    description: 'Capture stunning wildlife and landscape photography with expert guidance',
    difficulty: 'Moderate',
    maxGroupSize: '6 people',
    highlights: ['Bird Watching', 'Professional Tips', 'Landscape', 'Golden Hour']
  },
  {
    id: 6,
    name: 'Cooking Class & Dinner',
    category: 'Dining',
    duration: '3.5 hours',
    price: '$200/person',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=400&fit=crop',
    description: 'Learn to cook with local ingredients under expert chef guidance',
    difficulty: 'Easy',
    maxGroupSize: '8 people',
    highlights: ['Chef Training', 'Local Ingredients', 'Family Meal', 'Recipes to Take']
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

const Experiences = () => {
  const [filter, setFilter] = useState('All');
  const categories = ['All', ...new Set(experiences.map(e => e.category))];
  
  const filtered = filter === 'All' 
    ? experiences 
    : experiences.filter(e => e.category === filter);

  return (
    <div className="experiences-page">
      {/* Hero */}
      <section className="experiences-hero">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="hero-title">Unforgettable Experiences</h1>
          <p className="hero-subtitle">Adventure, wellness, and culinary excellence await</p>
        </motion.div>
      </section>

      {/* Filter */}
      <Section>
        <motion.div
          className="filter-container"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="filter-buttons">
            {categories.map(cat => (
              <motion.button
                key={cat}
                className={`filter-btn ${filter === cat ? 'active' : ''}`}
                onClick={() => setFilter(cat)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {cat}
              </motion.button>
            ))}
          </div>
        </motion.div>
      </Section>

      {/* Experiences Grid */}
      <Section>
        <motion.div
          className="experiences-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          {filtered.map(exp => (
            <motion.div
              key={exp.id}
              variants={cardVariants}
              className="experience-card glass"
              whileHover={{ y: -8 }}
            >
              <div className="exp-image-container">
                <motion.img
                  src={exp.image}
                  alt={exp.name}
                  whileHover={{ scale: 1.08 }}
                  transition={{ duration: 0.4 }}
                />
                <div className="exp-badge">{exp.category}</div>
              </div>

              <div className="exp-content">
                <h3 className="exp-name">{exp.name}</h3>
                <p className="exp-description">{exp.description}</p>

                <div className="exp-meta">
                  <div className="meta-item">
                    <Clock size={16} />
                    <span>{exp.duration}</span>
                  </div>
                  <div className="meta-item">
                    <Users size={16} />
                    <span>Max {exp.maxGroupSize}</span>
                  </div>
                </div>

                <div className="exp-highlights">
                  {exp.highlights.map((h, i) => (
                    <span key={i} className="highlight-tag">{h}</span>
                  ))}
                </div>

                <div className="exp-footer">
                  <span className="exp-price">{exp.price}</span>
                  <motion.button
                    className="book-exp-btn"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Book Now
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </Section>
    </div>
  );
};

export default Experiences;
