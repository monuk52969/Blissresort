import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, Users, Maximize2 } from 'lucide-react';
import { useFadeInUp, useStaggerReveal, useScrollTriggerRefresh } from '../../hooks/useGSAP';
import './AccommodationsSection.css';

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

const AccommodationsSection = () => {
  const [selectedRoom, setSelectedRoom] = useState(null);
  const sectionRef = useRef(null);

  // Apply GSAP animations
  useFadeInUp({ duration: 0.8, delay: 0.1, stagger: 0.1 });
  useStaggerReveal({ duration: 0.6, itemDelay: 0.1 });
  useScrollTriggerRefresh([]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 }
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
    <section id="accommodations" className="accommodations-section-scroll">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Luxury Accommodations</h2>
          <p className="section-subtitle">Choose from our curated collection of forest retreats designed for ultimate comfort</p>
        </motion.div>

        <motion.div
          className="rooms-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          {accommodations.map((room) => (
            <motion.div
              key={room.id}
              variants={itemVariants}
              className="room-card"
              whileHover={{ y: -10 }}
            >
              <div className="room-image-wrapper">
                <img src={room.image} alt={room.name} className="room-image" />
                <div className="room-overlay">
                  <motion.button
                    className="book-btn"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Book Now <ChevronRight size={16} />
                  </motion.button>
                </div>
              </div>

              <div className="room-info">
                <div className="room-header">
                  <h3>{room.name}</h3>
                  <p className="price">{room.price}</p>
                </div>

                <p className="room-description">{room.description}</p>

                <div className="room-specs">
                  <div className="spec">
                    <Users size={16} />
                    <span>{room.capacity}</span>
                  </div>
                  <div className="spec">
                    <Maximize2 size={16} />
                    <span>{room.size}</span>
                  </div>
                </div>

                <div className="amenities">
                  {room.amenities.map((amenity, idx) => (
                    <span key={idx} className="amenity-tag">{amenity}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default AccommodationsSection;
