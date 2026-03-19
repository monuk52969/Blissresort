import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useFadeInUp, useScrollTriggerRefresh } from '../../hooks/useGSAP';
import './FAQSection.css';

const faqItems = [
  {
    id: 1,
    question: 'What is the best time to visit Forest Bliss Resort?',
    answer: 'Our resort is beautiful year-round, but spring (March-May) and fall (September-November) offer the most pleasant weather. Summer is ideal for water activities, while winter provides a serene, peaceful atmosphere.'
  },
  {
    id: 2,
    question: 'What is included in the room rate?',
    answer: 'Our rates include daily breakfast, access to all facilities (gym, spa, yoga classes), and nature activities. Premium amenities like guided tours and special experiences are available for additional fees.'
  },
  {
    id: 3,
    question: 'Do you offer transportation services?',
    answer: 'Yes, we provide complimentary airport shuttle service and in-resort transportation. We also arrange private car services and guided tours to nearby attractions for an additional fee.'
  },
  {
    id: 4,
    question: 'What dining options are available?',
    answer: 'We have four distinctive dining venues serving various cuisines from fine dining to casual cafes. Special dietary requirements can be accommodated with advance notice.'
  },
  {
    id: 5,
    question: 'Is the resort family-friendly?',
    answer: 'Absolutely! We offer Family Lodges, kids activities, family yoga sessions, and specially designed experiences for children. Our staff ensures families have an unforgettable experience.'
  },
  {
    id: 6,
    question: 'What is your cancellation policy?',
    answer: 'Bookings can be cancelled up to 7 days before arrival for a full refund. Cancellations within 7 days are subject to a one-night charge. Flexible payment options are available.'
  }
];

const FAQSection = () => {
  const sectionRef = useRef(null);
  const [expandedId, setExpandedId] = useState(null);

  // Apply GSAP animations
  useFadeInUp({ duration: 0.8, delay: 0.1, stagger: 0.05 });
  useScrollTriggerRefresh([]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.05 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4 }
    }
  };

  return (
    <section id="faq" className="faq-section-scroll">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Frequently Asked Questions</h2>
          <p className="section-subtitle">Find answers to common questions about Forest Bliss Resort</p>
        </motion.div>

        <motion.div
          className="faq-list"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          {faqItems.map((item) => (
            <motion.div
              key={item.id}
              variants={itemVariants}
              className="faq-item"
            >
              <button
                className="faq-question"
                onClick={() => setExpandedId(expandedId === item.id ? null : item.id)}
              >
                <span>{item.question}</span>
                <motion.div
                  animate={{ rotate: expandedId === item.id ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown size={20} />
                </motion.div>
              </button>

              <AnimatePresence>
                {expandedId === item.id && (
                  <motion.div
                    className="faq-answer-wrapper"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <p className="faq-answer">{item.answer}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default FAQSection;
