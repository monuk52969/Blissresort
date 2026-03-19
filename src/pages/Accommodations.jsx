import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, MapPin, Users, Wind, Wifi, Coffee } from 'lucide-react';
import Section from '../components/layout/Section';
import './Accommodations.css';

const accommodations = [
  {
    id: 1,
    name: 'Deluxe Forest Cabin',
    price: '$450/night',
    image: 'https://images.unsplash.com/photo-1520763185298-1b434c919eba?w=600&h=400&fit=crop',
    description: 'Immerse yourself in nature with panoramic forest views',
    amenities: ['King Bed', 'Hot Tub', 'Fireplace', 'WiFi', 'Living Area'],
    capacity: '2-4 guests',
    size: '650 sq ft'
  },
  {
    id: 2,
    name: 'Premium Villa',
    price: '$750/night',
    image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=600&h=400&fit=crop',
    description: 'Luxury retreat with private infinity pool and sauna',
    amenities: ['King Bed', 'Infinity Pool', 'Sauna', 'Steam Shower', 'Full Kitchen'],
    capacity: '4-6 guests',
    size: '1200 sq ft'
  },
  {
    id: 3,
    name: 'Wellness Suite',
    price: '$600/night',
    image: 'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=600&h=400&fit=crop',
    description: 'Designed for tranquility and rejuvenation',
    amenities: ['Meditation Room', 'Yoga Area', 'Jacuzzi', 'Air Purification', 'Herbal Bar'],
    capacity: '2 guests',
    size: '550 sq ft'
  },
  {
    id: 4,
    name: 'Family Lodge',
    price: '$850/night',
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600&h=400&fit=crop',
    description: 'Perfect for families with kids, spacious and comfortable',
    amenities: ['2 Bedrooms', 'Game Room', 'Kitchen', 'Living Spaces', 'Playground Access'],
    capacity: '6-8 guests',
    size: '1500 sq ft'
  },
  {
    id: 5,
    name: 'Eco Treehouse',
    price: '$550/night',
    image: 'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=600&h=400&fit=crop',
    description: 'Unique experience suspended among the canopy',
    amenities: ['Spiral Staircase', 'Glass Ceiling', 'Eco Toilets', 'Rainwater Shower', 'Bird Safety'],
    capacity: '2 guests',
    size: '400 sq ft'
  },
  {
    id: 6,
    name: 'Grand Suite',
    price: '$1200/night',
    image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&h=400&fit=crop',
    description: 'The ultimate luxury experience with personalized service',
    amenities: ['Penthouse View', 'Private Chef', 'Wine Cellar', '360 Terrace', 'Concierge'],
    capacity: '4-6 guests',
    size: '2000 sq ft'
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 }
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

const cardVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
  },
  hover: {
    y: -10,
    transition: { duration: 0.3 }
  }
};

const Accommodations = () => {
  const [selectedRoom, setSelectedRoom] = useState(null);

  return (
    <div className="accommodations-page">
      {/* Hero Section */}
      <section className="accommodations-hero">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="hero-title">Luxury Accommodations</h1>
          <p className="hero-subtitle">Choose from our curated collection of forest retreats</p>
        </motion.div>
      </section>

      {/* Rooms Grid */}
      <Section>
        <motion.div
          className="accommodations-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          {accommodations.map((room, idx) => (
            <motion.div
              key={room.id}
              variants={cardVariants}
              whileHover="hover"
              className="room-card glass"
              onClick={() => setSelectedRoom(room)}
            >
              <div className="room-image-container">
                <motion.img
                  src={room.image}
                  alt={room.name}
                  className="room-image"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.4 }}
                />
                <div className="room-overlay">
                  <motion.button
                    className="book-now-btn"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Book Now
                  </motion.button>
                </div>
              </div>
              
              <div className="room-content">
                <h3 className="room-name">{room.name}</h3>
                <p className="room-description">{room.description}</p>
                
                <div className="room-stats">
                  <div className="stat">
                    <Users size={16} />
                    <span>{room.capacity}</span>
                  </div>
                  <div className="stat">
                    <Wind size={16} />
                    <span>{room.size}</span>
                  </div>
                </div>
                
                <div className="room-amenities">
                  {room.amenities.slice(0, 3).map((amenity, i) => (
                    <span key={i} className="amenity-tag">{amenity}</span>
                  ))}
                </div>
                
                <div className="room-footer">
                  <span className="room-price">{room.price}</span>
                  <motion.div
                    whileHover={{ x: 5 }}
                  >
                    <ChevronRight size={20} />
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </Section>

      {/* CTA Section */}
      <Section>
        <motion.div
          className="accommodations-cta"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2>Need Help Choosing?</h2>
          <p>Our concierge team is available 24/7 to help you find the perfect accommodation for your stay.</p>
          <motion.button
            className="cta-button"
            whileHover={{ scale: 1.05, backgroundColor: 'var(--accent-hover)' }}
            whileTap={{ scale: 0.95 }}
          >
            Contact Concierge
          </motion.button>
        </motion.div>
      </Section>
    </div>
  );
};

export default Accommodations;
