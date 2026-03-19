import React from 'react';
import { motion } from 'framer-motion';

const Section = ({ children, className = '', id, background = 'transparent', noPadding = false }) => {
  return (
    <section 
      id={id}
      className={className} 
      style={{ 
        background, 
        padding: noPadding ? '0' : '6rem 0',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          {children}
        </motion.div>
      </div>
    </section>
  );
};

export default Section;
