import React, { useLayoutEffect, useRef, useState, useEffect } from "react";
import gsap from "gsap";
import imagesLoaded from "imagesloaded";
import "./HeroSection.css";

const demoImages = [
  "https://forestblissresort.com/gallery/forest-bliss-resort-8.jpg",
  "https://forestblissresort.com/gallery/forest-bliss-resort-9.jpg",
  "https://forestblissresort.com/gallery/forest-bliss-resort-10.jpg",
  "https://forestblissresort.com/gallery/forest-bliss-resort-11.jpg",
  "https://forestblissresort.com/gallery/forest-bliss-resort-12.jpg",
  "https://forestblissresort.com/gallery/forest-bliss-resort-18.jpg",
  
];

const preloadImages = (selector) => {
  return new Promise((resolve) => {
    imagesLoaded(document.querySelectorAll(selector), { background: true }, resolve);
  });
};

const HeroSection = () => {
  const comp = useRef();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    preloadImages(".card__img").then(() => {
      setIsLoading(false);
    });
  }, []);

  useLayoutEffect(() => {
    if (isLoading) return;

    let ctx = gsap.context(() => {
      const isDesktop = window.matchMedia("(min-width: 53em)").matches;
      const image = document.querySelector(".card__img");
      const cardList = gsap.utils.toArray(".card");
      const count = cardList.length;

      if (!image || count === 0) return;

      const sliceAngle = (2 * Math.PI) / count;
      // Define a simpler, perfectly centered circle radius
      const radius = isDesktop ? 280 : 160;

      const tl = gsap.timeline();

      tl.from(cardList, {
        y: window.innerHeight,
        rotateX: -180,
        stagger: 0.1,
        duration: 0.8,
        opacity: 0,
        scale: 0.5,
        ease: "power2.out",
      })
        .set(cardList, {
          transformOrigin: "center center",
        })
        .set(".group", {
          transformStyle: "preserve-3d",
        })
        .to(cardList, {
          // Perfectly distribute around the center
          x: (index) => Math.round(radius * Math.cos(sliceAngle * index)),
          y: (index) => Math.round(radius * Math.sin(sliceAngle * index)),
          // Orient the cards tangent to the circle
          rotation: (index) => (index * 360) / count + 90,
          // Subtle, consistent tilt for depth
          rotateX: 10,
          rotateY: 15,
          opacity: 0.85,
          duration: 1.2,
          ease: "power2.out",
        })
        .from(
          ".headings",
          {
            opacity: 0,
            filter: "blur(20px)",
            duration: 1,
            ease: "power2.out",
          },
          "<+=0.5"
        )
        .to(
          ".group",
          {
            rotation: 360,
            duration: 50, // Slow, premium continuous rotation
            repeat: -1,
            ease: "none",
          },
          "<-=1"
        );
    }, comp);

    return () => ctx.revert();
  }, [isLoading]);

  /* PARALLAX EFFECT */
  useEffect(() => {
    const move = (e) => {
      gsap.to(".group", {
        x: (e.clientX - window.innerWidth / 2) / 40,
        y: (e.clientY - window.innerHeight / 2) / 40,
        duration: 1,
      });
    };

    window.addEventListener("mousemove", move);

    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <div ref={comp} className="hero-section-wrapper">
      {isLoading && (
        <div className="loading-screen">
          <div className="loader"></div>
        </div>
      )}

      <main className="hero-main">
        <div className="content">
          <div className="scene">
            <div className="group">
              {demoImages.map((src, idx) => (
                <div key={idx} className="card">
                  <div
                    className="card__img"
                    style={{ backgroundImage: `url(${src})` }}
                  ></div>
                </div>
              ))}
            </div>
          </div>

          <div className="headings">
            <h5 className="headings_subtitle">Est. 2024</h5>
            <h1 className="headings__main">Forest Bliss</h1>
            <h1 className="headings__main">Resort</h1>

            {/* <p className="hero-description">
              An architectural masterpiece nestled in ancient woodlands.
              Disconnect from the noise, reconnect with true sanctuary.
            </p> */}

            <div className="hero-cta-wrapper">
              <button className="hero-cta">Explore Resort</button>
            </div>
          </div>

          <div className="hero-scroll-indicator">
            <span className="hero-scroll-text">Scroll</span>
            <div className="hero-scroll-line"></div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default HeroSection;