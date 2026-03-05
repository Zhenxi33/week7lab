import React, { useState } from "react";
import { BsArrowLeftCircleFill, BsArrowRightCircleFill } from "react-icons/bs";

export const Carousel = ({ images }) => {
  /* You will need to use state to manage the current image */
  const [currentIndex, setCurrentIndex] = useState(0);

  /* You will need to handle the click on left and right button */
  function handleLeftClick() {
    if (currentIndex === 0) {
      // If we're on the first image, go to the last image
      setCurrentIndex(images.length - 1);
    } else {
      // Otherwise, go to the previous image
      setCurrentIndex(currentIndex - 1);
    }
  }

  function handleRightClick() {
    if (currentIndex === images.length - 1) {
      // If we're on the last image, go to the first image
      setCurrentIndex(0);
    } else {
      // Otherwise, go to the next image
      setCurrentIndex(currentIndex + 1);
    }
  }

  /* You will need to manage the cases when we are on the last image or first image*/
  // This is handled in the functions above

  return (
    <div className="carousel">
      <BsArrowLeftCircleFill 
        className="arrow arrow-left" 
        onClick={handleLeftClick}
      />

      {/* Display the current image based on currentIndex */}
      <img 
        src={images[currentIndex].src} 
        alt={images[currentIndex].alt} 
        className="slide" 
      />

      <BsArrowRightCircleFill 
        className="arrow arrow-right" 
        onClick={handleRightClick}
      />
    </div>
  );
};