import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { useFadeInUp, useScrollTriggerRefresh } from '../../hooks/useGSAP';
import './LocationSection.css';

const LocationSection = () => {
  const sectionRef = useRef(null);

  // Apply GSAP animations
  useFadeInUp({ duration: 0.8, delay: 0.1, stagger: 0.1 });
  useScrollTriggerRefresh([]);
  return (
    <section id="location" className="location-section-scroll">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Find Us</h2>
          <p className="section-subtitle">Visit Forest Bliss Resort nestled in the heart of nature</p>
        </motion.div>

        <div className="location-content">
          <motion.div
            className="location-map"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3652.0963387647455!2d-73.97627!3d40.77128!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c2588f0d3d1d1d%3A0x0!2sForest%20Bliss%20Resort!5e0!3m2!1sen!2sus!4v1615050900000"
              width="100%"
              height="500"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              title="Forest Bliss Resort Location"
            ></iframe>
          </motion.div>

          <motion.div
            className="location-info"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="info-box">
              <div className="info-icon">
                <MapPin size={24} />
              </div>
              <div>
                <h3>Address</h3>
                <p>Forest Bliss Resort<br />123 Nature Lane<br />Mountain Valley, NV 89101</p>
              </div>
            </div>

            <div className="info-box">
              <div className="info-icon">
                <Phone size={24} />
              </div>
              <div>
                <h3>Phone</h3>
                <p>Main: +1 (800) 123-4567<br />Reservations: +1 (800) 555-BLISS</p>
              </div>
            </div>

            <div className="info-box">
              <div className="info-icon">
                <Mail size={24} />
              </div>
              <div>
                <h3>Email</h3>
                <p>info@forestblissresort.com<br />reservations@forestblissresort.com</p>
              </div>
            </div>

            <div className="info-box">
              <div className="info-icon">
                <Clock size={24} />
              </div>
              <div>
                <h3>Hours</h3>
                <p>Reception: 24/7<br />Check-in: 3:00 PM - Check-out: 11:00 AM</p>
              </div>
            </div>

            <motion.button
              className="directions-btn"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Get Directions
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default LocationSection;
