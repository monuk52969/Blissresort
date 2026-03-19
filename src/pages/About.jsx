import React from 'react';
import { motion } from 'framer-motion';
import { Leaf, Award, Recycle, MapPin, Wifi, Car, Home, Waves, UtensilsCrossed, Trees } from 'lucide-react';
import './About.css';

// Animation variants matching the application style
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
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

const About = () => {
  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="about-hero">
        <motion.span 
          className="about-hero-subtitle text-gradient"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Discover Our Essence
        </motion.span>
        <motion.h1 
          className="about-hero-title title-gradient"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          We Invite guests to celebrate life
        </motion.h1>
      </section>

      {/* Our Story Section */}
      <section className="story-section">
        <div className="story-grid">
          <motion.div 
            className="story-content"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
          >
            <motion.h2 variants={itemVariants}>
              Our Story
            </motion.h2>
            <motion.p variants={itemVariants}>
              Located deep in the tranquil hills of Pasta Village, Forest Bliss Resort offers the perfect getaway for those looking to escape the noise and stress of city life. Tucked away in the serene bamboo forests of Vikasnagar, our luxury resort in Dehradun provides a unique blend of natural beauty, comfort, and adventure.
            </motion.p>
            <motion.p variants={itemVariants}>
              Forest Bliss Resort is your gateway to explore the untouched beauty of Dehradun, Chakrata, and the surrounding areas. Whether you're visiting for a peaceful retreat or an adventurous holiday, our resort in Pasta Village, Dehradun, offers a range of experiences that cater to every kind of traveler.
            </motion.p>
            <motion.p variants={itemVariants}>
              Today, we invite you to disconnect from the noise of the modern world and reconnect with the profound silence of the forest.
            </motion.p>
          </motion.div>
          
          <motion.div 
            className="story-image-container"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            <img 
              src="https://images.unsplash.com/photo-1542718610-a1d656d1884c?q=80&w=2070&auto=format&fit=crop" 
              alt="Forest landscape" 
              className="story-image"
            />
          </motion.div>
        </div>
      </section>

      {/* Our Philosophy Section */}
      <section className="philosophy-section">
        <div className="philosophy-header">
          <motion.h2 
            className="philosophy-title title-gradient"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            Our Philosophy
          </motion.h2>
        </div>

        <motion.div 
          className="philosophy-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {/* Card 1 */}
          <motion.div 
            className="philosophy-card glass"
            variants={itemVariants}
            whileHover={{ y: -10 }}
          >
            <div className="philosophy-icon">
              <Leaf size={32} />
            </div>
            <h3>Harmony</h3>
            <p>We believe true luxury shouldn't come at the Earth's expense. Our footprint is minimal, but our impact on your well-being is profound.</p>
          </motion.div>

          {/* Card 2 */}
          <motion.div 
            className="philosophy-card glass"
            variants={itemVariants}
            whileHover={{ y: -10 }}
          >
            <div className="philosophy-icon">
              <Award size={32} />
            </div>
            <h3>Excellence</h3>
            <p>From the thread count of our organic linens to the locally sourced ingredients in our kitchen, every detail is uncompromisingly curated.</p>
          </motion.div>

          {/* Card 3 */}
          <motion.div 
            className="philosophy-card glass"
            variants={itemVariants}
            whileHover={{ y: -10 }}
          >
            <div className="philosophy-icon">
              <Recycle size={32} />
            </div>
            <h3>Sustainability</h3>
            <p>100% renewable energy, zero single-use plastics, and a commitment to regenerating the local ecosystem that hosts us.</p>
          </motion.div>
        </motion.div>
      </section>

      {/* Location & Distance Section */}
      <section className="location-section">
        <div className="location-header">
          <motion.h2 
            className="location-title title-gradient"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <MapPin className="inline-icon" size={32} />
            Location & Distances
          </motion.h2>
          <motion.p 
            className="location-subtitle"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Conveniently accessible from major destinations
          </motion.p>
        </div>

        <motion.div 
          className="location-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          <motion.div className="location-card glass" variants={itemVariants}>
            <span className="distance-value">45 km</span>
            <p className="distance-label">From Chakrata</p>
          </motion.div>

          <motion.div className="location-card glass" variants={itemVariants}>
            <span className="distance-value">80 km</span>
            <p className="distance-label">From Rishikesh/Haridwar</p>
          </motion.div>

          <motion.div className="location-card glass" variants={itemVariants}>
            <span className="distance-value">145 km</span>
            <p className="distance-label">From Chandigarh</p>
          </motion.div>

          <motion.div className="location-card glass" variants={itemVariants}>
            <span className="distance-value">265 km</span>
            <p className="distance-label">From Delhi</p>
          </motion.div>
        </motion.div>
      </section>

      {/* Amenities & Facilities Section */}
      <section className="amenities-section">
        <div className="amenities-header">
          <motion.h2 
            className="amenities-title title-gradient"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            Facilities & Services
          </motion.h2>
          <motion.p 
            className="amenities-subtitle"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Everything you need for a perfect stay
          </motion.p>
        </div>

        <motion.div 
          className="amenities-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          <motion.div className="amenity-card glass" variants={itemVariants} whileHover={{ y: -5 }}>
            <div className="amenity-icon">
              <Wifi size={28} />
            </div>
            <h3>High Speed Wifi</h3>
            <p>Fast and reliable internet access throughout the resort.</p>
          </motion.div>

          <motion.div className="amenity-card glass" variants={itemVariants} whileHover={{ y: -5 }}>
            <div className="amenity-icon">
              <Car size={28} />
            </div>
            <h3>Pick & Drop Facility</h3>
            <p>Pick-up and drop service available at additional charges for a smooth and comfortable journey.</p>
          </motion.div>

          <motion.div className="amenity-card glass" variants={itemVariants} whileHover={{ y: -5 }}>
            <div className="amenity-icon">
              <Home size={28} />
            </div>
            <h3>Luxury & Comfortable Rooms</h3>
            <p>Spacious, well-furnished rooms designed for relaxation, comfort, and a restful experience.</p>
          </motion.div>

          <motion.div className="amenity-card glass" variants={itemVariants} whileHover={{ y: -5 }}>
            <div className="amenity-icon">
              <Waves size={28} />
            </div>
            <h3>Swimming Pool</h3>
            <p>A clean and well-maintained pool, perfect for relaxation and leisure.</p>
          </motion.div>

          <motion.div className="amenity-card glass" variants={itemVariants} whileHover={{ y: -5 }}>
            <div className="amenity-icon">
              <UtensilsCrossed size={28} />
            </div>
            <h3>Breakfast Included</h3>
            <p>With our service you may enjoy the finest life in our resort.</p>
          </motion.div>

          <motion.div className="amenity-card glass" variants={itemVariants} whileHover={{ y: -5 }}>
            <div className="amenity-icon">
              <Trees size={28} />
            </div>
            <h3>Garden Seating Area</h3>
            <p>A relaxing open-air seating space with table, chairs, and umbrella.</p>
          </motion.div>
        </motion.div>
      </section>
    </div>
  );
};

export default About;
