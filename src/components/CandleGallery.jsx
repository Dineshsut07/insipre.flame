import React, { useState } from 'react';
import './CandleGallery.css';

const PAGE_SIZE = 8;
const rupees = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

export default function CandleGallery({ photos }) {
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  return (
    <section className="collection wrap" id="candles" aria-labelledby="candles-heading">
      <h2 id="candles-heading">Our candles</h2>
      {photos.length === 0 && <p>Gallery coming soon.</p>}
      <ul className="gallery-grid">
        {photos.slice(0, visibleCount).map(({ path, src, name, alt, price }) => (
          <li key={path}>
            <figure className="gallery-photo">
              <img
                src={src}
                alt={alt}
                loading="lazy"
                decoding="async"
              />
              <figcaption>
                <span>{name}</span>
                {Number.isFinite(price) && (
                  <span className="gallery-price">{rupees.format(price)}</span>
                )}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
      {visibleCount < photos.length && (
        <button className="button gallery-more" type="button" onClick={() => {
          setVisibleCount((count) => count + PAGE_SIZE);
        }}>
          Show more candles
        </button>
      )}
    </section>
  );
}
