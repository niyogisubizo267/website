'use client';

import { useState } from 'react';
import { categories, businesses, getBusinessesByCategory, searchBusinesses, Business } from '@/data/businesses';

// Icons as SVG components
const SearchIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"></circle>
    <path d="m21 21-4.3-4.3"></path>
  </svg>
);

const MenuIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="4" x2="20" y1="12" y2="12"></line>
    <line x1="4" x2="20" y1="6" y2="6"></line>
    <line x1="4" x2="20" y1="18" y2="18"></line>
  </svg>
);

const LocationIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path>
    <circle cx="12" cy="10" r="3"></circle>
  </svg>
);

const PhoneIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
  </svg>
);

const EmailIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="16" x="2" y="4" rx="2"></rect>
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
  </svg>
);

const ShieldIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path>
  </svg>
);

const BriefcaseIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="14" x="2" y="7" rx="2" ry="2"></rect>
    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
  </svg>
);

const BuildingIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="16" height="20" x="4" y="2" rx="2" ry="2"></rect>
    <path d="M9 22v-4h6v4"></path>
    <path d="M8 6h.01"></path>
    <path d="M16 6h.01"></path>
    <path d="M12 6h.01"></path>
    <path d="M12 10h.01"></path>
    <path d="M12 14h.01"></path>
    <path d="M16 10h.01"></path>
    <path d="M16 14h.01"></path>
    <path d="M8 10h.01"></path>
    <path d="M8 14h.01"></path>
  </svg>
);

const HeartIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path>
  </svg>
);

const CalculatorIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="16" height="20" x="4" y="2" rx="2"></rect>
    <line x1="8" x2="16" y1="6" y2="6"></line>
    <line x1="16" x2="16" y1="14" y2="18"></line>
    <path d="M16 10h.01"></path>
    <path d="M12 10h.01"></path>
    <path d="M8 10h.01"></path>
    <path d="M12 14h.01"></path>
    <path d="M8 14h.01"></path>
    <path d="M12 18h.01"></path>
    <path d="M8 18h.01"></path>
  </svg>
);

const BookIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"></path>
  </svg>
);

const WheatIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 18v-8"></path>
    <path d="M12 10c-2 0-3.5 1.5-3.5 3.5S10 17 12 17s3.5-1.5 3.5-3.5S14 10 12 10z"></path>
    <path d="M7 6V3a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v3"></path>
    <path d="M8 14c1.333-.667 2.667-.667 4 0"></path>
    <path d="M8 16c1.333-.667 2.667-.667 4 0"></path>
    <path d="M8 12c1.333-.667 2.667-.667 4 0"></path>
  </svg>
);

const StarIcon = ({ filled }: { filled: boolean }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill={filled ? "#d69e2e" : "none"} stroke="#d69e2e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
  </svg>
);

