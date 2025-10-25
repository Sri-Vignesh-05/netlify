"use client";
import { useState } from "react";
import styles from "./Carosel.module.css";

const images = ["img1.jpg", "img2.jpg", "img3.jpg", "img1.jpg"];

export default function Carosel() {
  const [current, setCurrent] = useState(0);

  const nextSlide = () => setCurrent((prev) => (prev + 1) % images.length);
  const prevSlide = () => setCurrent((prev) => (prev - 1 + images.length) % images.length);

  return (
    <div className={styles.carouselContainer}>
      <button onClick={prevSlide} className={`${styles.navButton} ${styles.left}`}>‹</button>

      <div className={styles.slider}>
        {images.map((img, index) => {
          // Calculate relative position for slide effect
          let position = (index - current + images.length) % images.length;

          let className = styles.hiddenSlide;
          if (position === 0) className = styles.centerSlide;
          else if (position === 1) className = styles.rightSlide;
          else if (position === images.length - 1) className = styles.leftSlide;

          return (
            <div key={index} className={`${styles.slide} ${className}`}>
              <img src={img} alt={`slide-${index}`} />
            </div>
          );
        })}
      </div>

      <button onClick={nextSlide} className={`${styles.navButton} ${styles.right}`}>›</button>
    </div>
  );
}
