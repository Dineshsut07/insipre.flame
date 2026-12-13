import React, { useState } from 'react';
import CandleGallery from './components/CandleGallery.jsx';
import { galleryPhotos } from './data/gallery.js';
import './SiteFooter.css';

const orderMessage = encodeURIComponent('Hi Inspireflame! I’d like to know more about your candles.');
const orderUrl = `https://wa.me/917737634801?text=${orderMessage}`;
const instagramHandle = 'ins.pireflame';
const instagramUrl = `https://www.instagram.com/${instagramHandle}/`;

function Photo({ file, alt, className, eager = false }) {
  const [failed, setFailed] = useState(false);

  return failed ? (
    <div className={`${className} photo-placeholder`} aria-hidden="true" />
  ) : (
    <img
      className={className}
      src={`${import.meta.env.BASE_URL}images/${file}`}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
      decoding="async"
      onError={() => setFailed(true)}
    />
  );
}

export default function App() {
  return (
    <>
      <header className="site-header wrap" id="top">
        <a className="wordmark" href="#top">Inspireflame</a>
        <nav aria-label="Main navigation">
          <a href="#candles">Candles</a>
          <a href="#gifting">Gifting</a>
          <a href="#order">Order</a>
        </nav>
      </header>

      <main>
        <section className="hero wrap" aria-labelledby="hero-heading">
          <div className="hero-copy">
            <h1 id="hero-heading">Handmade candles with love.</h1>
            <p>Candles for quiet evenings, special days, and gifts worth lighting.</p>
            <a className="button" href="#candles">Explore the candles</a>
          </div>
          <Photo className="hero-photo" file="hero.jpeg" alt="Inspireflame candles" eager />
        </section>

        <CandleGallery photos={galleryPhotos} />

        <section className="gifting wrap" id="gifting" aria-labelledby="gifting-heading">
          <div className="gifting-copy">
            <h2 id="gifting-heading">A little warmth to give.</h2>
            <p>For birthdays, festivals, housewarmings, and a quiet evening to yourself.</p>
            <a className="text-link" href="#order">Ask about gifting</a>
            <a className="text-link" href="#order">Ask about gifting</a>
          </div>
          <Photo className="gift-photo" file="gift.jpeg" alt="Inspireflame candle gift" />
        </section>

        <section className="order" id="order" aria-labelledby="order-heading">
          <div className="wrap">
            <h2 id="order-heading">Order your favourite candle</h2>
            <p>Tell us which candle caught your eye, or share the occasion you’re shopping for.</p>
            <a className="button" href={orderUrl}>Order on WhatsApp</a>
          </div>
        </section>
        <section className="instagram-follow wrap" aria-labelledby="instagram-heading">
          <div>
            <h2 id="instagram-heading">Follow us on Instagram</h2>
            <p>See new candle designs and gifting ideas from @{instagramHandle}.</p>
          </div>
          <a className="button instagram-follow__button" href={instagramUrl}>
            Follow @{instagramHandle}
          </a>
        </section>
      </main>

      <footer className="store-footer">
        <div className="store-footer__content wrap">
          <div>
            <a className="store-footer__brand" href="#top">Inspireflame</a>
            <p>Handmade candles for everyday moments and thoughtful gifts.</p>
          </div>

          <nav className="store-footer__links" aria-label="Footer navigation">
            <a href="#candles">Candles</a>
            <a href="#gifting">Gifting</a>
          </nav>

          <div className="store-footer__social">
            <a href={orderUrl}>WhatsApp</a>
          </div>
        </div>

        <div className="store-footer__bottom wrap">
          <small>© {new Date().getFullYear()} Inspireflame</small>
          <a href="#top">Back to top</a>
        </div>
      </footer>
    </>
  );
}
