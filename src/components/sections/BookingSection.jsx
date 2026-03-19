import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Users, DollarSign, Check } from 'lucide-react';
import { useFadeInUp, useScrollTriggerRefresh } from '../../hooks/useGSAP';
import './BookingSection.css';

const BookingSection = () => {
  const sectionRef = useRef(null);
  const [formData, setFormData] = useState({
    checkIn: '',
    checkOut: '',
    guests: '2',
    roomType: 'deluxe'
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle booking logic
  };

  return (
    <section id="booking" className="booking-section-scroll">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Plan Your Escape</h2>
          <p className="section-subtitle">Book your perfect forest retreat in just a few clicks</p>
        </motion.div>

        <motion.div
          className="booking-container"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <div className="booking-form-wrapper">
            <form onSubmit={handleSubmit} className="booking-form">
              <div className="form-group">
                <label className="form-label">Check-in Date</label>
                <div className="input-wrapper">
                  <Calendar size={18} />
                  <input
                    type="date"
                    name="checkIn"
                    value={formData.checkIn}
                    onChange={handleInputChange}
                    className="form-input"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Check-out Date</label>
                <div className="input-wrapper">
                  <Calendar size={18} />
                  <input
                    type="date"
                    name="checkOut"
                    value={formData.checkOut}
                    onChange={handleInputChange}
                    className="form-input"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Number of Guests</label>
                <div className="input-wrapper">
                  <Users size={18} />
                  <select
                    name="guests"
                    value={formData.guests}
                    onChange={handleInputChange}
                    className="form-input"
                  >
                    {[1, 2, 3, 4, 5, 6].map(num => (
                      <option key={num} value={num}>{num} {num === 1 ? 'Guest' : 'Guests'}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Room Type</label>
                <select
                  name="roomType"
                  value={formData.roomType}
                  onChange={handleInputChange}
                  className="form-input"
                >
                  <option value="deluxe">Deluxe Forest Cabin</option>
                  <option value="premium">Premium Villa</option>
                  <option value="wellness">Wellness Suite</option>
                  <option value="family">Family Lodge</option>
                  <option value="treehouse">Eco Treehouse</option>
                  <option value="grand">Grand Suite</option>
                </select>
              </div>

              <motion.button
                type="submit"
                className="book-button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Check Availability
                <Check size={18} />
              </motion.button>
            </form>
          </div>

          <div className="booking-benefits">
            <h3>Why Book With Us?</h3>
            <ul>
              <li>
                <div className="benefit-icon">✓</div>
                <div>
                  <h4>Best Price Guarantee</h4>
                  <p>Get the lowest rates when booking directly</p>
                </div>
              </li>
              <li>
                <div className="benefit-icon">✓</div>
                <div>
                  <h4>Free Cancellation</h4>
                  <p>Cancel up to 7 days before arrival</p>
                </div>
              </li>
              <li>
                <div className="benefit-icon">✓</div>
                <div>
                  <h4>24/7 Support</h4>
                  <p>Our team is always here to help</p>
                </div>
              </li>
              <li>
                <div className="benefit-icon">✓</div>
                <div>
                  <h4>Exclusive Perks</h4>
                  <p>Early check-in and complimentary upgrades</p>
                </div>
              </li>
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default BookingSection;
