import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, ArrowUpRight, ChevronDown } from 'lucide-react';
import { companyInfo } from '../data/siteContent';

export const Navbar = ({ onSelectService }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile drawer or dropdown on ESC key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (mobileMenuOpen) setMobileMenuOpen(false);
        if (openDropdown) setOpenDropdown(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen, openDropdown]);

  const digitalMarketingItems = [
    { label: 'Performance Marketing', serviceId: 'performance-marketing' },
    { label: 'Social Media Marketing', serviceId: 'social-media-marketing' },
    { label: 'YouTube Marketing', serviceId: 'youtube-marketing' },
    { label: 'Media Planning', serviceId: 'media-planning' },
    { label: 'Influencer Marketing', serviceId: 'influencer-marketing' },
    { label: 'Affiliate Marketing', serviceId: 'affiliate-campaigns' }
  ];

  const developmentItems = [
    { label: 'Software Solutions', serviceId: 'software-solutions' },
    { label: 'All Types of Custom Websites', serviceId: 'website-development' },
    { label: 'Restaurants POS', serviceId: 'software-solutions' },
    { label: "Kiran's POS", serviceId: 'software-solutions' },
    { label: 'School & College Software', serviceId: 'software-solutions' },
    { label: 'Hospital Software', serviceId: 'software-solutions' },
    { label: 'Hotel PMS Software with Channel Manager', serviceId: 'software-solutions' }
  ];

  const handleServiceSelect = (serviceId) => {
    if (onSelectService) {
      onSelectService(serviceId);
    }
    setOpenDropdown(null);
    setMobileMenuOpen(false);
    const el = document.getElementById('services');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header className={`navbar ${isScrolled ? 'scrolled' : ''}`} role="banner">
        <div className="container nav-container">
          {/* Brand Logo */}
          <a href="#home" className="nav-brand" aria-label="DAMA Digital Analytics - Home">
            <img
              src={companyInfo.logo}
              alt="DAMA Digital Analytics"
              className="brand-logo-img"
              onError={(e) => {
                e.target.style.display = 'none';
              }}
            />
            <div className="brand-text-block">
              <span className="brand-title">DAMA DIGITAL</span>
              <span className="brand-subtitle">Digital &bull; India</span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav aria-label="Primary Navigation">
            <ul className="nav-links">
              <li>
                <a href="#home" className="nav-link-item">
                  Home
                </a>
              </li>

              {/* Digital Marketing Hover Dropdown */}
              <li
                className={`nav-item-dropdown ${openDropdown === 'marketing' ? 'open' : ''}`}
                onMouseEnter={() => setOpenDropdown('marketing')}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <a
                  href="#services"
                  className="nav-link-item nav-dropdown-trigger"
                  aria-haspopup="true"
                  aria-expanded={openDropdown === 'marketing'}
                  onClick={() => handleServiceSelect('digital-marketing')}
                >
                  <span>Digital Marketing</span>
                  <ChevronDown size={13} aria-hidden="true" />
                </a>
                <ul className="nav-dropdown-menu" role="menu" aria-label="Digital Marketing Services">
                  {digitalMarketingItems.map((item) => (
                    <li key={item.label} role="none">
                      <button
                        type="button"
                        role="menuitem"
                        className="nav-dropdown-link"
                        onClick={() => handleServiceSelect(item.serviceId)}
                      >
                        <span>{item.label}</span>
                        <ArrowUpRight size={13} aria-hidden="true" />
                      </button>
                    </li>
                  ))}
                </ul>
              </li>

              {/* Development Hover Dropdown */}
              <li
                className={`nav-item-dropdown ${openDropdown === 'development' ? 'open' : ''}`}
                onMouseEnter={() => setOpenDropdown('development')}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <a
                  href="#services"
                  className="nav-link-item nav-dropdown-trigger"
                  aria-haspopup="true"
                  aria-expanded={openDropdown === 'development'}
                  onClick={() => handleServiceSelect('software-solutions')}
                >
                  <span>Development</span>
                  <ChevronDown size={13} aria-hidden="true" />
                </a>
                <ul className="nav-dropdown-menu" role="menu" aria-label="Development & Software Solutions">
                  {developmentItems.map((item) => (
                    <li key={item.label} role="none">
                      <button
                        type="button"
                        role="menuitem"
                        className="nav-dropdown-link"
                        onClick={() => handleServiceSelect(item.serviceId)}
                      >
                        <span>{item.label}</span>
                        <ArrowUpRight size={13} aria-hidden="true" />
                      </button>
                    </li>
                  ))}
                </ul>
              </li>

              <li>
                <a href="#about" className="nav-link-item">
                  Why Choose Us
                </a>
              </li>
              <li>
                <a href="#portfolio" className="nav-link-item">
                  Our Work
                </a>
              </li>
              <li>
                <a href="#contact" className="nav-link-item">
                  Contact
                </a>
              </li>
            </ul>
          </nav>

          {/* Nav Actions */}
          <div className="nav-actions">
            <a
              href={`tel:${companyInfo.phone}`}
              className="btn btn-secondary"
              title="Direct Telephone Inquiries"
              aria-label={`Call us at ${companyInfo.phoneFormatted}`}
            >
              <Phone size={14} aria-hidden="true" />
              <span>{companyInfo.phone}</span>
            </a>

            <a
              href="#contact"
              className="btn btn-primary"
              aria-label="Request a Free Digital & Web Audit"
            >
              <span>Get Free Audit</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>

            {/* Mobile Hamburger Toggle Button */}
            <button
              className="mobile-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
            >
              {mobileMenuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          className="drawer-backdrop"
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}
      <div
        id="mobile-nav-drawer"
        className={`mobile-drawer ${mobileMenuOpen ? 'open' : ''}`}
        role="dialog"
        aria-label="Mobile Navigation Menu"
        aria-modal={mobileMenuOpen}
        style={{ overflowY: 'auto' }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-3)' }}>
          <div className="brand-text-block">
            <span className="brand-title">DAMA DIGITAL</span>
            <span className="brand-subtitle">Digital &amp; Marketing</span>
          </div>
          <button
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close navigation menu"
            className="mobile-toggle"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Mobile Navigation Links">
          <ul className="mobile-nav-list">
            <li>
              <a
                href="#home"
                onClick={() => setMobileMenuOpen(false)}
                className="mobile-nav-link"
              >
                <span>Home</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </li>

            <li>
              <div style={{ padding: 'var(--space-1) 0', borderBottom: '1px solid var(--border-subtle)' }}>
                <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 8 }}>
                  Digital Marketing
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6, paddingLeft: 10 }}>
                  {digitalMarketingItems.map((item) => (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => handleServiceSelect(item.serviceId)}
                      className="nav-dropdown-link"
                      style={{ padding: '6px 8px' }}
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </button>
                  ))}
                </div>
              </div>
            </li>

            <li>
              <div style={{ padding: 'var(--space-1) 0', borderBottom: '1px solid var(--border-subtle)' }}>
                <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 8 }}>
                  Development
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6, paddingLeft: 10 }}>
                  {developmentItems.map((item) => (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => handleServiceSelect(item.serviceId)}
                      className="nav-dropdown-link"
                      style={{ padding: '6px 8px' }}
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </button>
                  ))}
                </div>
              </div>
            </li>

            <li>
              <a
                href="#about"
                onClick={() => setMobileMenuOpen(false)}
                className="mobile-nav-link"
              >
                <span>Why Choose Us</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </li>
            <li>
              <a
                href="#portfolio"
                onClick={() => setMobileMenuOpen(false)}
                className="mobile-nav-link"
              >
                <span>Our Work</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </li>
            <li>
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="mobile-nav-link"
              >
                <span>Contact</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </li>
          </ul>
        </nav>

        <div style={{ marginTop: 'auto', paddingTop: 'var(--space-3)', display: 'flex', flexDirection: 'column', gap: 'var(--space-1)' }}>
          <a
            href={`tel:${companyInfo.phone}`}
            className="btn btn-secondary"
            style={{ width: '100%', justifyContent: 'center' }}
          >
            <Phone size={14} aria-hidden="true" />
            <span>Call: {companyInfo.phoneFormatted}</span>
          </a>
          <a
            href="#contact"
            className="btn btn-primary"
            style={{ width: '100%', justifyContent: 'center' }}
            onClick={() => setMobileMenuOpen(false)}
          >
            <span>Request Proposal</span>
          </a>
        </div>
      </div>
    </>
  );
};
