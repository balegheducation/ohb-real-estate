import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import PropertyCarousel from '../../components/PropertyCarousel';
import { listingsAPI, agentContactAPI } from '../../services/api';
import { useAuthStore } from '../../store/authStore';
import { FiMapPin, FiDollarSign, FiMaximize2 } from 'react-icons/fi';
import './PropertyDetailsPage.css';

interface ListingDetails {
  id: string;
  name: string;
  imageUrl: string[];
  price?: number;
  priceRange?: string;
  city: string;
  neighborhood?: string;
  details: string;
  sqFtOrArea: string;
}

interface PropertyDetailsPageProps {
  type: 'property' | 'project' | 'land';
}

const PropertyDetailsPage = ({ type }: PropertyDetailsPageProps) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { isLoggedIn } = useAuthStore();
  const [listing, setListing] = useState<ListingDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [contactMessage, setContactMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  useEffect(() => {
    loadListing();
  }, [id, type]);

  const loadListing = async () => {
    try {
      setLoading(true);
      let data;
      switch (type) {
        case 'property':
          data = await listingsAPI.getProperty(id!);
          break;
        case 'project':
          data = await listingsAPI.getProject(id!);
          break;
        case 'land':
          data = await listingsAPI.getLand(id!);
          break;
      }
      setListing(data);
    } catch (error) {
      console.error('Error loading listing:', error);
      navigate('/');
    } finally {
      setLoading(false);
    }
  };

  const handleContactAgent = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!isLoggedIn) {
      navigate('/login');
      return;
    }

    try {
      setIsSubmitting(true);
      setSubmitStatus('idle');
      
      await agentContactAPI.create({
        listingType: type,
        listingId: id!,
        message: contactMessage || undefined,
      });

      setSubmitStatus('success');
      setContactMessage('');
      setTimeout(() => setSubmitStatus('idle'), 5000);
    } catch (error: any) {
      console.error('Error contacting agent:', error);
      setSubmitStatus('error');
      if (error.response?.status === 401) {
        navigate('/login');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const formatPrice = () => {
    if (listing?.price) {
      return `OMR ${(listing.price / 1000).toFixed(0)}K`;
    }
    return listing?.priceRange || 'Price on request';
  };

  if (loading) {
    return (
      <div className="property-details-page">
        <div className="loading">Loading...</div>
      </div>
    );
  }

  if (!listing) {
    return (
      <div className="property-details-page">
        <div className="error">Listing not found</div>
      </div>
    );
  }

  return (
    <div className="property-details-page">
      <div className="property-details-container">
        {/* Image Carousel */}
        <div className="property-carousel-section">
          <PropertyCarousel images={listing.imageUrl} name={listing.name} />
        </div>

        {/* Property Info */}
        <div className="property-info-section">
          <div className="property-header">
            <h1>{listing.name}</h1>
            <div className="property-location">
              <FiMapPin /> {listing.neighborhood ? `${listing.neighborhood}, ` : ''}
              {listing.city}
            </div>
          </div>

          <div className="property-pricing">
            <div className="price-item">
              <FiDollarSign />
              <div>
                <span className="price-label">Price</span>
                <span className="price-value">{formatPrice()}</span>
              </div>
            </div>
            <div className="price-item">
              <FiMaximize2 />
              <div>
                <span className="price-label">Area</span>
                <span className="price-value">{listing.sqFtOrArea}</span>
              </div>
            </div>
          </div>

          <div className="property-details">
            <h2>Details</h2>
            <p>{listing.details}</p>
          </div>

          {/* Contact Agent Section */}
          <div className="contact-agent-section">
            <h2>Contact Agent</h2>
            {submitStatus === 'success' && (
              <div className="alert alert-success">
                Your contact request has been submitted successfully!
              </div>
            )}
            {submitStatus === 'error' && (
              <div className="alert alert-error">
                Failed to submit contact request. Please try again.
              </div>
            )}
            <form onSubmit={handleContactAgent} className="contact-form">
              <textarea
                placeholder="Enter your message (optional)"
                value={contactMessage}
                onChange={(e) => setContactMessage(e.target.value)}
                className="contact-message"
                rows={4}
              />
              <button
                type="submit"
                className="contact-button"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Submitting...' : 'Contact Agent'}
              </button>
              {!isLoggedIn && (
                <p className="login-prompt">
                  Please <a href="/login">login</a> to contact the agent.
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetailsPage;

