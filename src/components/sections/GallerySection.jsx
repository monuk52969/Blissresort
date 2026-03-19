import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { useFadeInUp, useStaggerReveal, useScrollTriggerRefresh } from '../../hooks/useGSAP';
import './GallerySection.css';

const galleryImages = [
  {
    id: 1,
    src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop',
    alt: 'Forest Canopy',
    category: 'Nature'
  },
  {
    id: 2,
    src: 'https://images.unsplash.com/photo-1469022563149-aa64dbd37dae?w=800&h=600&fit=crop',
    alt: 'Mountain View',
    category: 'Landscape'
  },
  {
    id: 3,
    src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop',
    alt: 'Forest Path',
    category: 'Nature'
  },
  {
    id: 4,
    src: 'https://images.unsplash.com/photo-1495616811223-4d98c6e9c869?w=800&h=600&fit=crop',
    alt: 'Wellness Center',
    category: 'Facilities'
  },
  {
    id: 5,
    src: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&h=600&fit=crop',
    alt: 'Luxury Room',
    category: 'Accommodations'
  },
  {
    id: 6,
    src: 'https://images.unsplash.com/photo-1520763185298-1b434c919eba?w=800&h=600&fit=crop',
    alt: 'Forest Cabin',
    category: 'Accommodations'
  },
  {
    id: 7,
    src: 'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=800&h=600&fit=crop',
    alt: 'Treehouse',
    category: 'Accommodations'
  },
  {
    id: 8,
    src: 'https://images.unsplash.com/photo-1495395794633-169d07cb6df3?w=800&h=600&fit=crop',
    alt: 'Outdoor Event',
    category: 'Events'
  }
];

const GallerySection = () => {
  const sectionRef = useRef(null);
  const [selectedId, setSelectedId] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Apply GSAP animations
  useFadeInUp({ duration: 0.8, delay: 0.1, stagger: 0.05 });
  useStaggerReveal({ duration: 0.6, itemDelay: 0.08 });
  useScrollTriggerRefresh([]);

  const selectedImage = galleryImages.find(img => img.id === selectedId);
  const selectedIndex = selectedImage ? galleryImages.indexOf(selectedImage) : 0;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.05 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.4 }
    }
  };

  const handleNext = () => {
    const nextIndex = (selectedIndex + 1) % galleryImages.length;
    setSelectedId(galleryImages[nextIndex].id);
  };

  const handlePrev = () => {
    const prevIndex = (selectedIndex - 1 + galleryImages.length) % galleryImages.length;
    setSelectedId(galleryImages[prevIndex].id);
  };

  return (
    <section id="gallery" className="gallery-section-scroll">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Gallery</h2>
          <p className="section-subtitle">Explore the beauty of Forest Bliss Resort</p>
        </motion.div>

        <motion.div
          className="gallery-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          {galleryImages.map((image) => (
            <motion.div
              key={image.id}
              variants={itemVariants}
              className="gallery-item"
              onClick={() => setSelectedId(image.id)}
            >
              <img src={image.src} alt={image.alt} className="gallery-image" />
              <div className="gallery-overlay">
                <button className="view-btn">View</button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedId && (
          <motion.div
            className="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedId(null)}
          >
            <motion.div
              className="lightbox-content"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="lightbox-close"
                onClick={() => setSelectedId(null)}
              >
                <X size={24} />
              </button>

              <button
                className="lightbox-nav lightbox-prev"
                onClick={handlePrev}
              >
                <ChevronLeft size={24} />
              </button>

              <div className="lightbox-image-wrapper">
                <img
                  src={selectedImage.src}
                  alt={selectedImage.alt}
                  className="lightbox-image"
                />
              </div>

              <button
                className="lightbox-nav lightbox-next"
                onClick={handleNext}
              >
                <ChevronRight size={24} />
              </button>

              <div className="lightbox-info">
                <p>{selectedImage.alt}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default GallerySection;
