import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Clock, Users, ChevronRight } from 'lucide-react';
import { useFadeInUp, useStaggerReveal, useScrollTriggerRefresh } from '../../hooks/useGSAP';
import './ExperiencesSection.css';

const experiences = [
  {
    id: 1,
    title: 'Forest Meditation Retreat',
    category: 'Wellness',
    duration: '3 hours',
    price: '$120',
    image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600&h=400&fit=crop',
    description: 'Find inner peace among ancient trees',
    location: 'Sacred Grove'
  },
  {
    id: 2,
    title: 'Wildlife Safari Tour',
    category: 'Adventure',
    duration: '4 hours',
    price: '$180',
    image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=600&h=400&fit=crop',
    description: 'Spot rare forest species in their natural habitat',
    location: 'Deep Forest'
  },
  {
    id: 3,
    title: 'Culinary Forest Experience',
    category: 'Dining',
    duration: '2.5 hours',
    price: '$150',
    image: 'https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=600&h=400&fit=crop',
    description: 'Farm-to-table dining under the canopy',
    location: 'Forest Kitchen'
  },
  {
    id: 4,
    title: 'Sunset Yoga Session',
    category: 'Wellness',
    duration: '1.5 hours',
    price: '$85',
    image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600&h=400&fit=crop',
    description: 'Balance body and mind as the sun sets',
    location: 'Riverside Platform'
  },
  {
    id: 5,
    title: 'Hiking Adventure',
    category: 'Adventure',
    duration: '5 hours',
    price: '$160',
    image: 'https://images.unsplash.com/photo-1551516679-9c6ae9dec224?w=600&h=400&fit=crop',
    description: 'Trek through pristine forest trails',
    location: 'Mountain Ridge'
  },
  {
    id: 6,
    title: 'Spa & Wellness Day',
    category: 'Wellness',
    duration: '4 hours',
    price: '$350',
    image: 'https://images.unsplash.com/photo-1540575467063-178f50002cbc?w=600&h=400&fit=crop',
    description: 'Complete rejuvenation with nature-inspired treatments',
    location: 'Spa Center'
  }
];

const ExperiencesSection = () => {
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
    <section id="experiences" className="experiences-section-scroll">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Unforgettable Experiences</h2>
          <p className="section-subtitle">Immerse yourself in curated activities that connect you with nature and culture</p>
        </motion.div>

        <motion.div
          className="experiences-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          {experiences.map((exp) => (
            <motion.div
              key={exp.id}
              variants={itemVariants}
              className="experience-card"
              whileHover={{ y: -8 }}
            >
              <div className="exp-image-wrapper">
                <img src={exp.image} alt={exp.title} className="exp-image" />
                <div className="category-badge">{exp.category}</div>
              </div>

              <div className="exp-content">
                <h3 className="exp-title">{exp.title}</h3>
                <p className="exp-description">{exp.description}</p>

                <div className="exp-details">
                  <div className="detail">
                    <Clock size={14} />
                    <span>{exp.duration}</span>
                  </div>
                  <div className="detail">
                    <MapPin size={14} />
                    <span>{exp.location}</span>
                  </div>
                </div>

                <div className="exp-footer">
                  <span className="price">{exp.price}</span>
                  <button className="book-exp-btn">
                    Learn More <ChevronRight size={14} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ExperiencesSection;
