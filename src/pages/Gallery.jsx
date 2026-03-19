import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import Section from '../components/layout/Section';
import './Gallery.css';

const galleryImages = [
  { id: 1, src: 'https://images.unsplash.com/photo-1520763185298-1b434c919eba?w=500&h=400&fit=crop', category: 'Rooms', alt: 'Luxury Cabin' },
  { id: 2, src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=400&fit=crop', category: 'Nature', alt: 'Forest Trail' },
  { id: 3, src: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&h=400&fit=crop', category: 'Dining', alt: 'Gourmet Meal' },
  { id: 4, src: 'https://images.unsplash.com/photo-1544161515-81eddde5bbb0?w=500&h=400&fit=crop', category: 'Spa', alt: 'Wellness Treatment' },
  { id: 5, src: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=500&h=400&fit=crop', category: 'Rooms', alt: 'Suite Interior' },
  { id: 6, src: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=500&h=400&fit=crop', category: 'Activities', alt: 'Yoga Sunset' },
  { id: 7, src: 'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=500&h=400&fit=crop', category: 'Nature', alt: 'Mountain View' },
  { id: 8, src: 'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=500&h=400&fit=crop', category: 'Spa', alt: 'Spa Ambiance' },
];

const Gallery = () => {
  const [filter, setFilter] = useState('All');
  const [selectedImage, setSelectedImage] = useState(null);
  
  const categories = ['All', ...new Set(galleryImages.map(img => img.category))];
  
  const filtered = filter === 'All' 
    ? galleryImages 
    : galleryImages.filter(img => img.category === filter);

  const handlePrev = () => {
    const currentIdx = galleryImages.findIndex(img => img.id === selectedImage.id);
    const prevIdx = currentIdx === 0 ? galleryImages.length - 1 : currentIdx - 1;
    setSelectedImage(galleryImages[prevIdx]);
  };

  const handleNext = () => {
    const currentIdx = galleryImages.findIndex(img => img.id === selectedImage.id);
    const nextIdx = currentIdx === galleryImages.length - 1 ? 0 : currentIdx + 1;
    setSelectedImage(galleryImages[nextIdx]);
  };

  return (
    <div className="gallery-page">
      {/* Hero */}
      <section className="gallery-hero">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="hero-title">Gallery</h1>
          <p className="hero-subtitle">Explore the beauty of Forest Bliss Resort</p>
        </motion.div>
      </section>

      {/* Filter */}
      <Section>
        <motion.div
          className="filter-container"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="filter-buttons">
            {categories.map(cat => (
              <motion.button
                key={cat}
                className={`filter-btn ${filter === cat ? 'active' : ''}`}
                onClick={() => setFilter(cat)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {cat}
              </motion.button>
            ))}
          </div>
        </motion.div>
      </Section>

      {/* Gallery Grid */}
      <Section>
        <motion.div
          className="gallery-grid"
          layout
        >
          <AnimatePresence>
            {filtered.map((image, idx) => (
              <motion.div
                key={image.id}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.4 }}
                className="gallery-item"
                onClick={() => setSelectedImage(image)}
              >
                <motion.div
                  className="gallery-image-wrapper"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                >
                  <img src={image.src} alt={image.alt} />
                  <div className="image-overlay">
                    <span className="view-text">View</span>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </Section>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            className="lightbox-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              className="lightbox-content"
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 20 }}
              transition={{ duration: 0.4 }}
              onClick={e => e.stopPropagation()}
            >
              <button
                className="lightbox-close"
                onClick={() => setSelectedImage(null)}
              >
                <X size={28} />
              </button>

              <img src={selectedImage.src} alt={selectedImage.alt} />

              <div className="lightbox-nav">
                <motion.button
                  onClick={handlePrev}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  ← Prev
                </motion.button>
                <span className="lightbox-counter">
                  {galleryImages.findIndex(img => img.id === selectedImage.id) + 1} / {galleryImages.length}
                </span>
                <motion.button
                  onClick={handleNext}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  Next →
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Gallery;
