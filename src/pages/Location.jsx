import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Navigation } from 'lucide-react';
import Section from '../components/layout/Section';
import './Location.css';

const attractions = [
  { name: 'Crystal Lake', distance: '12 km', type: 'Natural' },
  { name: 'Ancient Forest Reserve', distance: '8 km', type: 'Nature' },
  { name: 'Mountain Peak Trail', distance: '15 km', type: 'Adventure' },
  { name: 'Riverside Café Village', distance: '10 km', type: 'Dining' },
  { name: 'Heritage Museum', distance: '20 km', type: 'Culture' },
  { name: 'Sunset Lookout Point', distance: '5 km', type: 'Scenic' },
];

const Location = () => {
  const [activeTab, setActiveTab] = useState('directions');

  return (
    <div className="location-page">
      {/* Hero */}
      <section className="location-hero">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="hero-title">Find Us</h1>
          <p className="hero-subtitle">Nestled in the heart of nature</p>
        </motion.div>
      </section>

      {/* Map Section */}
      <Section noPadding={true}>
        <motion.div
          className="map-container"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.5348826447906!2d-122.41941592346926!3d37.7749295!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085811a0e5a51ad%3A0x4c6b0a1c4e1e3c1e!2sForest%20Bliss%20Resort!5e0!3m2!1sen!2sus!4v1234567890123"
            width="100%"
            height="500"
            style={{ border: 'none' }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </motion.div>
      </Section>

      {/* Contact Info & Tabs */}
      <Section>
        <div className="location-content">
          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2>Contact Information</h2>

            <div className="info-item glass">
              <MapPin size={24} />
              <div>
                <h4>Address</h4>
                <p>Mountain Road 42<br />Forest Valley, CA 94102<br />United States</p>
              </div>
            </div>

            <div className="info-item glass">
              <Phone size={24} />
              <div>
                <h4>Phone</h4>
                <p>+1 (555) 123-4567<br /><span className="hours">24/7 Concierge</span></p>
              </div>
            </div>

            <div className="info-item glass">
              <Mail size={24} />
              <div>
                <h4>Email</h4>
                <p>hello@forestblissresort.com<br />bookings@forestblissresort.com</p>
              </div>
            </div>

            <div className="info-item glass">
              <Clock size={24} />
              <div>
                <h4>Hours</h4>
                <p>Check-in: 3:00 PM<br />Check-out: 11:00 AM</p>
              </div>
            </div>

            <motion.button
              className="whatsapp-btn"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              💬 Chat on WhatsApp
            </motion.button>
          </motion.div>

          {/* Tabs */}
          <motion.div
            className="location-tabs"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="tab-buttons">
              <motion.button
                className={`tab-btn ${activeTab === 'directions' ? 'active' : ''}`}
                onClick={() => setActiveTab('directions')}
                whileHover={{ scale: 1.05 }}
              >
                <Navigation size={18} /> Directions
              </motion.button>
              <motion.button
                className={`tab-btn ${activeTab === 'attractions' ? 'active' : ''}`}
                onClick={() => setActiveTab('attractions')}
                whileHover={{ scale: 1.05 }}
              >
                🌿 Nearby Attractions
              </motion.button>
            </div>

            <div className="tab-content">
              {activeTab === 'directions' && (
                <motion.div
                  className="directions-content"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                >
                  <h3>Getting Here</h3>
                  
                  <div className="direction-step">
                    <div className="step-number">✈️</div>
                    <div className="step-info">
                      <h4>By Air</h4>
                      <p>Fly into San Francisco International Airport (SFO) - 45 km away. We offer complimentary airport pickup. Flight time: ~1 hour</p>
                    </div>
                  </div>

                  <div className="direction-step">
                    <div className="step-number">🚗</div>
                    <div className="step-info">
                      <h4>By Car</h4>
                      <p>Drive via scenic Highway 101 North. Use GPS coordinates: 37.7749°N, 122.4194°W. Free parking available.</p>
                    </div>
                  </div>

                  <div className="direction-step">
                    <div className="step-number">🚌</div>
                    <div className="step-info">
                      <h4>By Bus</h4>
                      <p>Regional buses depart from San Francisco daily. Journey time: 90 minutes. Check local transit schedules.</p>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'attractions' && (
                <motion.div
                  className="attractions-content"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                >
                  <h3>Nearby Attractions</h3>
                  <div className="attractions-list">
                    {attractions.map((attr, idx) => (
                      <motion.div
                        key={idx}
                        className="attraction-item glass"
                        whileHover={{ x: 10 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className="attraction-badge">{attr.type}</div>
                        <h4>{attr.name}</h4>
                        <p>{attr.distance} away</p>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      </Section>

      {/* Parking & Facilities */}
      <Section>
        <motion.div
          className="facilities-grid"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="facility-card glass">
            <h3>🅿️ Parking</h3>
            <p>Free unlimited parking for all guests. Secure, covered spaces available.</p>
          </div>

          <div className="facility-card glass">
            <h3>🚴 Shuttle Service</h3>
            <p>Complimentary shuttle to nearby towns and attractions. Available 8 AM - 8 PM.</p>
          </div>

          <div className="facility-card glass">
            <h3>♿ Accessibility</h3>
            <p>Wheelchair accessible rooms and facilities. ADA compliant throughout the resort.</p>
          </div>

          <div className="facility-card glass">
            <h3>🌍 Climate</h3>
            <p>Moderate temperate climate year-round. Best season: Spring & Fall.</p>
          </div>
        </motion.div>
      </Section>
    </div>
  );
};

export default Location;
