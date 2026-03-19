import React from 'react';
import './MarqueeSection.css';

const MarqueeSection = () => {
  const marqueeItems = [
    "LUXURY STAYS",
    "•",
    "NATURE RETREAT",
    "•",
    "FINE DINING",
    "•",
    "SPA EXCLUSIVES",
    "•",
    "FOREST TRAILS",
    "•",
  ];

  return (
    <section className="marquee-wrapper">
      <div className="marquee">
        <div className="marquee-content">
          {marqueeItems.map((item, index) => (
            <span key={index} className={item === "•" ? "marquee-dot" : "marquee-text"}>
              {item}
            </span>
          ))}
          {/* Duplicate for infinite seamless scroll */}
          {marqueeItems.map((item, index) => (
            <span key={`dup-${index}`} className={item === "•" ? "marquee-dot" : "marquee-text"}>
              {item}
            </span>
          ))}
          {marqueeItems.map((item, index) => (
            <span key={`dup2-${index}`} className={item === "•" ? "marquee-dot" : "marquee-text"}>
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MarqueeSection;
