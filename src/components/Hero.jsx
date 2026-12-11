import React from 'react';
import { ArrowRight, BarChart3, Globe, Sparkles } from 'lucide-react';
import { heroStats } from '../data/siteContent';
import { ExoApeCanvas3D } from './ExoApeCanvas3D';
import { TiltCard3D } from './TiltCard3D';

export const Hero = () => {
  return (
    <section id="home" className="hero-section" aria-label="Hero Introduction">
      <div className="container">
        {/* Dual-Column 3D Hero Layout */}
        <div className="hero-grid-layout">
          {/* Left Column: Editorial Display Typography */}
          <div className="hero-content reveal-up" style={{ textAlign: 'left', margin: 0 }}>
            {/* Badge */}
            <div className="badge">
              <span className="badge-dot" aria-hidden="true" />
              <span>360° Partner for Digital Marketing &amp; Software Solutions</span>
            </div>

            {/* Main Headline with Exo Ape editorial scale and Lausanne styling */}
            <h1 className="hero-headline">
              Where Marketing <span className="accent">Creativity</span> Meets{' '}
              <span className="accent">Digital Engineering</span>.
            </h1>

            {/* Description */}
            <p className="hero-description">
              We specialize in high-impact digital marketing, custom websites, e-commerce storefronts, and
              scalable business software—from POS and hospitality systems to viral video funnels that turn attention
              into compound revenue growth.
            </p>

            {/* Standardized Button System (Primary Standard Variant) */}
            <div className="hero-cta-group" style={{ justifyContent: 'flex-start', marginBottom: 'var(--space-4)' }}>
              <a href="#services" className="btn btn-primary">
                <span>Discover Our Services</span>
                <ArrowRight size={15} aria-hidden="true" />
              </a>
              <a href="#contact" className="btn btn-secondary">
                <BarChart3 size={15} aria-hidden="true" />
                <span>Get Free Growth &amp; Web Audit</span>
              </a>
            </div>

            {/* Global Serving Banner */}
            <div className="hero-hubs-banner">
              <Globe size={14} style={{ color: 'var(--color-text-secondary)', flexShrink: 0 }} aria-hidden="true" />
              <span>
                <strong>Operational Hubs:</strong> Gulbarga &bull; Hyderabad &bull; Pune &bull; Bengaluru &mdash;{' '}
                <span style={{ color: 'var(--color-text-secondary)' }}>Serving Clients Worldwide</span>
              </span>
            </div>
          </div>

          {/* Right Column: Interactive 3D Visual Experience */}
          <div className="hero-3d-visual float-3d">
            <ExoApeCanvas3D interactive={true} />
          </div>
        </div>

        {/* Stats Bar with 3D Tilt Cards (Part of 7 Lists / structured data matrices) */}
        <div
          className="stats-grid"
          role="list"
          aria-label="Key Performance Indicators"
          style={{ marginTop: 'var(--space-6)', borderTop: '1px solid var(--border-subtle)', paddingTop: 'var(--space-4)' }}
        >
          {heroStats.map((stat, idx) => (
            <TiltCard3D key={idx} maxTilt={8} scale={1.03} style={{ borderRadius: 'var(--radius-sm)' }}>
              <div
                className="stat-card"
                role="listitem"
                style={{
                  background: 'var(--color-surface-raised)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-sm)',
                  padding: 'var(--space-3) var(--space-2)'
                }}
              >
                <div className="stat-value">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
                <div className="stat-sub">{stat.sub}</div>
              </div>
            </TiltCard3D>
          ))}
        </div>
      </div>
    </section>
  );
};
