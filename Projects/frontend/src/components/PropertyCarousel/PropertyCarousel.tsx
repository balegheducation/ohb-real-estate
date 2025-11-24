import { useState } from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import './PropertyCarousel.css';

interface PropertyCarouselProps {
  images: string[];
  name: string;
}

const PropertyCarousel = ({ images, name }: PropertyCarouselProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  if (!images || images.length === 0) {
    return (
      <div className="property-carousel">
        <img
          src="https://via.placeholder.com/800x500"
          alt={name}
          className="carousel-image"
        />
      </div>
    );
  }

  return (
    <div className="property-carousel">
      <div className="carousel-container">
        <button
          className="carousel-button carousel-button-left"
          onClick={goToPrevious}
          aria-label="Previous image"
        >
          <FiChevronLeft />
        </button>

        <div className="carousel-slides">
          <img
            src={images[currentIndex]}
            alt={`${name} - Image ${currentIndex + 1}`}
            className="carousel-image"
          />
        </div>

        <button
          className="carousel-button carousel-button-right"
          onClick={goToNext}
          aria-label="Next image"
        >
          <FiChevronRight />
        </button>
      </div>

      {images.length > 1 && (
        <div className="carousel-indicators">
          {images.map((_, index) => (
            <button
              key={index}
              className={`carousel-indicator ${
                index === currentIndex ? 'active' : ''
              }`}
              onClick={() => goToSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      )}

      <div className="carousel-counter">
        {currentIndex + 1} / {images.length}
      </div>
    </div>
  );
};

export default PropertyCarousel;

