import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ListingCard from '../../components/ListingCard';
import HomeCarousel from '../../components/HomeCarousel';
import { listingsAPI } from '../../services/api';
import { FiSearch } from 'react-icons/fi';
import './LandingPage.css';

interface Listing {
  type: 'property' | 'project' | 'land';
  id: string;
  name: string;
  imageUrl: string[];
  price?: number;
  priceRange?: string;
  city: string;
  neighborhood?: string;
  sqFtOrArea: string;
}

const LandingPage = () => {
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    loadPopularListings();
  }, []);

  const loadPopularListings = async () => {
    try {
      setLoading(true);
      const data = await listingsAPI.getPopular(12);
      setListings(data);
    } catch (error) {
      console.error('Error loading listings:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) {
      loadPopularListings();
      return;
    }

    try {
      setLoading(true);
      const results = await listingsAPI.search(searchQuery, 20);
      const allResults = [
        ...(results.properties || []),
        ...(results.projects || []),
        ...(results.lands || []),
      ];
      setListings(allResults);
    } catch (error) {
      console.error('Error searching:', error);
    } finally {
      setLoading(false);
    }
  };

  const projects = listings.filter((l) => l.type === 'project');
  const properties = listings.filter((l) => l.type === 'property');
  const lands = listings.filter((l) => l.type === 'land');

  return (
    <div className="landing-page">
      {/* Hero Section with Search */}
      <section className="hero-section">
        <div className="hero-content">
          <h1>Find Your Dream Property</h1>
          <p>Discover the best properties, projects, and lands in Oman</p>
          <form onSubmit={handleSearch} className="search-form">
            <div className="search-input-wrapper">
              <FiSearch className="search-icon" />
              <input
                type="text"
                placeholder="Search by location, name, or keyword..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input"
              />
            </div>
            <button type="submit" className="search-button">
              Search
            </button>
          </form>
        </div>
      </section>

      {/* Featured Carousel */}
      {!loading && listings.length > 0 && (
        <HomeCarousel listings={listings.slice(0, 6)} autoPlay={true} interval={5000} />
      )}

      {/* Popular Listings */}
      {loading ? (
        <div className="loading">Loading...</div>
      ) : (
        <>
          {projects.length > 0 && (
            <section className="listings-section">
              <h2>Popular Projects</h2>
              <div className="listings-grid">
                {projects.map((project) => (
                  <ListingCard key={project.id} {...project} />
                ))}
              </div>
            </section>
          )}

          {properties.length > 0 && (
            <section className="listings-section">
              <h2>Popular Properties</h2>
              <div className="listings-grid">
                {properties.map((property) => (
                  <ListingCard key={property.id} {...property} />
                ))}
              </div>
            </section>
          )}

          {lands.length > 0 && (
            <section className="listings-section">
              <h2>Popular Lands</h2>
              <div className="listings-grid">
                {lands.map((land) => (
                  <ListingCard key={land.id} {...land} />
                ))}
              </div>
            </section>
          )}

          {listings.length === 0 && !loading && (
            <div className="no-results">
              <p>No listings found. Try a different search.</p>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default LandingPage;

