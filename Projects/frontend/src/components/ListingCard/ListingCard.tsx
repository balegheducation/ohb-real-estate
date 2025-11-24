import { Link } from 'react-router-dom';
import { FiMapPin } from 'react-icons/fi';
import './ListingCard.css';

interface ListingCardProps {
  id: string;
  type: 'property' | 'project' | 'land';
  name: string;
  imageUrl: string[];
  price?: number;
  priceRange?: string;
  city: string;
  neighborhood?: string;
  sqFtOrArea: string;
}

const ListingCard = ({
  id,
  type,
  name,
  imageUrl,
  price,
  priceRange,
  city,
  neighborhood,
  sqFtOrArea,
}: ListingCardProps) => {
  const getRoute = () => {
    switch (type) {
      case 'property':
        return `/property/${id}`;
      case 'project':
        return `/project/${id}`;
      case 'land':
        return `/land/${id}`;
      default:
        return '#';
    }
  };

  const formatPrice = () => {
    if (price) {
      return `OMR ${(price / 1000).toFixed(0)}K`;
    }
    return priceRange || 'Price on request';
  };

  return (
    <Link to={getRoute()} className="listing-card">
      <div className="listing-card-image">
        <img
          src={imageUrl[0] || 'https://via.placeholder.com/400x300'}
          alt={name}
          loading="lazy"
        />
        <div className="listing-card-type">{type}</div>
      </div>
      <div className="listing-card-content">
        <h3 className="listing-card-title">{name}</h3>
        <div className="listing-card-location">
          <FiMapPin /> {neighborhood ? `${neighborhood}, ` : ''}{city}
        </div>
        <div className="listing-card-details">
          <span className="listing-card-price">{formatPrice()}</span>
          <span className="listing-card-area">{sqFtOrArea}</span>
        </div>
      </div>
    </Link>
  );
};

export default ListingCard;

