import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiChevronLeft, FiChevronRight, FiMapPin } from 'react-icons/fi';
import './HomeCarousel.css';

interface FeaturedListing {
  id: string;
  type: 'property' | 'project' | 'land';
  name: string;
  imageUrl: string[];
  price?: number;
  priceRange?: string;
  city: string;
  neighborhood?: string;
}

interface HomeCarouselProps {
  listings: FeaturedListing[];
  autoPlay?: boolean;
  interval?: number;
}

const HomeCarousel = ({ listings, autoPlay = true, interval = 5000 }: HomeCarouselProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (!autoPlay || listings.length <= 1) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev === listings.length - 1 ? 0 : prev + 1));
    }, interval);

    return () => clearInterval(timer);
  }, [listings.length, autoPlay, interval]);

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? listings.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev === listings.length - 1 ? 0 : prev + 1));
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  if (!listings || listings.length === 0) {
    return null;
  }

  const currentListing = listings[currentIndex];

  const getRoute = () => {
    switch (currentListing.type) {
      case 'property':
        return `/property/${currentListing.id}`;
      case 'project':
        return `/project/${currentListing.id}`;
      case 'land':
        return `/land/${currentListing.id}`;
      default:
        return '#';
    }
  };

  const formatPrice = () => {
    if (currentListing.price) {
      return `OMR ${(currentListing.price / 1000).toFixed(0)}K`;
    }
    return currentListing.priceRange || 'Price on request';
  };

  return (
    <section className="home-carousel-section">
      <div className="home-carousel">
        <button
          className="carousel-nav-button carousel-nav-left"
          onClick={goToPrevious}
          aria-label="Previous listing"
        >
          <FiChevronLeft />
        </button>

        <Link to={getRoute()} className="carousel-slide-link">
          <div className="carousel-slide">
            <div className="carousel-image-wrapper">
              <img
                src={currentListing.imageUrl[0] || 'https://via.placeholder.com/1200x600'}
                alt={currentListing.name}
                className="carousel-slide-image"
              />
              <div className="carousel-overlay"></div>
            </div>
            <div className="carousel-content">
              <span className="carousel-badge">{currentListing.type}</span>
              <h2 className="carousel-title">{currentListing.name}</h2>
              <div className="carousel-location">
                <FiMapPin />{' '}
                {currentListing.neighborhood
                  ? `${currentListing.neighborhood}, ${currentListing.city}`
                  : currentListing.city}
              </div>
              <div className="carousel-price">{formatPrice()}</div>
            </div>
          </div>
        </Link>

        <button
          className="carousel-nav-button carousel-nav-right"
          onClick={goToNext}
          aria-label="Next listing"
        >
          <FiChevronRight />
        </button>
      </div>

      {listings.length > 1 && (
        <>
          <div className="carousel-indicators">
            {listings.map((_, index) => (
              <button
                key={index}
                className={`carousel-indicator ${index === currentIndex ? 'active' : ''}`}
                onClick={() => goToSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
          <div className="carousel-counter">
            {currentIndex + 1} / {listings.length}
          </div>
        </>
      )}
    </section>
  );
};

export default HomeCarousel;

