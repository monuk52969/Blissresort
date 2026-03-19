import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Users, Home } from 'lucide-react';
import Section from '../components/layout/Section';
import './Booking.css';

const rooms = [
  { id: 1, name: 'Deluxe Forest Cabin', price: 450 },
  { id: 2, name: 'Premium Villa', price: 750 },
  { id: 3, name: 'Wellness Suite', price: 600 },
];

const Booking = () => {
  const [formData, setFormData] = useState({
    checkIn: '',
    checkOut: '',
    guests: 2,
    room: 1,
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
  });

  const [currentStep, setCurrentStep] = useState(1);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleNext = () => {
    if (currentStep < 3) setCurrentStep(currentStep + 1);
  };

  const handlePrev = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const calculateNights = () => {
    if (!formData.checkIn || !formData.checkOut) return 0;
    const checkIn = new Date(formData.checkIn);
    const checkOut = new Date(formData.checkOut);
    return Math.ceil((checkOut - checkIn) / (1000 * 60 * 60 * 24));
  };

  const selectedRoom = rooms.find(r => r.id === parseInt(formData.room));
  const nights = calculateNights();
  const totalPrice = selectedRoom ? selectedRoom.price * nights : 0;

  return (
    <div className="booking-page">
      {/* Hero */}
      <section className="booking-hero">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="hero-title">Book Your Escape</h1>
          <p className="hero-subtitle">Simple, transparent, and secure booking</p>
        </motion.div>
      </section>

      {/* Booking Form */}
      <Section>
        <motion.div
          className="booking-container"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="booking-form glass">
            {/* Progress Bar */}
            <div className="progress-bar">
              <motion.div
                className="progress-fill"
                animate={{ width: `${(currentStep / 3) * 100}%` }}
                transition={{ duration: 0.4 }}
              />
            </div>

            <div className="step-indicator">
              {[1, 2, 3].map(step => (
                <motion.div
                  key={step}
                  className={`step ${step === currentStep ? 'active' : ''} ${step < currentStep ? 'completed' : ''}`}
                  animate={{
                    scale: step === currentStep ? 1.2 : 1,
                    backgroundColor: step < currentStep ? 'var(--accent-color)' : 
                                    step === currentStep ? 'var(--accent-color)' : 'var(--border-color)'
                  }}
                >
                  {step}
                </motion.div>
              ))}
            </div>

            {/* Step Content */}
            <motion.div
              className="form-step"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4 }}
            >
              {currentStep === 1 && (
                <div className="step-content">
                  <h2>Select Your Dates</h2>
                  <p>Choose when you'd like to visit</p>

                  <div className="form-group">
                    <label><Calendar size={18} /> Check-in Date</label>
                    <input
                      type="date"
                      name="checkIn"
                      value={formData.checkIn}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="form-group">
                    <label><Calendar size={18} /> Check-out Date</label>
                    <input
                      type="date"
                      name="checkOut"
                      value={formData.checkOut}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="form-group">
                    <label><Users size={18} /> Number of Guests</label>
                    <select name="guests" value={formData.guests} onChange={handleChange}>
                      {[1, 2, 3, 4, 5, 6].map(num => (
                        <option key={num} value={num}>{num} Guest{num > 1 ? 's' : ''}</option>
                      ))}
                    </select>
                  </div>
                </div>
              )}

              {currentStep === 2 && (
                <div className="step-content">
                  <h2>Choose Your Room</h2>
                  <p>Select the perfect accommodation</p>

                  <div className="room-options">
                    {rooms.map(room => (
                      <motion.label
                        key={room.id}
                        className={`room-option ${formData.room === room.id.toString() ? 'selected' : ''}`}
                        whileHover={{ scale: 1.02 }}
                      >
                        <input
                          type="radio"
                          name="room"
                          value={room.id}
                          checked={formData.room === room.id.toString()}
                          onChange={handleChange}
                        />
                        <div className="room-info">
                          <Home size={20} />
                          <div>
                            <h3>{room.name}</h3>
                            <p>${room.price}/night</p>
                          </div>
                        </div>
                      </motion.label>
                    ))}
                  </div>
                </div>
              )}

              {currentStep === 3 && (
                <div className="step-content">
                  <h2>Your Details</h2>
                  <p>Complete your booking information</p>

                  <div className="form-group">
                    <label>First Name</label>
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      placeholder="John"
                    />
                  </div>

                  <div className="form-group">
                    <label>Last Name</label>
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      placeholder="Doe"
                    />
                  </div>

                  <div className="form-group">
                    <label>Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                    />
                  </div>

                  <div className="form-group">
                    <label>Phone</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+1 (555) 123-4567"
                    />
                  </div>
                </div>
              )}
            </motion.div>

            {/* Summary */}
            <div className="booking-summary glass">
              <h3>Booking Summary</h3>
              <div className="summary-item">
                <span>Room:</span>
                <span>{rooms.find(r => r.id === parseInt(formData.room))?.name}</span>
              </div>
              <div className="summary-item">
                <span>Nights:</span>
                <span>{nights}</span>
              </div>
              <div className="summary-item price">
                <span>Total:</span>
                <span className="amount">${totalPrice.toLocaleString()}</span>
              </div>
            </div>

            {/* Navigation */}
            <div className="button-group">
              {currentStep > 1 && (
                <motion.button
                  className="btn btn-secondary"
                  onClick={handlePrev}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Back
                </motion.button>
              )}

              {currentStep < 3 ? (
                <motion.button
                  className="btn btn-primary"
                  onClick={handleNext}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Continue
                </motion.button>
              ) : (
                <motion.button
                  className="btn btn-primary"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Complete Booking
                </motion.button>
              )}
            </div>
          </div>
        </motion.div>
      </Section>
    </div>
  );
};

export default Booking;
