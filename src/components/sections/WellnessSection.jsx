import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { Heart, Droplet, Wind, Leaf } from 'lucide-react';
import { useFadeInUp, useStaggerReveal, useScrollTriggerRefresh } from '../../hooks/useGSAP';
import './WellnessSection.css';

const wellnessPrograms = [
  {
    id: 1,
    title: 'Yoga & Meditation',
    icon: 'wind',
    image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600&h=400&fit=crop',
    description: 'Daily yoga classes and guided meditation sessions for mind-body balance',
    benefits: ['Stress Relief', 'Flexibility', 'Inner Peace', 'Mental Clarity']
  },
  {
    id: 2,
    title: 'Spa & Massage',
    icon: 'droplet',
    image: 'https://images.unsplash.com/photo-1540575467063-178f50002cbc?w=600&h=400&fit=crop',
    description: 'Luxurious spa treatments using natural forest-inspired therapies',
    benefits: ['Muscle Relaxation', 'Detoxification', 'Skin Renewal', 'Deep Relaxation']
  },
  {
    id: 3,
    title: 'Forest Therapy',
    icon: 'leaf',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop',
    description: 'Immersive nature walks and forest bathing experiences',
    benefits: ['Vitamin D Boost', 'Immune Boost', 'Nature Connection', 'Vitality']
  },
  {
    id: 4,
    title: 'Wellness Nutrition',
    icon: 'heart',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&h=400&fit=crop',
    description: 'Personalized nutrition plans and healthy cooking classes',
    benefits: ['Energy Boost', 'Weight Management', 'Better Sleep', 'Longevity']
  }
];

const WellnessSection = () => {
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
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="wellness" className="wellness-section-scroll">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Wellness Programs</h2>
          <p className="section-subtitle">
            Rejuvenate your mind, body, and spirit in a serene forest
            environment
          </p>
        </motion.div>

        <motion.div
          className="wellness-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {wellnessPrograms.map((program) => (
            <motion.div
              key={program.id}
              variants={itemVariants}
              className="wellness-card"
              whileHover={{ y: -10 }}
            >
              <div className="wellness-image-wrapper">
                <img
                  src={program.image}
                  alt={program.title}
                  className="wellness-image"
                />
                <div className="program-icon">
                  {program.icon === "wind" && <Wind size={32} />}
                  {program.icon === "droplet" && <Droplet size={32} />}
                  {program.icon === "leaf" && <Leaf size={32} />}
                  {program.icon === "heart" && <Heart size={32} />}
                </div>
              </div>

              <div className="wellness-info">
                <h3 className="program-title">{program.title}</h3>
                <p className="program-description">{program.description}</p>

                <div className="benefits-list">
                  {program.benefits.map((benefit, idx) => (
                    <li key={idx}>{benefit}</li>
                  ))}
                </div>

                <button className="discover-btn">Learn More</button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default WellnessSection;
