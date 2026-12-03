import { GoogleAnalytics } from '@next/third-parties/google';
import { PhoneIcon, WhatsAppIcon } from '../components/ContactButtons';
import type { ReactNode } from 'react';
import OriginalNav from '../components/OriginalNav';
import { siteUrl, phone, tel, whatsapp } from '../lib/site';

import './globals.css';
import './original-theme.css';
import './mobile-first.css';
import './blog.css';
import './white-hero.css';
import './golden-site.css';

export const metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  title: {
    default: 'PondyRide Taxi',
    template: '%s | PondyRide',
  },
  description: 'Chennai and Tamil Nadu outstation taxi booking.',
};

export default function Layout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <OriginalNav />

        {children}

        <footer className="original-footer">
          <div className="pondy-container">
            <div className="footer-grid">

              <div>
                <div className="logo">
                  <a href="/">
                    <img
                      src="/images/logo.png"
                      alt="PondyRide Logo"
                      className="logo-img"
                    />
                  </a>
                </div>

                <p className="footer-brand-desc">
                  Chennai to Pondicherry and Tamil Nadu
                  outstation taxi and group transport service.
                  Sedans, SUVs, Tempo Travellers and Buses.
                </p>
              </div>

              <div>
                <div className="footer-heading">
                  Quick Links
                </div>

                <div className="footer-links">
                  <a href="/#fleet">Our Fleet</a>
                  <a href="/#gallery">Gallery</a>
                  <a href="/#route">Route Info</a>
                  <a href="/#why-us">Why Us</a>
                  <a href="/#reviews">Reviews</a>
                  <a href="/#booking">Book Now</a>
                  <a href="/popular-cities">Popular Cities</a>
                  <a href="/blog">Travel Blog</a>
                </div>
              </div>

              <div>
                <div className="footer-heading">
                  Our Vehicles
                </div>

                <div className="footer-links">
                  <a href="/vehicles">Etios</a>
                  <a href="/vehicles">Innova Crysta</a>
                  <a href="/vehicles">Tempo Traveller</a>
                  <a href="/vehicles">Mini Bus</a>
                  <a href="/vehicles">Airport Transfers</a>
                </div>
              </div>

              <div>
                <div className="footer-heading">
                  Contact Us
                </div>

                <div className="footer-contact-item">
                  <span className="fc-icon">
                    <PhoneIcon />
                  </span>
                  <span className="fc-text">
                    <a href={tel}>{phone}</a>
                  </span>
                </div>

                <div className="footer-contact-item">
                  <span className="fc-icon">✉️</span>
                  <span className="fc-text">
                    bookings@pondyride.in
                  </span>
                </div>

                <div className="footer-contact-item">
                  <span className="fc-icon">📍</span>
                  <span className="fc-text">
                    Chennai · ECR · Pondicherry
                    <br />
                    Tamil Nadu, India
                  </span>
                </div>
              </div>

            </div>

            <div className="footer-bottom">
              © 2026 <span>PondyRide</span> — Chennai to
              Pondicherry Taxi &amp; Group Transport.
              All Rights Reserved.
            </div>
          </div>
        </footer>

        <aside
          className="mobile-contact-bar"
          aria-label="Quick taxi contact"
        >
          <a className="mobile-call" href={tel}>
            <PhoneIcon /> Call Now
          </a>

          <a className="mobile-whatsapp" href={whatsapp}>
            <WhatsAppIcon /> WhatsApp
          </a>
        </aside>
      </body>

      {/* Google Analytics GA4 */}
      <GoogleAnalytics gaId="G-LKB0SF6N1X" />

    </html>
  );
}