const getIconComponent = (iconName: string) => {
  switch (iconName) {
    case 'shield': return <ShieldIcon />;
    case 'briefcase': return <BriefcaseIcon />;
    case 'building': return <BuildingIcon />;
    case 'heart': return <HeartIcon />;
    case 'calculator': return <CalculatorIcon />;
    case 'book': return <BookIcon />;
    case 'wheat': return <WheatIcon />;
    default: return <ShieldIcon />;
  }
};

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [filteredBusinesses, setFilteredBusinesses] = useState<Business[]>(businesses);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSearch = () => {
    if (searchQuery.trim()) {
      setFilteredBusinesses(searchBusinesses(searchQuery));
      setSelectedCategory(null);
    } else {
      setFilteredBusinesses(businesses);
    }
  };

  const handleCategoryClick = (categoryKey: string) => {
    if (selectedCategory === categoryKey) {
      setSelectedCategory(null);
      setFilteredBusinesses(businesses);
    } else {
      setSelectedCategory(categoryKey);
      setFilteredBusinesses(getBusinessesByCategory(categoryKey));
    }
  };

  const getCategoryCount = (categoryKey: string) => {
    return businesses.filter(b => b.categoryKey === categoryKey).length;
  };

  const renderStars = (rating: number) => {
    return (
      <div className="stars">
        {[1, 2, 3, 4, 5].map((star) => (
          <StarIcon key={star} filled={star <= Math.round(rating)} />
        ))}
      </div>
    );
  };

  return (
    <main>
      {/* Header */}
      <header className="header">
        <div className="container">
          <div className="header-content">
            <div className="logo">
              <div className="logo-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1a365d" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"></circle>
                  <path d="M12 6v6l4 2"></path>
                </svg>
              </div>
              eav kivumu
            </div>
            <nav>
              <ul className="nav-links">
                <li><a href="#home">Home</a></li>
                <li><a href="#categories">Categories</a></li>
                <li><a href="#businesses">Businesses</a></li>
                <li><a href="#about">About</a></li>
                <li><a href="#contact">Contact</a></li>
              </ul>
            </nav>
            <button className="mobile-menu-btn" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              <MenuIcon />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="mobile-menu-overlay" onClick={() => setMobileMenuOpen(false)}>
          <div className="mobile-menu" onClick={(e) => e.stopPropagation()}>
            <ul className="mobile-nav-links">
              <li><a href="#home" onClick={() => setMobileMenuOpen(false)}>Home</a></li>
              <li><a href="#categories" onClick={() => setMobileMenuOpen(false)}>Categories</a></li>
              <li><a href="#businesses" onClick={() => setMobileMenuOpen(false)}>Businesses</a></li>
              <li><a href="#about" onClick={() => setMobileMenuOpen(false)}>About</a></li>
              <li><a href="#contact" onClick={() => setMobileMenuOpen(false)}>Contact</a></li>
            </ul>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="container">
          <div className="hero-content">
            <h1 className="animate-in">eav kivumu</h1>
            <p className="hero-subtitle animate-in delay-1">Your Trusted Business & Trade Directory</p>
            
            <div className="search-box animate-in delay-2">
              <input 
                type="text" 
                placeholder="Search for businesses, services, or categories..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              />
              <button onClick={handleSearch}>Search</button>
            </div>

            <div className="hero-stats animate-in delay-3">
              <div className="stat-item">
                <div className="stat-number">500+</div>
                <div className="stat-label">Businesses</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">7</div>
                <div className="stat-label">Categories</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">50+</div>
                <div className="stat-label">Partner Companies</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="categories" id="categories">
        <div className="container">
          <h2 className="section-title">Business Categories</h2>
          <p className="section-subtitle">Explore our diverse range of business categories</p>
          
          <div className="categories-grid">
            {categories.map((category, index) => (
              <div 
                key={category.key} 
                className={`category-card animate-in delay-${index + 1}`}
                onClick={() => handleCategoryClick(category.key)}
                style={{ 
                  borderColor: selectedCategory === category.key ? '#d69e2e' : 'transparent' 
                }}
              >
                <div className="category-icon">
                  {getIconComponent(category.icon)}
                </div>
                <h3>{category.name}</h3>
                <p>{category.description}</p>
                <span className="category-count">{getCategoryCount(category.key)} Businesses</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Businesses Section */}
      <section className="featured" id="businesses">
        <div className="container">
          <h2 className="section-title">
            {selectedCategory ? `${selectedCategory} Businesses` : 'Featured Businesses'}
          </h2>
          <p className="section-subtitle">
            {selectedCategory 
              ? `Showing ${filteredBusinesses.length} businesses in ${selectedCategory}`
              : 'Discover top-rated businesses across all categories'}
          </p>
          
          <div className="businesses-grid">
            {filteredBusinesses.map((business, index) => (
              <div key={business.id} className={`business-card animate-in delay-${(index % 6) + 1}`}>
                <div className="business-header">
                  <div className="business-avatar">
                    {business.name.charAt(0)}
                  </div>
                  <div>
                    <h3 style={{ color: '#fff', fontSize: '1.1rem' }}>{business.name}</h3>
                  </div>
                </div>
                <div className="business-info">
                  <span className="business-category">{business.category}</span>
                  <h3 className="business-name">{business.name}</h3>
                  <div className="business-details">
                    <div>
                      <LocationIcon />
                      <span>{business.location}</span>
                    </div>
                    <div>
                      <PhoneIcon />
                      <span>{business.phone}</span>
                    </div>
                    <div>
                      <EmailIcon />
                      <span>{business.email}</span>
                    </div>
                  </div>
                  <div className="business-rating">
                    {renderStars(business.rating)}
                    <span className="rating-text">{business.rating} / 5.0</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredBusinesses.length === 0 && (
            <div style={{ textAlign: 'center', padding: '3rem' }}>
              <p style={{ fontSize: '1.2rem', color: '#718096' }}>
                No businesses found. Try a different search term.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* About Section */}
      <section className="about" id="about">
        <div className="container">
          <h2 className="section-title">About eav kivumu</h2>
          <p className="section-subtitle">Your trusted partner in business discovery</p>
          
          <div className="about-content">
            <div className="about-text">
              <p>
                eav kivumu is Rwanda's premier business and trade directory, connecting entrepreneurs, 
                investors, and consumers with quality businesses across diverse sectors. Our platform provides 
                comprehensive listings for software development, building construction, load construction, Animal Health, Accounting, O-Level, and Agriculture services.
              </p>
              <p>
                We are committed to fostering economic growth by bridging the gap between businesses and their 
                potential clients. Whether you're looking for professional services, educational resources, 
                agricultural products, or veterinary care, eav kivumu is your one-stop destination.
              </p>
            </div>
            <div className="about-features">
              <div className="about-feature">
                <div className="about-feature-icon">✓</div>
                <h3>Verified Listings</h3>
                <p>All businesses are verified for authenticity</p>
              </div>
              <div className="about-feature">
                <div className="about-feature-icon">✓</div>
                <h3>Easy Discovery</h3>
                <p>Search and filter by category, location, or rating</p>
              </div>
              <div className="about-feature">
                <div className="about-feature-icon">✓</div>
                <h3>Direct Contact</h3>
                <p>Connect directly with businesses</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer" id="contact">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h3>eav kivumu</h3>
              <p>
                Your trusted directory for businesses, trades, and services. 
                Connecting you with the best SOD, BDC, PWC, Animal Health, 
                Accounting, O-Level, and AGR services.
              </p>
            </div>
            <div className="footer-section">
              <h3>Quick Links</h3>
              <ul className="footer-links">
                <li><a href="#home">Home</a></li>
                <li><a href="#categories">Categories</a></li>
                <li><a href="#businesses">Businesses</a></li>
                <li><a href="#about">About Us</a></li>
              </ul>
            </div>
            <div className="footer-section">
              <h3>Categories</h3>
              <ul className="footer-links">
                <li><a href="#categories">Software development</a></li>
                <li><a href="#categories">Building construction</a></li>
                <li><a href="#categories">load construction</a></li>
                <li><a href="#categories">Animal Health</a></li>
                <li><a href="#categories">Accounting</a></li>
                <li><a href="#categories">O-Level</a></li>
                <li><a href="#categories">Agriculture</a></li>
              </ul>
            </div>
            <div className="footer-section">
              <h3>Contact</h3>
              <ul className="footer-links">
                <li>📍 Ngororero, Rwanda</li>
                <li>📞 +250 793286124</li>
                <li>✉️ eavkivumutss@gmail.com</li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <p>© 2026 eav kivumu. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
